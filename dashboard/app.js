/**
 * app.js
 * 
 * Main application logic: tab navigation, chart rendering, and animations.
 */

// ========================================================
// Tab Navigation
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.section');

    // Track which sections have been rendered
    const rendered = new Set();

    function switchSection(sectionId) {
        // Hide all sections
        sections.forEach(s => s.classList.remove('active'));
        tabs.forEach(t => t.classList.remove('active'));

        // Show target section
        const target = document.getElementById('section-' + sectionId);
        if (target) {
            target.classList.add('active');
        }

        // Activate tab
        const tab = document.querySelector(`.nav-tab[data-section="${sectionId}"]`);
        if (tab) {
            tab.classList.add('active');
        }

        // Render charts for this section if not already done
        renderSectionCharts(sectionId);
    }

    function renderSectionCharts(sectionId) {
        if (rendered.has(sectionId)) {
            // Resize charts in case window changed
            resizeSectionCharts(sectionId);
            return;
        }

        rendered.add(sectionId);

        switch (sectionId) {
            case 'overview':
                updateKPIs();
                renderDropoutPie();
                renderPartTimePie();
                break;
            case 'demographics':
                renderAgePie();
                renderAgeBar();
                renderGenderPie();
                renderFemaleDropoutPie();
                renderMaleDropoutPie();
                break;
            case 'academics':
                renderStressGPA();
                renderIncomeBox();
                break;
            case 'correlations':
                renderHeatmap();
                break;
        }
    }

    function resizeSectionCharts(sectionId) {
        let chartIds = [];
        switch (sectionId) {
            case 'overview':
                chartIds = ['chart-dropout-pie', 'chart-parttime-pie'];
                break;
            case 'demographics':
                chartIds = ['chart-age-pie', 'chart-age-bar', 'chart-gender-pie', 'chart-female-dropout', 'chart-male-dropout'];
                break;
            case 'academics':
                chartIds = ['chart-stress-gpa', 'chart-income-box'];
                break;
            case 'correlations':
                chartIds = ['chart-heatmap'];
                break;
        }

        chartIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                Plotly.Plots.resize(el);
            }
        });
    }

    // Tab click handlers
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const sectionId = tab.getAttribute('data-section');
            switchSection(sectionId);
        });
    });

    // Initial render
    switchSection('overview');

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const activeSection = document.querySelector('.section.active');
            if (activeSection) {
                const id = activeSection.id.replace('section-', '');
                resizeSectionCharts(id);
            }
        }, 250);
    });

    // KPI counter animation
    function animateCounter(element, target, suffix = '', prefix = '', duration = 1500) {
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = start + (target - start) * eased;

            if (typeof target === 'number' && Number.isInteger(target)) {
                element.textContent = prefix + Math.round(current).toLocaleString() + suffix;
            } else {
                element.textContent = prefix + current.toFixed(2) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    function updateKPIs() {
        // Update header stats
        document.querySelector('#stat-total .stat-value').textContent = totalStudents.toLocaleString();
        document.querySelector('#stat-dropout .stat-value').textContent = dropoutRate + '%';
        document.querySelector('#stat-gpa .stat-value').textContent = avgGpa.toFixed(2);

        // Animate KPI cards
        animateCounter(document.getElementById('kpi-total-students'), totalStudents, '', '');
        animateCounter(document.getElementById('kpi-dropout-count'), dropoutCount, '', '');
        animateCounter(document.getElementById('kpi-avg-gpa'), avgGpa, '', '');
        animateCounter(document.getElementById('kpi-avg-study'), avgStudyHours, '', '');
        animateCounter(document.getElementById('kpi-avg-stress'), avgStress, '', '');
        animateCounter(document.getElementById('kpi-avg-income'), avgIncome, '', '$');
    }

    // Staggered card entrance animation
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });

    // Chart card entrance animation
    const chartCards = document.querySelectorAll('.chart-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    chartCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${(index % 3) * 0.1}s, transform 0.6s ease ${(index % 3) * 0.1}s`;
        observer.observe(card);
    });
});
