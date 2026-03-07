let colorChart, platformChart, ratingChart, featureChart;

async function fetchData() {
    try {
        const [respData, analyticsData] = await Promise.all([
            fetch('/api/responses').then(r => r.json()),
            fetch('/api/analytics').then(r => r.json())
        ]);

        updateDashboard(respData, analyticsData);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function updateDashboard(responses, analytics) {
    // 1. Update Total Count
    document.getElementById('totalCount').innerText = analytics.totalSubmissions;

    // 2. Update Table
    const tableBody = document.getElementById('responseTableBody');
    tableBody.innerHTML = responses.map(r => `
        <tr>
            <td>${r.fullName}</td>
            <td>${r.email}</td>
            <td><span class="badge rounded-pill bg-secondary" style="background-color: ${r.colorPreference.toLowerCase()} !important">${r.colorPreference}</span></td>
            <td>${r.platformUsed}</td>
            <td>${'★'.repeat(r.rating)}</td>
            <td>${new Date(r.submittedAt).toLocaleDateString()}</td>
        </tr>
    `).join('') || '<tr><td colspan="6" class="text-center py-4">No responses founded.</td></tr>';

    // 3. Update Charts
    updateColorChart(analytics.colorDistribution);
    updatePlatformChart(analytics.platformDistribution);
    updateRatingChart(analytics.ratingDistribution);
    updateFeatureChart(analytics.featureCounts);
}

function updateColorChart(data) {
    const ctx = document.getElementById('colorChart').getContext('2d');
    if (colorChart) colorChart.destroy();

    colorChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: ['#ff6384', '#36a2eb', '#4bc0c0', '#ffcd56', '#9966ff']
            }]
        }
    });
}

function updatePlatformChart(data) {
    const ctx = document.getElementById('platformChart').getContext('2d');
    if (platformChart) platformChart.destroy();

    platformChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: ['#4bc0c0', '#36a2eb', '#9966ff', '#ff9f40']
            }]
        }
    });
}

function updateRatingChart(data) {
    const ctx = document.getElementById('ratingChart').getContext('2d');
    if (ratingChart) ratingChart.destroy();

    ratingChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'],
            datasets: [{
                label: 'Global Rating Distribution',
                data: [data[1], data[2], data[3], data[4], data[5]],
                backgroundColor: '#36a2eb'
            }]
        },
        options: {
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}

function updateFeatureChart(data) {
    const ctx = document.getElementById('featureChart').getContext('2d');
    if (featureChart) featureChart.destroy();

    featureChart = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: ['#ff6384', '#36a2eb', '#4bc0c0']
            }]
        }
    });
}

// Initial Load
document.addEventListener('DOMContentLoaded', fetchData);
