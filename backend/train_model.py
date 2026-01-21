import numpy as np
import pandas as pd
import joblib
from sklearn.linear_model import LinearRegression

np.random.seed(42)

print("Training physics-based elevator model...")

data = []

for _ in range(20000):
    floor = np.random.randint(1, 15)
    direction = np.random.randint(0, 2)
    people = np.random.randint(1, 20)
    peak = np.random.randint(0, 2)
    load = np.random.randint(10, 100)

    wait_time = (
        floor * 3.0 +
        people * 1.8 +
        load * 0.15 +
        peak * 18 +
        direction * 2
    )

    data.append([
        floor, direction, people, peak, load, wait_time
    ])

df = pd.DataFrame(data, columns=[
    "floor_requested",
    "direction",
    "people_count",
    "peak_hour",
    "load_percent",
    "wait_time_seconds"
])

X = df[["floor_requested", "direction", "people_count", "peak_hour", "load_percent"]]
y = df["wait_time_seconds"]

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, "model.pkl")

print("Model trained and saved as model.pkl")
