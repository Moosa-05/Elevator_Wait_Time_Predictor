import kagglehub
import pandas as pd
import os

print("Downloading dataset...")

path = kagglehub.dataset_download("prince7489/elevator-traffic-analytics-dataset")
print("Dataset downloaded to:", path)

csv_files = [f for f in os.listdir(path) if f.endswith(".csv")]

if not csv_files:
    raise Exception("No CSV file found in dataset")

csv_path = os.path.join(path, csv_files[0])

df = pd.read_csv(csv_path)

df.to_csv("elevator_traffic.csv", index=False)
print("Dataset saved as elevator_traffic.csv")
