/**
 * charts.js
 * 
 * Plotly chart rendering functions for each visualization in the notebook.
 * All charts use a dark theme with custom color palettes.
 */

// ========================================================
// Shared Plotly layout config
// ========================================================
const darkLayout = {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: {
        family: 'Inter, sans-serif',
        color: '#94a3b8',
        size: 12
    },
    margin: { t: 40, r: 20, b: 50, l: 60 },
    showlegend: true,
    legend: {
        bgcolor: 'rgba(0,0,0,0)',
        bordercolor: 'rgba(255,255,255,0.05)',
        font: { color: '#94a3b8', size: 11 }
    },
    hoverlabel: {
        bgcolor: '#1e293b',
        bordercolor: '#334155',
        font: { color: '#f1f5f9', size: 12 }
    }
};

const plotlyConfig = {
    responsive: true,
    displayModeBar: false
};

// Color palette
const palette = [
    '#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b',
    '#ef4444', '#ec4899', '#3b82f6', '#14b8a6', '#f97316'
];

const gradientColors = [
    ['#6366f1', '#818cf8'],
    ['#8b5cf6', '#a78bfa'],
    ['#06b6d4', '#22d3ee'],
    ['#10b981', '#34d399'],
    ['#f59e0b', '#fbbf24'],
    ['#ef4444', '#f87171'],
    ['#ec4899', '#f472b6'],
    ['#3b82f6', '#60a5fa'],
    ['#14b8a6', '#2dd4bf'],
    ['#f97316', '#fb923c']
];

// ========================================================
// 1. Pie Chart: Age Category Distribution
// ========================================================
function renderAgePie() {
    const labels = Object.keys(ageCatCounts);
    const values = Object.values(ageCatCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: palette.slice(0, labels.length),
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 11, color: '#f1f5f9' },
        hoverinfo: 'label+value+percent',
        pull: labels.map(() => 0.02)
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Age</b>',
            font: { size: 16, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-age-pie', data, layout, plotlyConfig);
}

// ========================================================
// 2. Bar Chart: Age Category Count
// ========================================================
function renderAgeBar() {
    const labels = Object.keys(ageCatCounts);
    const values = Object.values(ageCatCounts);

    const data = [{
        type: 'bar',
        x: labels,
        y: values,
        marker: {
            color: values.map((_, i) => palette[i % palette.length]),
            line: { color: 'rgba(255,255,255,0.1)', width: 1 },
            opacity: 0.9
        },
        text: values.map(v => v.toLocaleString()),
        textposition: 'outside',
        textfont: { color: '#94a3b8', size: 11 },
        hoverinfo: 'x+y'
    }];

    const layout = {
        ...darkLayout,
        showlegend: false,
        xaxis: {
            title: 'Age Category',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.03)'
        },
        yaxis: {
            title: 'Count',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.04)',
            zeroline: false
        },
        bargap: 0.3
    };

    Plotly.newPlot('chart-age-bar', data, layout, plotlyConfig);
}

// ========================================================
// 3. Line Chart: Stress Index vs GPA
// ========================================================
function renderStressGPA() {
    const data = [{
        type: 'scatter',
        mode: 'lines+markers',
        x: stressGpaData.x,
        y: stressGpaData.y,
        line: {
            color: '#8b5cf6',
            width: 3,
            shape: 'spline'
        },
        marker: {
            color: '#6366f1',
            size: 7,
            line: { color: '#a78bfa', width: 2 }
        },
        fill: 'tozeroy',
        fillcolor: 'rgba(99, 102, 241, 0.08)',
        name: 'Avg GPA',
        hovertemplate: 'Stress: %{x}<br>Avg GPA: %{y}<extra></extra>'
    }];

    const layout = {
        ...darkLayout,
        showlegend: false,
        xaxis: {
            title: 'Stress Index',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.04)',
            zeroline: false
        },
        yaxis: {
            title: 'Average GPA',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.04)',
            zeroline: false,
            range: [0, 4]
        }
    };

    Plotly.newPlot('chart-stress-gpa', data, layout, plotlyConfig);
}

// ========================================================
// 4. Box Plot: Family Income by Dropout Status
// ========================================================
function renderIncomeBox() {
    const data = [
        {
            type: 'box',
            y: incomeNotDropout.slice(0, 2000), // sample for perf
            name: 'Not Dropout (0)',
            marker: { color: '#10b981' },
            line: { color: '#10b981' },
            fillcolor: 'rgba(16, 185, 129, 0.15)',
            boxmean: 'sd'
        },
        {
            type: 'box',
            y: incomeDropout.slice(0, 2000),
            name: 'Dropout (1)',
            marker: { color: '#ef4444' },
            line: { color: '#ef4444' },
            fillcolor: 'rgba(239, 68, 68, 0.15)',
            boxmean: 'sd'
        }
    ];

    const layout = {
        ...darkLayout,
        xaxis: {
            title: 'Dropout Status',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.03)'
        },
        yaxis: {
            title: 'Family Income ($)',
            titlefont: { color: '#64748b' },
            tickfont: { color: '#94a3b8' },
            gridcolor: 'rgba(255,255,255,0.04)',
            zeroline: false
        },
        boxgap: 0.4,
        boxgroupgap: 0.3
    };

    Plotly.newPlot('chart-income-box', data, layout, plotlyConfig);
}

// ========================================================
// 5. Pie Chart: Dropout Distribution
// ========================================================
function renderDropoutPie() {
    const labels = Object.keys(dropoutCounts).map(k => k === '0' ? 'Not Dropout' : 'Dropout');
    const values = Object.values(dropoutCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: ['#10b981', '#ef4444'],
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 12, color: '#f1f5f9' },
        pull: [0, 0.05]
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Dropout</b>',
            font: { size: 14, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-dropout-pie', data, layout, plotlyConfig);
}

// ========================================================
// 6. Pie Chart: Gender Distribution
// ========================================================
function renderGenderPie() {
    const labels = Object.keys(genderCounts);
    const values = Object.values(genderCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: ['#3b82f6', '#ec4899'],
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 12, color: '#f1f5f9' },
        pull: [0.02, 0.02]
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Gender</b>',
            font: { size: 14, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-gender-pie', data, layout, plotlyConfig);
}

// ========================================================
// 7. Pie Chart: Female Dropout
// ========================================================
function renderFemaleDropoutPie() {
    const labels = Object.keys(femaleDropoutCounts).map(k => k === '0' ? 'No' : 'Yes');
    const values = Object.values(femaleDropoutCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: ['#06b6d4', '#ec4899'],
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 12, color: '#f1f5f9' },
        pull: [0, 0.05]
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Female<br>Dropout</b>',
            font: { size: 12, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-female-dropout', data, layout, plotlyConfig);
}

// ========================================================
// 8. Pie Chart: Male Dropout
// ========================================================
function renderMaleDropoutPie() {
    const labels = Object.keys(maleDropoutCounts).map(k => k === '0' ? 'No' : 'Yes');
    const values = Object.values(maleDropoutCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: ['#06b6d4', '#3b82f6'],
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 12, color: '#f1f5f9' },
        pull: [0, 0.05]
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Male<br>Dropout</b>',
            font: { size: 12, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-male-dropout', data, layout, plotlyConfig);
}

// ========================================================
// 9. Pie Chart: Part Time Job
// ========================================================
function renderPartTimePie() {
    const labels = Object.keys(partTimeCounts);
    const values = Object.values(partTimeCounts);

    const data = [{
        type: 'pie',
        labels: labels,
        values: values,
        hole: 0.55,
        marker: {
            colors: ['#f59e0b', '#6366f1'],
            line: { color: '#0a0e1a', width: 2 }
        },
        textposition: 'inside',
        textinfo: 'percent+label',
        textfont: { size: 12, color: '#f1f5f9' },
        pull: [0.02, 0.02]
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        showlegend: true,
        legend: {
            ...darkLayout.legend,
            orientation: 'h',
            y: -0.1,
            x: 0.5,
            xanchor: 'center'
        },
        annotations: [{
            text: '<b>Part-Time<br>Job</b>',
            font: { size: 12, color: '#f1f5f9' },
            showarrow: false,
            x: 0.5, y: 0.5
        }]
    };

    Plotly.newPlot('chart-parttime-pie', data, layout, plotlyConfig);
}

// ========================================================
// 10. Heatmap: Correlation Matrix
// ========================================================
function renderHeatmap() {
    // Short labels for display
    const shortLabels = [
        'Age', 'Income', 'Study Hrs', 'Attendance',
        'Assign Delay', 'Travel Time', 'Stress',
        'GPA', 'Sem GPA', 'CGPA', 'Dropout'
    ];

    // Create annotation text
    const annotations = [];
    for (let i = 0; i < corrMatrix.length; i++) {
        for (let j = 0; j < corrMatrix[i].length; j++) {
            annotations.push({
                x: shortLabels[j],
                y: shortLabels[i],
                text: corrMatrix[i][j].toFixed(2),
                font: {
                    size: 9,
                    color: Math.abs(corrMatrix[i][j]) > 0.5 ? '#f1f5f9' : '#94a3b8'
                },
                showarrow: false
            });
        }
    }

    const data = [{
        type: 'heatmap',
        z: corrMatrix,
        x: shortLabels,
        y: shortLabels,
        colorscale: [
            [0, '#3b82f6'],
            [0.25, '#6366f1'],
            [0.5, '#1e1b4b'],
            [0.75, '#ef4444'],
            [1, '#fbbf24']
        ],
        zmin: -1,
        zmax: 1,
        hoverongaps: false,
        hovertemplate: '%{x} vs %{y}<br>Correlation: %{z:.2f}<extra></extra>',
        colorbar: {
            title: {
                text: 'Correlation',
                font: { color: '#94a3b8', size: 12 }
            },
            tickfont: { color: '#94a3b8', size: 10 },
            thickness: 12,
            len: 0.75
        }
    }];

    const layout = {
        ...darkLayout,
        margin: { t: 20, r: 80, b: 80, l: 100 },
        showlegend: false,
        xaxis: {
            tickfont: { color: '#94a3b8', size: 10 },
            tickangle: -45,
            side: 'bottom',
            gridcolor: 'rgba(255,255,255,0.03)'
        },
        yaxis: {
            tickfont: { color: '#94a3b8', size: 10 },
            autorange: 'reversed',
            gridcolor: 'rgba(255,255,255,0.03)'
        },
        annotations: annotations
    };

    Plotly.newPlot('chart-heatmap', data, layout, plotlyConfig);
}
