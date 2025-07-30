import numpy as np
import pandas as pd
import yfinance as yf
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from tensorflow.keras.optimizers import Adam
import matplotlib.pyplot as plt
import warnings
warnings.filterwarnings('ignore')

class StockPredictor:
    def __init__(self, symbol='AAPL', lookback_days=60):
        """
        Initialize the Stock Price Predictor
        
        Args:
            symbol (str): Stock symbol to predict
            lookback_days (int): Number of days to look back for prediction
        """
        self.symbol = symbol
        self.lookback_days = lookback_days
        self.scaler = MinMaxScaler(feature_range=(0, 1))
        self.model = None
        self.data = None
        
    def fetch_data(self, period='2y'):
        """
        Fetch stock data from Yahoo Finance
        
        Args:
            period (str): Time period for data ('1y', '2y', '5y', etc.)
        """
        print(f"Fetching data for {self.symbol}...")
        
        # Download stock data
        stock = yf.Ticker(self.symbol)
        self.data = stock.history(period=period)
        
        if self.data.empty:
            raise ValueError(f"No data found for symbol {self.symbol}")
            
        print(f"Downloaded {len(self.data)} days of data")
        return self.data
    
    def prepare_data(self, test_size=0.2):
        """
        Prepare data for LSTM model training
        
        Args:
            test_size (float): Proportion of data to use for testing
        """
        if self.data is None:
            raise ValueError("No data available. Call fetch_data() first.")
            
        # Use closing prices
        prices = self.data['Close'].values.reshape(-1, 1)
        
        # Scale the data
        scaled_data = self.scaler.fit_transform(prices)
        
        # Create sequences
        X, y = [], []
        for i in range(self.lookback_days, len(scaled_data)):
            X.append(scaled_data[i-self.lookback_days:i, 0])
            y.append(scaled_data[i, 0])
            
        X, y = np.array(X), np.array(y)
        
        # Split into train and test sets
        split_idx = int(len(X) * (1 - test_size))
        
        self.X_train = X[:split_idx]
        self.X_test = X[split_idx:]
        self.y_train = y[:split_idx]
        self.y_test = y[split_idx:]
        
        # Reshape for LSTM input
        self.X_train = self.X_train.reshape(self.X_train.shape[0], self.X_train.shape[1], 1)
        self.X_test = self.X_test.reshape(self.X_test.shape[0], self.X_test.shape[1], 1)
        
        print(f"Training data shape: {self.X_train.shape}")
        print(f"Testing data shape: {self.X_test.shape}")
        
    def build_model(self, lstm_units=50, dropout_rate=0.2):
        """
        Build LSTM model architecture
        
        Args:
            lstm_units (int): Number of LSTM units
            dropout_rate (float): Dropout rate for regularization
        """
        self.model = Sequential([
            LSTM(lstm_units, return_sequences=True, input_shape=(self.lookback_days, 1)),
            Dropout(dropout_rate),
            
            LSTM(lstm_units, return_sequences=True),
            Dropout(dropout_rate),
            
            LSTM(lstm_units),
            Dropout(dropout_rate),
            
            Dense(25),
            Dense(1)
        ])
        
        self.model.compile(
            optimizer=Adam(learning_rate=0.001),
            loss='mean_squared_error',
            metrics=['mae']
        )
        
        print("Model architecture:")
        self.model.summary()
        
    def train_model(self, epochs=100, batch_size=32, validation_split=0.1):
        """
        Train the LSTM model
        
        Args:
            epochs (int): Number of training epochs
            batch_size (int): Batch size for training
            validation_split (float): Validation split ratio
        """
        if self.model is None:
            raise ValueError("Model not built. Call build_model() first.")
            
        print("Training model...")
        
        # Add early stopping
        early_stopping = tf.keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        )
        
        # Train the model
        history = self.model.fit(
            self.X_train, self.y_train,
            epochs=epochs,
            batch_size=batch_size,
            validation_split=validation_split,
            callbacks=[early_stopping],
            verbose=1
        )
        
        return history
    
    def evaluate_model(self):
        """
        Evaluate model performance on test data
        """
        if self.model is None:
            raise ValueError("Model not trained. Call train_model() first.")
            
        # Make predictions
        y_pred = self.model.predict(self.X_test)
        
        # Inverse transform predictions
        y_test_actual = self.scaler.inverse_transform(self.y_test.reshape(-1, 1))
        y_pred_actual = self.scaler.inverse_transform(y_pred)
        
        # Calculate metrics
        mse = mean_squared_error(y_test_actual, y_pred_actual)
        rmse = np.sqrt(mse)
        mae = mean_absolute_error(y_test_actual, y_pred_actual)
        r2 = r2_score(y_test_actual, y_pred_actual)
        
        metrics = {
            'MSE': mse,
            'RMSE': rmse,
            'MAE': mae,
            'R²': r2
        }
        
        print("\nModel Performance Metrics:")
        for metric, value in metrics.items():
            print(f"{metric}: {value:.4f}")
            
        return metrics, y_test_actual, y_pred_actual
    
    def predict_future(self, days=30):
        """
        Predict future stock prices
        
        Args:
            days (int): Number of days to predict into the future
        """
        if self.model is None:
            raise ValueError("Model not trained. Call train_model() first.")
            
        # Get the last sequence from the data
        last_sequence = self.data['Close'].values[-self.lookback_days:]
        last_sequence_scaled = self.scaler.transform(last_sequence.reshape(-1, 1))
        
        predictions = []
        current_sequence = last_sequence_scaled.flatten()
        
        for _ in range(days):
            # Reshape for prediction
            X_pred = current_sequence.reshape(1, self.lookback_days, 1)
            
            # Make prediction
            next_pred = self.model.predict(X_pred, verbose=0)[0, 0]
            predictions.append(next_pred)
            
            # Update sequence for next prediction
            current_sequence = np.append(current_sequence[1:], next_pred)
        
        # Inverse transform predictions
        predictions = np.array(predictions).reshape(-1, 1)
        predictions_actual = self.scaler.inverse_transform(predictions)
        
        # Create future dates
        last_date = self.data.index[-1]
        future_dates = pd.date_range(start=last_date + pd.Timedelta(days=1), periods=days)
        
        # Create prediction dataframe
        predictions_df = pd.DataFrame({
            'Date': future_dates,
            'Predicted_Price': predictions_actual.flatten()
        })
        
        return predictions_df
    
    def plot_results(self, y_test_actual, y_pred_actual, predictions_df=None):
        """
        Plot historical data, test predictions, and future predictions
        """
        plt.figure(figsize=(15, 8))
        
        # Plot historical data
        plt.plot(self.data.index, self.data['Close'], label='Historical Prices', color='blue', alpha=0.7)
        
        # Plot test predictions
        test_dates = self.data.index[-len(y_test_actual):]
        plt.plot(test_dates, y_test_actual, label='Actual Test Prices', color='green')
        plt.plot(test_dates, y_pred_actual, label='Predicted Test Prices', color='red', linestyle='--')
        
        # Plot future predictions if provided
        if predictions_df is not None:
            plt.plot(predictions_df['Date'], predictions_df['Predicted_Price'], 
                    label='Future Predictions', color='orange', linestyle='--', linewidth=2)
        
        plt.title(f'{self.symbol} Stock Price Prediction using LSTM')
        plt.xlabel('Date')
        plt.ylabel('Price ($)')
        plt.legend()
        plt.grid(True, alpha=0.3)
        plt.tight_layout()
        plt.show()

def main():
    """
    Main function to demonstrate the stock prediction model
    """
    # Initialize predictor
    predictor = StockPredictor(symbol='AAPL', lookback_days=60)
    
    try:
        # Fetch and prepare data
        predictor.fetch_data(period='2y')
        predictor.prepare_data(test_size=0.2)
        
        # Build and train model
        predictor.build_model(lstm_units=50, dropout_rate=0.2)
        history = predictor.train_model(epochs=50, batch_size=32)
        
        # Evaluate model
        metrics, y_test_actual, y_pred_actual = predictor.evaluate_model()
        
        # Make future predictions
        future_predictions = predictor.predict_future(days=30)
        print("\nFuture Predictions (Next 30 days):")
        print(future_predictions.head(10))
        
        # Plot results
        predictor.plot_results(y_test_actual, y_pred_actual, future_predictions)
        
        # Save model
        predictor.model.save('stock_prediction_model.h5')
        print("\nModel saved as 'stock_prediction_model.h5'")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
