import pandas as pd
import numpy as np
from sklearn.preprocessing import MinMaxScaler, StandardScaler
import yfinance as yf
from typing import Tuple, List
import warnings
warnings.filterwarnings('ignore')

class StockDataPreprocessor:
    """
    Advanced data preprocessing for stock price prediction
    """
    
    def __init__(self):
        self.scalers = {}
        self.feature_columns = []
        
    def fetch_stock_data(self, symbol: str, period: str = '2y') -> pd.DataFrame:
        """
        Fetch stock data with additional technical indicators
        
        Args:
            symbol: Stock symbol
            period: Time period for data
            
        Returns:
            DataFrame with stock data and technical indicators
        """
        print(f"Fetching data for {symbol}...")
        
        # Download stock data
        stock = yf.Ticker(symbol)
        data = stock.history(period=period)
        
        if data.empty:
            raise ValueError(f"No data found for symbol {symbol}")
        
        # Add technical indicators
        data = self.add_technical_indicators(data)
        
        print(f"Downloaded {len(data)} days of data with {len(data.columns)} features")
        return data
    
    def add_technical_indicators(self, data: pd.DataFrame) -> pd.DataFrame:
        """
        Add technical indicators to the stock data
        
        Args:
            data: Raw stock data
            
        Returns:
            DataFrame with technical indicators
        """
        df = data.copy()
        
        # Moving averages
        df['MA_5'] = df['Close'].rolling(window=5).mean()
        df['MA_10'] = df['Close'].rolling(window=10).mean()
        df['MA_20'] = df['Close'].rolling(window=20).mean()
        df['MA_50'] = df['Close'].rolling(window=50).mean()
        
        # Exponential moving averages
        df['EMA_12'] = df['Close'].ewm(span=12).mean()
        df['EMA_26'] = df['Close'].ewm(span=26).mean()
        
        # MACD
        df['MACD'] = df['EMA_12'] - df['EMA_26']
        df['MACD_Signal'] = df['MACD'].ewm(span=9).mean()
        df['MACD_Histogram'] = df['MACD'] - df['MACD_Signal']
        
        # RSI
        df['RSI'] = self.calculate_rsi(df['Close'])
        
        # Bollinger Bands
        df['BB_Middle'] = df['Close'].rolling(window=20).mean()
        bb_std = df['Close'].rolling(window=20).std()
        df['BB_Upper'] = df['BB_Middle'] + (bb_std * 2)
        df['BB_Lower'] = df['BB_Middle'] - (bb_std * 2)
        df['BB_Width'] = df['BB_Upper'] - df['BB_Lower']
        df['BB_Position'] = (df['Close'] - df['BB_Lower']) / df['BB_Width']
        
        # Price changes and returns
        df['Price_Change'] = df['Close'].pct_change()
        df['Price_Change_5'] = df['Close'].pct_change(periods=5)
        df['Price_Change_10'] = df['Close'].pct_change(periods=10)
        
        # Volume indicators
        df['Volume_MA'] = df['Volume'].rolling(window=20).mean()
        df['Volume_Ratio'] = df['Volume'] / df['Volume_MA']
        
        # Volatility
        df['Volatility'] = df['Price_Change'].rolling(window=20).std()
        
        # High-Low spread
        df['HL_Spread'] = (df['High'] - df['Low']) / df['Close']
        
        # Support and resistance levels
        df['Support'] = df['Low'].rolling(window=20).min()
        df['Resistance'] = df['High'].rolling(window=20).max()
        
        return df
    
    def calculate_rsi(self, prices: pd.Series, window: int = 14) -> pd.Series:
        """
        Calculate Relative Strength Index (RSI)
        
        Args:
            prices: Price series
            window: RSI calculation window
            
        Returns:
            RSI values
        """
        delta = prices.diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=window).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=window).mean()
        rs = gain / loss
        rsi = 100 - (100 / (1 + rs))
        return rsi
    
    def create_sequences(self, data: pd.DataFrame, target_col: str, 
                        sequence_length: int, feature_cols: List[str] = None) -> Tuple[np.ndarray, np.ndarray]:
        """
        Create sequences for LSTM training
        
        Args:
            data: Preprocessed data
            target_col: Target column name
            sequence_length: Length of input sequences
            feature_cols: List of feature columns to use
            
        Returns:
            X (sequences) and y (targets) arrays
        """
        if feature_cols is None:
            # Use all numeric columns except the target
            feature_cols = [col for col in data.select_dtypes(include=[np.number]).columns 
                          if col != target_col]
        
        self.feature_columns = feature_cols
        
        # Remove rows with NaN values
        data_clean = data[feature_cols + [target_col]].dropna()
        
        # Scale features
        feature_scaler = MinMaxScaler()
        target_scaler = MinMaxScaler()
        
        features_scaled = feature_scaler.fit_transform(data_clean[feature_cols])
        target_scaled = target_scaler.fit_transform(data_clean[[target_col]])
        
        # Store scalers
        self.scalers['features'] = feature_scaler
        self.scalers['target'] = target_scaler
        
        # Create sequences
        X, y = [], []
        for i in range(sequence_length, len(features_scaled)):
            X.append(features_scaled[i-sequence_length:i])
            y.append(target_scaled[i, 0])
        
        return np.array(X), np.array(y)
    
    def split_data(self, X: np.ndarray, y: np.ndarray, 
                   train_ratio: float = 0.7, val_ratio: float = 0.15) -> Tuple:
        """
        Split data into train, validation, and test sets
        
        Args:
            X: Feature sequences
            y: Target values
            train_ratio: Ratio for training data
            val_ratio: Ratio for validation data
            
        Returns:
            Tuple of (X_train, X_val, X_test, y_train, y_val, y_test)
        """
        n_samples = len(X)
        train_end = int(n_samples * train_ratio)
        val_end = int(n_samples * (train_ratio + val_ratio))
        
        X_train = X[:train_end]
        X_val = X[train_end:val_end]
        X_test = X[val_end:]
        
        y_train = y[:train_end]
        y_val = y[train_end:val_end]
        y_test = y[val_end:]
        
        print(f"Data split - Train: {len(X_train)}, Val: {len(X_val)}, Test: {len(X_test)}")
        
        return X_train, X_val, X_test, y_train, y_val, y_test
    
    def inverse_transform_predictions(self, predictions: np.ndarray) -> np.ndarray:
        """
        Inverse transform predictions to original scale
        
        Args:
            predictions: Scaled predictions
            
        Returns:
            Predictions in original scale
        """
        if 'target' not in self.scalers:
            raise ValueError("Target scaler not found. Run create_sequences first.")
        
        return self.scalers['target'].inverse_transform(predictions.reshape(-1, 1)).flatten()
    
    def get_feature_importance(self, model, feature_names: List[str] = None) -> pd.DataFrame:
        """
        Calculate feature importance (for tree-based models)
        
        Args:
            model: Trained model with feature_importances_ attribute
            feature_names: Names of features
            
        Returns:
            DataFrame with feature importance scores
        """
        if not hasattr(model, 'feature_importances_'):
            print("Model doesn't have feature_importances_ attribute")
            return None
        
        if feature_names is None:
            feature_names = self.feature_columns
        
        importance_df = pd.DataFrame({
            'feature': feature_names,
            'importance': model.feature_importances_
        }).sort_values('importance', ascending=False)
        
        return importance_df

def main():
    """
    Demonstrate data preprocessing functionality
    """
    # Initialize preprocessor
    preprocessor = StockDataPreprocessor()
    
    try:
        # Fetch and preprocess data
        data = preprocessor.fetch_stock_data('AAPL', period='2y')
        
        # Display basic info
        print("\nData shape:", data.shape)
        print("\nColumns:", list(data.columns))
        print("\nFirst few rows:")
        print(data.head())
        
        # Create sequences
        X, y = preprocessor.create_sequences(
            data, 
            target_col='Close', 
            sequence_length=60
        )
        
        print(f"\nSequence shapes - X: {X.shape}, y: {y.shape}")
        
        # Split data
        X_train, X_val, X_test, y_train, y_val, y_test = preprocessor.split_data(X, y)
        
        print("Data preprocessing completed successfully!")
        
    except Exception as e:
        print(f"Error during preprocessing: {e}")

if __name__ == "__main__":
    main()
