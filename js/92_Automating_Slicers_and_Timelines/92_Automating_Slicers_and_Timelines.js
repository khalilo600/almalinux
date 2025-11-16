// This script demonstrates creating an interactive chart with Chart.js.
// This code is intended to be run in a web page with a canvas element and Chart.js included.

// --- HTML ---
// <canvas id="myInteractiveChart"></canvas>
// <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

// --- JavaScript ---
// const ctx = document.getElementById('myInteractiveChart').getContext('2d');
// const myChart = new Chart(ctx, {
//     type: 'line',
//     data: {
//         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
//         datasets: [{
//             label: 'Sales',
//             data: [12, 19, 3, 5, 2, 3],
//             borderColor: 'rgb(75, 192, 192)',
//             tension: 0.1
//         }]
//     },
//     options: {
//         scales: {
//             y: {
//                 beginAtZero: true
//             }
//         }
//     }
// });
console.log("This script is intended for browser-based interactive charts with Chart.js.");