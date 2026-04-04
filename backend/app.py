from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import joblib
import pandas as pd
import os

app = Flask(__name__)
CORS(app) # Allow React frontend to communicate with Flask

# Load the ML Model safely using Windows-friendly paths
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'hvac_rf_model.pkl')
try:
    model = joblib.load(MODEL_PATH)
except:
    model = None
    print("Warning: ML Model not found. Please run the training script first.")

# HVAC mapping for ML model
HVAC_MAP = {'Central AC': 0, 'Heat Pump': 1, 'Window Unit': 2, 'Mini-Split': 3}

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    
    # 1. Extract inputs
    current_temp = float(data.get('temperature', 72))
    humidity = float(data.get('humidity', 50))
    sq_ft = int(data.get('square_footage', 1000))
    occupancy = int(data.get('occupancy', 2))
    hvac_type = data.get('hvac_type', 'Central AC')
    mode = data.get('mode', 'Eco Mode')
    
    # 2. Format for ML model
    hvac_encoded = HVAC_MAP.get(hvac_type, 0)
    input_df = pd.DataFrame([[current_temp, humidity, sq_ft, occupancy, hvac_encoded]], 
                            columns=['current_temp', 'humidity', 'sq_ft', 'occupancy', 'hvac_type'])
    
    # 3. Predict using Scikit-Learn
    if model:
        prediction = model.predict(input_df)[0]
        rec_temp = round(prediction[0], 1)
        energy_kwh = round(prediction[1], 2)
    else:
        # Fallback dummy logic if model missing
        rec_temp = 74.0 if mode == 'Eco Mode' else 71.0
        energy_kwh = 15.5
        
    # Apply V3 Mode Modifiers programmatically
    if mode == 'Eco Mode':
        rec_temp += 1.5 # Warmer in summer saves energy
        energy_kwh *= 0.85
    elif mode == 'Comfort Mode':
        rec_temp -= 1.0 # Cooler
        energy_kwh *= 1.2
        
    efficiency_score = max(0, min(100, int(100 - (energy_kwh / (sq_ft / 100)) * 10)))

    # 4. Save to Database
    conn = sqlite3.connect('hvac_history.db')
    c = conn.cursor()
    c.execute('''INSERT INTO predictions 
                 (current_temp, humidity, sq_ft, occupancy, hvac_type, mode, recommended_temp, energy_consumption, efficiency_score) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)''',
              (current_temp, humidity, sq_ft, occupancy, hvac_type, mode, rec_temp, energy_kwh, efficiency_score))
    conn.commit()
    conn.close()
    
    return jsonify({
        'recommended_temperature': rec_temp,
        'estimated_energy_kwh': round(energy_kwh, 2),
        'efficiency_score': efficiency_score,
        'daily_cost': round(energy_kwh * 0.15, 2) # Assuming $0.15 per kWh
    })

@app.route('/history', methods=['GET'])
def get_history():
    conn = sqlite3.connect('hvac_history.db')
    c = conn.cursor()
    c.execute('SELECT * FROM predictions ORDER BY timestamp DESC LIMIT 10')
    rows = c.fetchall()
    conn.close()
    
    history = []
    for r in rows:
        history.append({
            'timestamp': r[1],
            'sq_ft': r[4],
            'mode': r[7],
            'recommended_temp': r[8],
            'energy_consumption': r[9],
            'efficiency_score': r[10]
        })
    return jsonify(history)

if __name__ == '__main__':
    app.run(debug=True, port=5000)