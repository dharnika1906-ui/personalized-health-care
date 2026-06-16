const chartColors = ['#1a237e','#e53935','#ffb300','#43a047','#8e24aa'];

// Blood Pressure (Bar Chart)
new Chart(document.getElementById('bpChart').getContext('2d'), {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May'],
        datasets: [{
            label: 'Systolic',
            data: [120,125,118,122,130],
            backgroundColor: chartColors[0]
        },{
            label: 'Diastolic',
            data: [80,85,78,82,88],
            backgroundColor: chartColors[1]
        }]
    },
    options: {
        responsive:true,
        plugins:{legend:{position:'top'}},
        scales:{y:{beginAtZero:true}}
    }
});

// Sugar Level (Line Chart)
new Chart(document.getElementById('sugarChart').getContext('2d'), {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May'],
        datasets: [{
            label: 'Sugar Level',
            data: [90,95,100,92,98],
            borderColor: chartColors[2],
            backgroundColor: chartColors[2]+'33',
            fill:true,
            tension:0.3
        }]
    },
    options: {responsive:true}
});

// Weight (Bar Chart)
new Chart(document.getElementById('weightChart').getContext('2d'), {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May'],
        datasets: [{
            label: 'Weight (kg)',
            data: [60,61,62,61.5,62.2],
            backgroundColor: chartColors
        }]
    },
    options: {responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:false}}}
});

// BMI (Line Chart)
new Chart(document.getElementById('bmiChart').getContext('2d'), {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May'],
        datasets: [{
            label: 'BMI',
            data: [22,22.1,22.3,22.2,22.4],
            borderColor: chartColors[3],
            backgroundColor: chartColors[3]+'33',
            fill:true,
            tension:0.3
        }]
    },
    options: {responsive:true, plugins:{legend:{display:false}}}
});