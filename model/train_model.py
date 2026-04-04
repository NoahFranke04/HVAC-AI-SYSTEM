import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import joblib
import os

print("Generating synthetic HVAC dataset...")
np.random.seed(42)

# Simulate 5000 records
n_samples = 5000

# Features
current_temp = np.random.uniform(65, 90, n_samples)
humidity = np.random.uniform(30, 80, n_samples)
sq_ft = np.random.randint(500, 5000, n_samples)
occupancy = np.random.randint(1, 20, n_samples)
hvac_type = np.random.randint(0, 4, n_samples) # 0: Central, 1: Heat Pump, 2: Window, 3: Mini-Split

# Targets (Simulating physical reality)
optimal_temp = 72 - (humidity - 50) * 0.05 + np.random.normal(0, 1, n_samples)
temp_diff = np.abs(current_temp - optimal_temp)
base_energy = (sq_ft / 100) * 1.5
energy_consumption = base_energy + (temp_diff * 2) + (occupancy * 0.5) + (hvac_type * 3) + np.random.normal(0, 2, n_samples)

# Create DataFrame
df = pd.DataFrame({
    'current_temp': current_temp,
    'humidity': humidity,
    'sq_ft': sq_ft,
    'occupancy': occupancy,
    'hvac_type': hvac_type,
    'optimal_temp': optimal_temp,
    'energy_consumption': energy_consumption
})

X = df[['current_temp', 'humidity', 'sq_ft', 'occupancy', 'hvac_type']]
y = df[['optimal_temp', 'energy_consumption']]

print("Training Random Forest Multi-Output Regressor...")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

score = model.score(X_test, y_test)
print(f"Model trained! R^2 Score: {score:.4f}")

# Save the model to the backend directory using Windows-safe paths
out_dir = os.path.join('..', 'backend', 'models')
os.makedirs(out_dir, exist_ok=True)
model_path = os.path.join(out_dir, 'hvac_rf_model.pkl')

joblib.dump(model, model_path)
print(f"Model saved to {model_path}")