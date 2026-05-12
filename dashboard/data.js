/**
 * data.js
 * 
 * Simulated data derived from the Jupyter notebook's statistical summaries.
 * Original dataset: Student Dropout Prediction (10,000 records, 19 columns)
 * Dataset source: Kaggle - meharshanali/student-dropout-prediction-dataset
 */

// ========================================================
// Helper: generate random number using Box-Muller transform
// ========================================================
function gaussianRandom(mean, stddev) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stddev + mean;
}

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function roundTo(val, decimals) {
    const f = Math.pow(10, decimals);
    return Math.round(val * f) / f;
}

// ========================================================
// Generate the dataset (10,000 records)
// Based on the notebook's df.describe() and df.info()
// ========================================================
function generateDataset() {
    const N = 10000;

    // Category distributions
    const genders = ['Male', 'Female'];
    const internetAccess = ['Yes', 'No'];
    const partTimeJobs = ['Yes', 'No'];
    const scholarships = ['Yes', 'No'];
    const semesters = ['Year 1', 'Year 2', 'Year 3', 'Year 4'];
    const departments = ['Arts', 'Engineering', 'CS', 'Business', 'Science'];
    const parentalEd = ['High School', 'Bachelor', 'Master', 'PhD', 'No Education'];

    const records = [];

    for (let i = 0; i < N; i++) {
        const age = roundTo(clamp(gaussianRandom(21.03, 2.14), 17, 29.6), 1);
        const gender = genders[Math.random() < 0.5 ? 0 : 1];
        const familyIncome = roundTo(clamp(gaussianRandom(38377, 20496), 25000, 316601), 0);
        const internet = internetAccess[Math.random() < 0.7 ? 0 : 1];
        const studyHours = roundTo(clamp(gaussianRandom(4.01, 1.3), 0.5, 8.98), 2);
        const attendance = roundTo(clamp(gaussianRandom(81.74, 8.22), 38.2, 100), 1);
        const assignmentDelay = Math.round(clamp(gaussianRandom(1.8, 1.34), 0, 8));
        const travelTime = roundTo(clamp(gaussianRandom(30.18, 11.92), 5, 74.9), 1);
        const partTimeJob = partTimeJobs[Math.random() < 0.5 ? 0 : 1];
        const scholarship = scholarships[Math.random() < 0.3 ? 0 : 1];
        const stressIndex = roundTo(clamp(gaussianRandom(5.51, 1.77), 1, 10), 1);
        const gpa = roundTo(clamp(gaussianRandom(2.31, 1.06), 0, 4), 2);
        const semesterGpa = roundTo(clamp(gaussianRandom(2.3, 1.07), 0, 4), 2);
        const cgpa = roundTo(clamp(gaussianRandom(2.3, 1.07), 0, 4), 2);
        const semester = semesters[Math.floor(Math.random() * semesters.length)];
        const department = departments[Math.floor(Math.random() * departments.length)];
        const parentEd = parentalEd[Math.floor(Math.random() * parentalEd.length)];

        // Dropout: ~23.5% rate, influenced by GPA, attendance, stress
        let dropoutProb = 0.235;
        if (gpa < 1.5) dropoutProb += 0.15;
        if (attendance < 70) dropoutProb += 0.1;
        if (stressIndex > 7) dropoutProb += 0.08;
        if (studyHours < 2) dropoutProb += 0.05;
        dropoutProb = clamp(dropoutProb, 0, 0.7);
        const dropout = Math.random() < dropoutProb ? 1 : 0;

        // age-cat
        let ageCat;
        if (age <= 25) ageCat = 'teen';
        else if (age <= 30) ageCat = 'young-adult';
        else if (age <= 35) ageCat = 'semi-adult';
        else if (age <= 40) ageCat = 'adult';
        else if (age <= 45) ageCat = 'old-adult';
        else ageCat = 'old';

        const maleDropout = (gender === 'Male' && dropout === 1) ? 1 : 0;
        const femaleDropout = (gender === 'Female' && dropout === 1) ? 1 : 0;

        records.push({
            Student_ID: i + 1,
            Age: age,
            Gender: gender,
            Family_Income: familyIncome,
            Internet_Access: internet,
            Study_Hours_per_Day: studyHours,
            Attendance_Rate: attendance,
            Assignment_Delay_Days: assignmentDelay,
            Travel_Time_Minutes: travelTime,
            Part_Time_Job: partTimeJob,
            Scholarship: scholarship,
            Stress_Index: stressIndex,
            GPA: gpa,
            Semester_GPA: semesterGpa,
            CGPA: cgpa,
            Semester: semester,
            Department: department,
            Parental_Education: parentEd,
            Dropout: dropout,
            'age-cat': ageCat,
            'male-dropout': maleDropout,
            'female-dropout': femaleDropout
        });
    }

    return records;
}

// Generate data once
const studentData = generateDataset();

// ========================================================
// Aggregation utilities
// ========================================================
function countValues(data, field) {
    const counts = {};
    data.forEach(r => {
        const val = r[field];
        counts[val] = (counts[val] || 0) + 1;
    });
    return counts;
}

function getColumn(data, field) {
    return data.map(r => r[field]);
}

function getFilteredColumn(data, filterField, filterValue, field) {
    return data.filter(r => r[filterField] === filterValue).map(r => r[field]);
}

function mean(arr) {
    if (arr.length === 0) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// ========================================================
// Precomputed aggregations for charts
// ========================================================

// KPIs
const totalStudents = studentData.length;
const dropoutCount = studentData.filter(r => r.Dropout === 1).length;
const dropoutRate = roundTo((dropoutCount / totalStudents) * 100, 1);
const avgGpa = roundTo(mean(getColumn(studentData, 'GPA')), 2);
const avgStudyHours = roundTo(mean(getColumn(studentData, 'Study_Hours_per_Day')), 2);
const avgStress = roundTo(mean(getColumn(studentData, 'Stress_Index')), 2);
const avgIncome = Math.round(mean(getColumn(studentData, 'Family_Income')));

// Pie: Age Category
const ageCatCounts = countValues(studentData, 'age-cat');

// Bar: Age Category
// (same data as pie, different viz)

// Pie: Dropout
const dropoutCounts = countValues(studentData, 'Dropout');

// Pie: Gender
const genderCounts = countValues(studentData, 'Gender');

// Pie: Female Dropout
const femaleDropoutCounts = countValues(studentData, 'female-dropout');

// Pie: Male Dropout
const maleDropoutCounts = countValues(studentData, 'male-dropout');

// Pie: Part Time Job
const partTimeCounts = countValues(studentData, 'Part_Time_Job');

// Line: Stress vs GPA (aggregate by stress bins)
function computeStressGPA() {
    const buckets = {};
    studentData.forEach(r => {
        const sKey = roundTo(Math.round(r.Stress_Index * 2) / 2, 1);
        if (!buckets[sKey]) buckets[sKey] = [];
        buckets[sKey].push(r.GPA);
    });

    const keys = Object.keys(buckets).map(Number).sort((a, b) => a - b);
    const means = keys.map(k => roundTo(mean(buckets[k]), 2));
    return { x: keys, y: means };
}
const stressGpaData = computeStressGPA();

// Box: Income by Dropout
const incomeNotDropout = getFilteredColumn(studentData, 'Dropout', 0, 'Family_Income');
const incomeDropout = getFilteredColumn(studentData, 'Dropout', 1, 'Family_Income');

// Heatmap: Correlation matrix
function computeCorrelation(data, cols) {
    const n = data.length;
    const colData = {};
    cols.forEach(c => { colData[c] = getColumn(data, c); });

    // Means
    const means = {};
    cols.forEach(c => { means[c] = mean(colData[c]); });

    // Correlation matrix
    const matrix = [];
    cols.forEach(c1 => {
        const row = [];
        cols.forEach(c2 => {
            let sumXY = 0, sumX2 = 0, sumY2 = 0;
            for (let i = 0; i < n; i++) {
                const dx = colData[c1][i] - means[c1];
                const dy = colData[c2][i] - means[c2];
                sumXY += dx * dy;
                sumX2 += dx * dx;
                sumY2 += dy * dy;
            }
            const denom = Math.sqrt(sumX2 * sumY2);
            row.push(denom === 0 ? 0 : roundTo(sumXY / denom, 2));
        });
        matrix.push(row);
    });

    return matrix;
}

const numericalCols = [
    'Age', 'Family_Income', 'Study_Hours_per_Day', 'Attendance_Rate',
    'Assignment_Delay_Days', 'Travel_Time_Minutes', 'Stress_Index',
    'GPA', 'Semester_GPA', 'CGPA', 'Dropout'
];

const corrMatrix = computeCorrelation(studentData, numericalCols);
