let currentChart = null;

function generateGraph() {
    // 1. Get values for m and c typed by the user
    const m = parseFloat(document.getElementById('slope-m').value);
    const c = parseFloat(document.getElementById('intercept-c').value);

    if (isNaN(m) || isNaN(c)) {
        alert("Please enter valid numbers for slope and intercept!");
        return;
    }

    // 2. Generate mathematical coordinate data points for x from -5 to 5
    const xValues = [];
    const yValues = [];

    for (let x = -5; x <= 5; x++) {
        xValues.push(x);
        yValues.push(m * x + c); // The core linear equation formula
    }

    // 3. Destroy old chart instance if it exists, so charts don't overlap
    if (currentChart) {
        currentChart.destroy();
    }

    // 4. Initialize Chart.js configuration grid
    const ctx = document.getElementById('mathChart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: [{
                label: `y = ${m}x + ${c}`,
                data: yValues,
                borderColor: '#38bdf8',
                borderWidth: 3,
                fill: false,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: { title: { display: true, text: 'X Axis', color: '#94a3b8' }, ticks: { color: '#94a3b8' } },
                y: { title: { display: true, text: 'Y Axis', color: '#94a3b8' }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    // 5. Update numerical mathematical analysis box text details
    const xIntercept = m !== 0 ? (-c / m).toFixed(2) : "None (Parallel to X-axis)";
    document.getElementById('analysis-text').innerHTML = `
        • <strong>Slope (m):</strong> ${m} (The line goes ${m > 0 ? 'upward' : m < 0 ? 'downward' : 'flat'}).<br>
        • <strong>Y-Intercept (c):</strong> The line crosses the Y axis at exactly (0, ${c}).<br>
        • <strong>X-Intercept:</strong> The line crosses the X axis at exactly (${xIntercept}, 0).
    `;
}

// Automatically generate a default graph when the user loads the page
window.onload = generateGraph;