let chart = null;

function randomDirection() {
    return Math.random() > 0.5 ? "Up" : "Down";
}

function randomPeople() {
    return Math.floor(Math.random() * 8) + 1;
}

function randomLoad() {
    return Math.floor(Math.random() * 80) + 10;
}

async function getPredictionForFloor(floor, direction, people, peak, load) {
    const data = {
        floor_requested: floor,
        direction: direction,
        people_count: people,
        peak_hour: peak,
        load_percent: load
    };

    const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.status === "success") {
        return parseFloat(result.predicted_wait_time_seconds);
    } else {
        return 0;
    }
}

async function buildGraph() {
    const labels = [];
    const values = [];

    for (let floor = 1; floor <= 12; floor++) {
        const direction = randomDirection();
        const people = randomPeople();
        const load = randomLoad();
        const peak = Math.random() > 0.5 ? "Yes" : "No";

        const waitTime = await getPredictionForFloor(
            floor,
            direction,
            people,
            peak,
            load
        );

        labels.push("Floor " + floor);
        values.push(waitTime);
    }

    const ctx = document.getElementById("waitTimeChart").getContext("2d");

    if (!chart) {
        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Predicted Wait Time (seconds)",
                    data: values,
                    borderWidth: 3,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    } else {
        chart.data.labels = labels;
        chart.data.datasets[0].data = values;
        chart.update();
    }
}

// auto-update every 3 seconds
setInterval(buildGraph, 3000);
