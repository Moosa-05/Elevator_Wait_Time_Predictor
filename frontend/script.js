async function getPrediction() {
  const floor = parseInt(document.getElementById("floor").value);
  const direction = document.getElementById("direction").value;  // "Up" or "Down"
  const people = parseInt(document.getElementById("people").value);
  const peak = document.getElementById("peak").value;
  const load = parseInt(document.getElementById("load").value);

  const data = {
    floor_requested: floor,
    direction: direction,
    people_count: people,
    peak_hour: peak,
    load_percent: load
  };

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.status === "success") {
      const predictedTime = parseFloat(result.predicted_wait_time_seconds).toFixed(2);
      document.getElementById("result").innerText = `Predicted Wait Time: ${predictedTime} seconds`;

      savePrediction({
        floor,
        direction,
        predictedTime
      });

    } else {
      document.getElementById("result").innerText = "Prediction error: " + result.message;
    }
  } catch (error) {
    document.getElementById("result").innerText = "Error calling API: " + error.message;
  }
}

// Save or update prediction in localStorage, separate for Up and Down directions
function savePrediction(prediction) {
  let predictions = JSON.parse(localStorage.getItem("predictions")) || [];

  // Check if prediction for this floor & direction exists; update if yes
  const index = predictions.findIndex(p => p.floor === prediction.floor && p.direction === prediction.direction);

  if (index !== -1) {
    predictions[index] = prediction;
  } else {
    predictions.push(prediction);
  }

  localStorage.setItem("predictions", JSON.stringify(predictions));
}
