import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, GRU, Dense, Dropout, BatchNormalization
from tensorflow.keras.optimizers import Adam, RMSprop
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
import numpy as np
import matplotlib.pyplot as plt
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import json
import os

class AdvancedStockPredictor:
    """
    Advanced LSTM/GRU model for stock price prediction with multiple architectures
    """
    
    def __init__(self, sequence_length=60, n_features=1):
        self.sequence_length = sequence_length
        self.n_features = n_features
        self.model = None
        self.history = None
        self.model_type = None
        
    def build_lstm_model(self, units=[50, 50, 25], dropout_rate=0.2, 
                        learning_rate=0.001, use_batch_norm=False):
        """
        Build LSTM model with customizable architecture
        
        Args:
            units: List of LSTM units for each layer
            dropout_rate: Dropout rate for regularization
            learning_rate: Learning rate for optimizer
            use_batch_norm: Whether to use batch normalization
        """
        self.model = Sequential()
        self.model_type = 'LSTM'
        
        # First LSTM layer
        self.model.add(LSTM(
            units[0], 
            return_sequences=True if len(units) > 1 else False,
            input_shape=(self.sequence_length, self.n_features)
        ))
        if use_batch_norm:
            self.model.add(BatchNormalization())
        self.model.add(Dropout(dropout_rate))
        
        # Additional LSTM layers
        for i, unit in enumerate(units[1:], 1):
            return_seq = i < len(units) - 1
            self.model.add(LSTM(unit, return_sequences=return_seq))
            if use_batch_norm:
                self.model.add(BatchNormalization())
            self.model.add(Dropout(dropout_rate))
        
        # Dense layers
        self.model.add(Dense(25, activation='relu'))
        self.model.add(Dropout(dropout_rate))
        self.model.add(Dense(1))
        
        # Compile model
        self.model.compile(
            optimizer=Adam(learning_rate=learning_rate),
            loss='mse',
            metrics=['mae', 'mape']
        )
        
        print(f"Built LSTM model with architecture: {units}")
        self.model.summary()
        
    def build_gru_model(self, units=[50, 50, 25], dropout_rate=0.2, 
                       learning_rate=0.001, use_batch_norm=False):
        """
        Build GRU model (alternative to LSTM)
        
        Args:
            units: List of GRU units for each layer
            dropout_rate: Dropout rate for regularization
            learning_rate: Learning rate for optimizer
            use_batch_norm: Whether to use batch normalization
        """
        self.model = Sequential()
        self.model_type = 'GRU'
        
        # First GRU layer
        self.model.add(GRU(
            units[0], 
            return_sequences=True if len(units) > 1 else False,
            input_shape=(self.sequence_length, self.n_features)
        ))
        if use_batch_norm:
            self.model.add(BatchNormalization())
        self.model.add(Dropout(dropout_rate))
        
        # Additional GRU layers
        for i, unit in enumerate(units[1:], 1):
            return_seq = i < len(units) - 1
            self.model.add(GRU(unit, return_sequences=return_seq))
            if use_batch_norm:
                self.model.add(BatchNormalization())
            self.model.add(Dropout(dropout_rate))
        
        # Dense layers
        self.model.add(Dense(25, activation='relu'))
        self.model.add(Dropout(dropout_rate))
        self.model.add(Dense(1))
        
        # Compile model
        self.model.compile(
            optimizer=Adam(learning_rate=learning_rate),
            loss='mse',
            metrics=['mae', 'mape']
        )
        
        print(f"Built GRU model with architecture: {units}")
        self.model.summary()
        
    def build_hybrid_model(self, lstm_units=50, gru_units=50, dropout_rate=0.2, learning_rate=0.001):
        """
        Build hybrid LSTM-GRU model
        
        Args:
            lstm_units: Number of LSTM units
            gru_units: Number of GRU units
            dropout_rate: Dropout rate
            learning_rate: Learning rate
        """
        self.model = Sequential()
        self.model_type = 'Hybrid'
        
        # LSTM layer
        self.model.add(LSTM(
            lstm_units, 
            return_sequences=True,
            input_shape=(self.sequence_length, self.n_features)
        ))
        self.model.add(Dropout(dropout_rate))
        
        # GRU layer
        self.model.add(GRU(gru_units, return_sequences=False))
        self.model.add(Dropout(dropout_rate))
        
        # Dense layers
        self.model.add(Dense(25, activation='relu'))
        self.model.add(Dropout(dropout_rate))
        self.model.add(Dense(1))
        
        # Compile model
        self.model.compile(
            optimizer=Adam(learning_rate=learning_rate),
            loss='mse',
            metrics=['mae', 'mape']
        )
        
        print("Built Hybrid LSTM-GRU model")
        self.model.summary()
        
    def train_model(self, X_train, y_train, X_val, y_val, 
                   epochs=100, batch_size=32, patience=15, 
                   save_best=True, model_name='best_model.h5'):
        """
        Train the model with advanced callbacks
        
        Args:
            X_train, y_train: Training data
            X_val, y_val: Validation data
            epochs: Maximum number of epochs
            batch_size: Batch size
            patience: Early stopping patience
            save_best: Whether to save the best model
            model_name: Name for saved model
        """
        if self.model is None:
            raise ValueError("Model not built. Call build_*_model() first.")
        
        # Define callbacks
        callbacks = []
        
        # Early stopping
        early_stopping = EarlyStopping(
            monitor='val_loss',
            patience=patience,
            restore_best_weights=True,
            verbose=1
        )
        callbacks.append(early_stopping)
        
        # Reduce learning rate on plateau
        reduce_lr = ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=patience//2,
            min_lr=1e-7,
            verbose=1
        )
        callbacks.append(reduce_lr)
        
        # Model checkpoint
        if save_best:
            checkpoint = ModelCheckpoint(
                model_name,
                monitor='val_loss',
                save_best_only=True,
                verbose=1
            )
            callbacks.append(checkpoint)
        
        print(f"Training {self.model_type} model...")
        
        # Train the model
        self.history = self.model.fit(
            X_train, y_train,
            validation_data=(X_val, y_val),
            epochs=epochs,
            batch_size=batch_size,
            callbacks=callbacks,
            verbose=1
        )
        
        print("Training completed!")
        return self.history
        
    def evaluate_model(self, X_test, y_test, scaler=None):
        """
        Evaluate model performance
        
        Args:
            X_test, y_test: Test data
            scaler: Scaler for inverse transformation
            
        Returns:
            Dictionary of metrics
        """
        if self.model is None:
            raise ValueError("Model not trained.")
        
        # Make predictions
        y_pred = self.model.predict(X_test, verbose=0)
        
        # Inverse transform if scaler provided
        if scaler is not None:
            y_test_orig = scaler.inverse_transform(y_test.reshape(-1, 1)).flatten()
            y_pred_orig = scaler.inverse_transform(y_pred).flatten()
        else:
            y_test_orig = y_test
            y_pred_orig = y_pred.flatten()
        
        # Calculate metrics
        mse = mean_squared_error(y_test_orig, y_pred_orig)
        rmse = np.sqrt(mse)
        mae = mean_absolute_error(y_test_orig, y_pred_orig)
        r2 = r2_score(y_test_orig, y_pred_orig)
        
        # Calculate percentage accuracy
        mape = np.mean(np.abs((y_test_orig - y_pred_orig) / y_test_orig)) * 100
        accuracy = 100 - mape
        
        metrics = {
            'MSE': mse,
            'RMSE': rmse,
            'MAE': mae,
            'R²': r2,
            'MAPE': mape,
            'Accuracy': accuracy
        }
        
        print(f"\n{self.model_type} Model Performance:")
        print("-" * 40)
        for metric, value in metrics.items():
            print(f"{metric}: {value:.4f}")
        
        return metrics, y_test_orig, y_pred_orig
        
    def plot_training_history(self):
        """
        Plot training history
        """
        if self.history is None:
            print("No training history available.")
            return
        
        fig, axes = plt.subplots(2, 2, figsize=(15, 10))
        
        # Loss
        axes[0, 0].plot(self.history.history['loss'], label='Training Loss')
        axes[0, 0].plot(self.history.history['val_loss'], label='Validation Loss')
        axes[0, 0].set_title('Model Loss')
        axes[0, 0].set_xlabel('Epoch')
        axes[0, 0].set_ylabel('Loss')
        axes[0, 0].legend()
        axes[0, 0].grid(True)
        
        # MAE
        axes[0, 1].plot(self.history.history['mae'], label='Training MAE')
        axes[0, 1].plot(self.history.history['val_mae'], label='Validation MAE')
        axes[0, 1].set_title('Mean Absolute Error')
        axes[0, 1].set_xlabel('Epoch')
        axes[0, 1].set_ylabel('MAE')
        axes[0, 1].legend()
        axes[0, 1].grid(True)
        
        # MAPE
        axes[1, 0].plot(self.history.history['mape'], label='Training MAPE')
        axes[1, 0].plot(self.history.history['val_mape'], label='Validation MAPE')
        axes[1, 0].set_title('Mean Absolute Percentage Error')
        axes[1, 0].set_xlabel('Epoch')
        axes[1, 0].set_ylabel('MAPE')
        axes[1, 0].legend()
        axes[1, 0].grid(True)
        
        # Learning rate (if available)
        if 'lr' in self.history.history:
            axes[1, 1].plot(self.history.history['lr'])
            axes[1, 1].set_title('Learning Rate')
            axes[1, 1].set_xlabel('Epoch')
            axes[1, 1].set_ylabel('Learning Rate')
            axes[1, 1].set_yscale('log')
            axes[1, 1].grid(True)
        else:
            axes[1, 1].text(0.5, 0.5, 'Learning Rate\nNot Available', 
                           ha='center', va='center', transform=axes[1, 1].transAxes)
        
        plt.tight_layout()
        plt.show()
        
    def plot_predictions(self, y_true, y_pred, title="Predictions vs Actual"):
        """
        Plot predictions vs actual values
        
        Args:
            y_true: True values
            y_pred: Predicted values
            title: Plot title
        """
        plt.figure(figsize=(15, 8))
        
        # Plot actual vs predicted
        plt.subplot(2, 1, 1)
        plt.plot(y_true, label='Actual', alpha=0.7)
        plt.plot(y_pred, label='Predicted', alpha=0.7)
        plt.title(title)
        plt.xlabel('Time')
        plt.ylabel('Price')
        plt.legend()
        plt.grid(True)
        
        # Plot residuals
        plt.subplot(2, 1, 2)
        residuals = y_true - y_pred
        plt.plot(residuals, alpha=0.7)
        plt.title('Residuals (Actual - Predicted)')
        plt.xlabel('Time')
        plt.ylabel('Residual')
        plt.axhline(y=0, color='r', linestyle='--')
        plt.grid(True)
        
        plt.tight_layout()
        plt.show()
        
    def save_model_config(self, filename='model_config.json'):
        """
        Save model configuration
        
        Args:
            filename: Configuration file name
        """
        config = {
            'model_type': self.model_type,
            'sequence_length': self.sequence_length,
            'n_features': self.n_features,
            'architecture': str(self.model.get_config()) if self.model else None
        }
        
        with open(filename, 'w') as f:
            json.dump(config, f, indent=2)
        
        print(f"Model configuration saved to {filename}")

def compare_models(X_train, y_train, X_val, y_val, X_test, y_test, scaler=None):
    """
    Compare different model architectures
    
    Args:
        Training, validation, and test data
        scaler: Scaler for inverse transformation
        
    Returns:
        Dictionary of model performances
    """
    models = {}
    results = {}
    
    # LSTM Model
    print("Training LSTM Model...")
    lstm_model = AdvancedStockPredictor(sequence_length=X_train.shape[1], n_features=X_train.shape[2])
    lstm_model.build_lstm_model(units=[50, 50, 25], dropout_rate=0.2)
    lstm_model.train_model(X_train, y_train, X_val, y_val, epochs=50, patience=10)
    lstm_metrics, _, _ = lstm_model.evaluate_model(X_test, y_test, scaler)
    models['LSTM'] = lstm_model
    results['LSTM'] = lstm_metrics
    
    # GRU Model
    print("\nTraining GRU Model...")
    gru_model = AdvancedStockPredictor(sequence_length=X_train.shape[1], n_features=X_train.shape[2])
    gru_model.build_gru_model(units=[50, 50, 25], dropout_rate=0.2)
    gru_model.train_model(X_train, y_train, X_val, y_val, epochs=50, patience=10)
    gru_metrics, _, _ = gru_model.evaluate_model(X_test, y_test, scaler)
    models['GRU'] = gru_model
    results['GRU'] = gru_metrics
    
    # Hybrid Model
    print("\nTraining Hybrid Model...")
    hybrid_model = AdvancedStockPredictor(sequence_length=X_train.shape[1], n_features=X_train.shape[2])
    hybrid_model.build_hybrid_model(lstm_units=50, gru_units=50, dropout_rate=0.2)
    hybrid_model.train_model(X_train, y_train, X_val, y_val, epochs=50, patience=10)
    hybrid_metrics, _, _ = hybrid_model.evaluate_model(X_test, y_test, scaler)
    models['Hybrid'] = hybrid_model
    results['Hybrid'] = hybrid_metrics
    
    # Print comparison
    print("\n" + "="*60)
    print("MODEL COMPARISON")
    print("="*60)
    
    metrics_df = pd.DataFrame(results).T
    print(metrics_df.round(4))
    
    # Find best model
    best_model_name = min(results.keys(), key=lambda x: results[x]['RMSE'])
    print(f"\nBest Model: {best_model_name} (Lowest RMSE: {results[best_model_name]['RMSE']:.4f})")
    
    return models, results

def main():
    """
    Main function for model training demonstration
    """
    # This would typically load preprocessed data
    print("Advanced Stock Prediction Model Training")
    print("This script demonstrates various model architectures for stock prediction.")
    print("To use this script, first run data_preprocessing.py to prepare your data.")

if __name__ == "__main__":
    main()
