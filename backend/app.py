from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import joblib
import pandas as pd
import os
import random

app = Flask(__name__, static_folder="../frontend")
CORS(app)

# Load trained model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
model = joblib.load(MODEL_PATH)
print("Model loaded successfully.")

# ---------------- AI PREDICTION API ----------------

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        floor_requested = int(data["floor_requested"])
        direction = data["direction"]
        people_count = int(data["people_count"])
        peak_hour = data["peak_hour"]
        load_percent = int(data["load_percent"])

        # Convert categorical to numeric
        direction_num = 1 if str(direction).lower() == "up" else 0
        peak_hour_num = 1 if str(peak_hour).lower() == "yes" else 0

        input_df = pd.DataFrame([{
            "floor_requested": floor_requested,
            "direction": direction_num,
            "people_count": people_count,
            "peak_hour": peak_hour_num,
            "load_percent": load_percent
        }])

        prediction = model.predict(input_df)[0]

        return jsonify({
            "status": "success",
            "predicted_wait_time_seconds": round(float(prediction), 2)
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# ---------------- LIVE TRAFFIC SIMULATOR API ----------------

@app.route("/live-traffic", methods=["GET"])
def live_traffic():
    data = []

    for floor in range(1, 13):
        data.append({
            "floor": floor,
            "wait_time": round(random.uniform(5, 60), 2)
        })

    return jsonify(data)

# ---------------- FRONTEND ROUTES ----------------

@app.route("/")
def serve_index():
    return send_from_directory(app.static_folder, "index.html")

@app.route("/graph")
def serve_graph():
    return send_from_directory(app.static_folder, "graph.html")

@app.route("/<path:path>")
def serve_static_files(path):
    return send_from_directory(app.static_folder, path)

# ---------------- RUN SERVER ----------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)
