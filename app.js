/* ==========================================================================
   NEXUS // DYNAMIC SALES DASHBOARD ENGINE
   ========================================================================== */

// --- INITIAL STATE ---
let transactions = [
    { id: "TX-9042", date: "2026-06-05T12:30:00Z", client: "Acme Corp Enterprise", category: "Enterprise", region: "North America", amount: 12500.00, status: "Completed" },
    { id: "TX-9041", date: "2026-06-05T10:15:00Z", client: "Sophia Loren Consulting", category: "Consulting", region: "Europe", amount: 3500.00, status: "Completed" },
    { id: "TX-9040", date: "2026-06-05T09:04:00Z", client: "Zenith Software Group", category: "SaaS", region: "Asia-Pacific", amount: 1850.00, status: "Processing" },
    { id: "TX-9039", date: "2026-06-04T18:45:00Z", client: "Starlight Hardware Ltd", category: "Hardware", region: "Latin America", amount: 6200.00, status: "Completed" },
    { id: "TX-9038", date: "2026-06-04T15:20:00Z", client: "Alpha Cloud Tech", category: "SaaS", region: "North America", amount: 450.00, status: "Completed" },
    { id: "TX-9037", date: "2026-06-04T11:10:00Z", client: "GigaTech Partners", category: "Enterprise", region: "Europe", amount: 22000.00, status: "Completed" },
    { id: "TX-9036", date: "2026-06-03T16:55:00Z", client: "Helix Biotech Systems", category: "Hardware", region: "Asia-Pacific", amount: 9800.00, status: "Refunded" },
    { id: "TX-9035", date: "2026-06-03T14:30:00Z", client: "Omega Solutions", category: "Consulting", region: "North America", amount: 1200.00, status: "Completed" },
    { id: "TX-9034", date: "2026-06-03T08:15:00Z", client: "Epsilon Analytics", category: "SaaS", region: "Europe", amount: 290.00, status: "Completed" },
    { id: "TX-9033", date: "2026-06-02T19:00:00Z", client: "Vortex Gaming Studio", category: "SaaS", region: "Latin America", amount: 950.00, status: "Completed" },
    { id: "TX-9032", date: "2026-06-02T13:40:00Z", client: "Summit Peak Retail", category: "Hardware", region: "North America", amount: 4300.00, status: "Processing" },
    { id: "TX-9031", date: "2026-06-02T10:05:00Z", client: "Global AgriTech", category: "Enterprise", region: "Asia-Pacific", amount: 15400.00, status: "Completed" },
    { id: "TX-9030", date: "2026-06-01T16:22:00Z", client: "Hyperion Finance", category: "Consulting", region: "Europe", amount: 7500.00, status: "Completed" },
    { id: "TX-9029", date: "2026-06-01T11:45:00Z", client: "Nova Media Solutions", category: "SaaS", region: "Latin America", amount: 840.00, status: "Completed" },
    { id: "TX-9028", date: "2026-05-31T15:10:00Z", client: "Quantum CyberSec", category: "Enterprise", region: "North America", amount: 18900.00, status: "Completed" },
    { id: "TX-9027", date: "2026-05-31T09:30:00Z", client: "Pinnacle Logistical", category: "Hardware", region: "Europe", amount: 11200.00, status: "Completed" },
    { id: "TX-9026", date: "2026-05-30T17:40:00Z", client: "Polaris Robotics", category: "Hardware", region: "Asia-Pacific", amount: 13800.00, status: "Completed" },
    { id: "TX-9025", date: "2026-05-30T14:15:00Z", client: "Aurora Green Energy", category: "Consulting", region: "Latin America", amount: 5000.00, status: "Completed" },
    { id: "TX-9024", date: "2026-05-29T11:00:00Z", client: "Cyberdyne Systems", category: "Enterprise", region: "North America", amount: 32000.00, status: "Completed" },
    { id: "TX-9023", date: "2026-05-29T08:50:00Z", client: "Vector Corp", category: "SaaS", region: "Europe", amount: 650.00, status: "Refunded" },
    { id: "TX-9022", date: "2026-05-28T16:00:00Z", client: "Matrix Learning Inc", category: "Consulting", region: "Asia-Pacific", amount: 2800.00, status: "Completed" },
    { id: "TX-9021", date: "2026-05-28T13:10:00Z", client: "Deltatech Ltd", category: "SaaS", region: "North America", amount: 150.00, status: "Completed" }
];

// Target Sales Goal
const SALES_GOAL_TARGET = 40;

// Filter and pagination state
let filteredTransactions = [...transactions];
let currentPage = 1;
const pageSize = 5;
let activePeriod = 30; // default 30 days chart
let simulatorInterval = null;

// Chart references
let revenueTrendChart = null;
let regionShareChart = null;

// Mock company names for Simulator
const SIMULATED_CLIENTS = [
    "Astra Aerospace", "ByteDance Ventures", "Cognitive AI Systems", 
    "Dynasty Logistics", "Enigma Cryptography", "Fulcrum Biotech",
    "Generative Labs", "Horizon Heavy Industries", "Illumina Energy",
    "Javelin Capital", "Kraken Network", "Lithium Battery Corp"
];
const CATEGORIES = ["SaaS", "Hardware", "Consulting", "Enterprise"];
const REGIONS = ["North America", "Europe", "Asia-Pacific", "Latin America"];

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialise Lucide Icons
    lucide.createIcons();

    // 2. Set Date
    const dateElement = document.getElementById("current-date");
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('en-GB', options);

    // 3. Start Canvas Particle Effect
    initParticleCanvas();

    // 4. Initialize Charts
    initCharts();

    // 5. Update UI
    updateDashboard();

    // 6. Setup Event Listeners
    setupEventListeners();
});

// ==========================================================================
// BACKGROUND CANVAS PARTICLE ANIMATION
// ==========================================================================
function initParticleCanvas() {
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 60;
    const maxConnectionDistance = 120;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 191, 255, 0.2)";
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connecting lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxConnectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    const alpha = (1 - (dist / maxConnectionDistance)) * 0.08;
                    ctx.strokeStyle = `rgba(0, 191, 255, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }
    animate();
}

// ==========================================================================
// CORE METRICS & ANIMATED DISPLAY UPDATER
// ==========================================================================
function updateDashboard() {
    // 1. Calculations
    const completedTransactions = transactions.filter(t => t.status === "Completed");
    
    // Revenue
    const totalRevenue = completedTransactions.reduce((acc, curr) => acc + curr.amount, 0);
    
    // AOV
    const aov = completedTransactions.length > 0 ? (totalRevenue / completedTransactions.length) : 0;
    
    // Target Goal (Total sales count)
    const totalSalesCount = completedTransactions.length;
    const progressPercent = Math.min(Math.round((totalSalesCount / SALES_GOAL_TARGET) * 100), 100);

    // 2. Animate KPI Text Counters
    animateValue("kpi-revenue", parseFloat(document.getElementById("kpi-revenue").textContent.replace(/,/g, '')), totalRevenue, true, false);
    animateValue("kpi-aov", parseFloat(document.getElementById("kpi-aov").textContent.replace(/,/g, '')), aov, true, true);
    
    // Sales Goal Text and SVG Ring
    document.getElementById("current-goal-sales").textContent = totalSalesCount;
    document.getElementById("target-goal-sales").textContent = SALES_GOAL_TARGET;
    document.getElementById("goal-percentage").textContent = `${progressPercent}%`;
    updateGoalCircle(progressPercent);

    // 3. Refresh Data Table view
    filterAndPaginateTable();

    // 4. Update Charts
    renderRevenueChart();
    renderRegionChart();
}

// Roll Animation for numbers
function animateValue(id, start, end, formatCurrency = false, decimal = false) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    if (start === end) {
        obj.textContent = formatNumberText(end, formatCurrency, decimal);
        return;
    }

    const duration = 1200;
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = start + progress * (end - start);
        obj.textContent = formatNumberText(current, formatCurrency, decimal);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.textContent = formatNumberText(end, formatCurrency, decimal);
        }
    };
    window.requestAnimationFrame(step);
}

function formatNumberText(val, isCurrency, isDecimal) {
    if (isNaN(val)) return "0";
    if (isCurrency) {
        return val.toLocaleString('en-US', {
            minimumFractionDigits: isDecimal ? 2 : 0,
            maximumFractionDigits: isDecimal ? 2 : 0
        });
    }
    return val.toLocaleString('en-US', {
        minimumFractionDigits: isDecimal ? 2 : 0,
        maximumFractionDigits: isDecimal ? 2 : 0
    });
}

// Goal Target progress circle offset
function updateGoalCircle(percent) {
    const circle = document.getElementById("goal-progress-circle");
    if (!circle) return;
    
    // Circumference = 2 * PI * r = 2 * 3.14159 * 40 = 251.2
    const circumference = 251.2;
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

// ==========================================================================
// CHART CONFIGURATIONS (CHART.JS)
// ==========================================================================
function initCharts() {
    // Line Chart: Revenue Trend
    const trendCtx = document.getElementById("revenue-trend-chart").getContext("2d");
    revenueTrendChart = new Chart(trendCtx, {
        type: 'line',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.04)', drawBorder: false },
                    ticks: { color: '#8e9bb3', font: { family: 'Share Tech Mono', size: 11 } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.04)', drawBorder: false },
                    ticks: { 
                        color: '#8e9bb3', 
                        font: { family: 'Share Tech Mono', size: 11 },
                        callback: function(value) { return '$' + value.toLocaleString(); }
                    }
                }
            },
            interaction: { intersect: false, mode: 'index' }
        }
    });

    // Doughnut Chart: Region Distribution
    const regionCtx = document.getElementById("region-share-chart").getContext("2d");
    regionShareChart = new Chart(regionCtx, {
        type: 'doughnut',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#8e9bb3', font: { family: 'Inter', size: 11 }, boxWidth: 12, padding: 15 }
                }
            },
            cutout: '70%'
        }
    });
}

function renderRevenueChart() {
    // Generate dates based on active period
    const labels = [];
    const datasetData = [];
    
    // Filter transactions to relevant period and completed status
    const now = new Date();
    const completed = transactions.filter(t => t.status === "Completed");

    // Group sales by date
    const dailyValues = {};
    for (let i = activePeriod - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        const dateString = d.toISOString().split('T')[0];
        
        // Label format (e.g. "05 Jun")
        const labelText = d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
        labels.push(labelText);
        
        dailyValues[dateString] = 0;
    }

    completed.forEach(t => {
        const dateString = t.date.split('T')[0];
        if (dailyValues[dateString] !== undefined) {
            dailyValues[dateString] += t.amount;
        }
    });

    // Create a running total or single daily bars
    Object.keys(dailyValues).forEach(date => {
        datasetData.push(dailyValues[date]);
    });

    // Add neon gradients
    const ctx = document.getElementById("revenue-trend-chart").getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(0, 191, 255, 0.35)');
    gradient.addColorStop(1, 'rgba(160, 32, 240, 0.00)');

    revenueTrendChart.data.labels = labels;
    revenueTrendChart.data.datasets = [{
        label: 'Daily Revenue',
        data: datasetData,
        borderColor: '#00bfff',
        borderWidth: 3,
        pointBackgroundColor: '#00f3f3',
        pointHoverRadius: 6,
        fill: true,
        backgroundColor: gradient,
        tension: 0.35
    }];

    revenueTrendChart.update('none'); // Update without full transition animation lag
}

function renderRegionChart() {
    const regionTotals = {};
    REGIONS.forEach(r => regionTotals[r] = 0);

    transactions.filter(t => t.status === "Completed").forEach(t => {
        if (regionTotals[t.region] !== undefined) {
            regionTotals[t.region] += t.amount;
        }
    });

    const labels = Object.keys(regionTotals);
    const data = Object.values(regionTotals);

    regionShareChart.data.labels = labels;
    regionShareChart.data.datasets = [{
        data: data,
        backgroundColor: [
            '#00bfff', // NA
            '#05f096', // EU
            '#a020f0', // APAC
            '#ff2d55'  // LATAM
        ],
        borderWidth: 1,
        borderColor: 'rgba(9, 12, 21, 0.9)'
    }];

    regionShareChart.update('none');
}

// ==========================================================================
// TRANSACTIONS TABLE FILTER & PAGINATION SYSTEM
// ==========================================================================
function filterAndPaginateTable() {
    const searchVal = document.getElementById("table-search").value.toLowerCase();
    const catVal = document.getElementById("category-filter").value;

    // Filter
    filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.client.toLowerCase().includes(searchVal) || 
                              t.region.toLowerCase().includes(searchVal) ||
                              t.id.toLowerCase().includes(searchVal);
        const matchesCategory = (catVal === "ALL" || t.category === catVal);
        return matchesSearch && matchesCategory;
    });

    // Pagination bounds
    const totalRows = filteredTransactions.length;
    const totalPages = Math.max(Math.ceil(totalRows / pageSize), 1);
    
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = (currentPage - 1) * pageSize;
    const endIdx = startIdx + pageSize;
    const pageRows = filteredTransactions.slice(startIdx, endIdx);

    // Build DOM
    const tbody = document.getElementById("transactions-tbody");
    tbody.innerHTML = "";

    if (pageRows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="color: var(--text-muted); padding: 30px;">No matching transactions found</td></tr>`;
    } else {
        pageRows.forEach(t => {
            const row = document.createElement("tr");
            const dateObj = new Date(t.date);
            const formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
            const formattedDate = dateObj.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });

            row.innerHTML = `
                <td style="font-family: var(--font-mono); color: var(--neon-blue);">${t.id}</td>
                <td style="font-family: var(--font-mono); color: var(--text-secondary);">${formattedDate} <span style="color: var(--text-muted); margin-left: 4px;">${formattedTime}</span></td>
                <td style="font-weight: 500;">${t.client}</td>
                <td><span class="category-tag">${t.category}</span></td>
                <td style="color: var(--text-secondary);"><i data-lucide="map-pin" style="width: 12px; height: 12px; display: inline; vertical-align: middle; margin-right: 4px; color: var(--text-muted);"></i>${t.region}</td>
                <td class="text-right" style="font-family: var(--font-mono); font-weight: bold;">$${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td class="text-center"><span class="status-badge ${t.status.toLowerCase()}">${t.status}</span></td>
            `;
            tbody.appendChild(row);
        });
        lucide.createIcons(); // Refresh inline table icons
    }

    // Footers and buttons
    document.getElementById("table-showing-text").textContent = `Showing ${pageRows.length} of ${totalRows} transactions`;
    document.getElementById("page-num").textContent = `${currentPage} / ${totalPages}`;

    document.getElementById("prev-page").disabled = currentPage === 1;
    document.getElementById("next-page").disabled = currentPage === totalPages;
}

// ==========================================================================
// TOAST NOTIFICATIONS & AI LOG MODULE
// ==========================================================================
function pushToast(title, message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const icon = type === "success" ? "check-circle" : "info";
    
    toast.innerHTML = `
        <i data-lucide="${icon}"></i>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();

    // Fade out after 4 seconds
    setTimeout(() => {
        toast.classList.add("fade-out");
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 4000);
}

function addConsoleLog(message, type = "ai") {
    const logs = document.getElementById("console-logs");
    const log = document.createElement("div");
    log.className = "console-log";
    
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    
    log.innerHTML = `
        <span class="log-time">[${time}]</span>
        <span class="log-text ${type}">${message}</span>
    `;
    
    logs.appendChild(log);
    
    // Auto scroll to bottom
    logs.scrollTop = logs.scrollHeight;
    
    // Keep max 20 logs in history
    while (logs.children.length > 20) {
        logs.removeChild(logs.firstChild);
    }
}

// ==========================================================================
// REAL-TIME SIMULATOR CONTROLS
// ==========================================================================
function toggleSimulator() {
    const btn = document.getElementById("toggle-simulator-btn");
    const dot = document.getElementById("chart-live-indicator");
    
    if (simulatorInterval) {
        // Stop
        clearInterval(simulatorInterval);
        simulatorInterval = null;
        btn.innerHTML = `<i data-lucide="play"></i><span>Start Stream</span>`;
        btn.className = "btn btn-neon-cyan";
        dot.style.display = "none";
        addConsoleLog("Simulation Stream Paused.", "warn");
    } else {
        // Start
        btn.innerHTML = `<i data-lucide="pause"></i><span>Pause Stream</span>`;
        btn.className = "btn btn-neon-cyan active";
        dot.style.display = "inline-flex";
        addConsoleLog("Simulation Stream Initiated. Receiving remote telemetry...", "info");
        
        simulatorInterval = setInterval(() => {
            // Pick random inputs
            const client = SIMULATED_CLIENTS[Math.floor(Math.random() * SIMULATED_CLIENTS.length)] + " " + (Math.random() > 0.5 ? "Ltd" : "Global");
            const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
            const region = REGIONS[Math.floor(Math.random() * REGIONS.length)];
            const amount = Math.floor(Math.random() * 8000) + 1200; // $1,200 to $9,200
            
            const randStatus = Math.random();
            const status = randStatus > 0.85 ? "Processing" : (randStatus > 0.05 ? "Completed" : "Refunded");

            const txId = "TX-" + Math.floor(Math.random() * 8999 + 1000);
            const newTx = {
                id: txId,
                date: new Date().toISOString(),
                client,
                category,
                region,
                amount,
                status
            };

            transactions.unshift(newTx);
            
            // Notification toast
            if (status === "Completed") {
                pushToast("Real-time Sale Alert", `${client} purchased for $${amount.toLocaleString()}`, "success");
                
                // AI Engine output custom triggers
                const insightTemplates = [
                    `Insight: Region [${region}] is exhibiting significant velocity expansion.`,
                    `Telemetry: High value transaction of $${amount.toLocaleString()} received from ${client}.`,
                    `Forecast: ${category} segment projected to outpace quarter estimates by 4%.`,
                    `Audit: Growth indices for ${region} are nominal. Target threshold surpassed.`
                ];
                const aiInsight = insightTemplates[Math.floor(Math.random() * insightTemplates.length)];
                addConsoleLog(aiInsight, "ai");
            } else if (status === "Refunded") {
                pushToast("Transaction Reversal", `Refund issued to ${client} ($${amount.toLocaleString()})`, "info");
                addConsoleLog(`Anomaly: Refund detected for invoice ${txId} (${client}). Risk engine reviewing.`, "warn");
            }

            updateDashboard();
        }, 4000);
    }
    lucide.createIcons();
}

// ==========================================================================
// VIEW EVENT HANDLERS
// ==========================================================================
function setupEventListeners() {
    // Modal drawer triggers
    const overlay = document.getElementById("add-sale-overlay");
    const drawer = document.getElementById("add-sale-drawer");
    const openBtn = document.getElementById("open-modal-btn");
    const closeBtn = document.getElementById("close-modal-btn");

    const openDrawer = () => {
        overlay.classList.add("active");
        drawer.classList.add("active");
    };

    const closeDrawer = () => {
        overlay.classList.remove("active");
        drawer.classList.remove("active");
        document.getElementById("add-sale-form").reset();
    };

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);

    // Form Submission
    const form = document.getElementById("add-sale-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const client = document.getElementById("sale-client").value;
        const category = document.getElementById("sale-category").value;
        const region = document.getElementById("sale-region").value;
        const amount = parseFloat(document.getElementById("sale-amount").value);
        const status = document.getElementById("sale-status").value;

        const txId = "TX-" + Math.floor(Math.random() * 8999 + 1000);
        const newTx = {
            id: txId,
            date: new Date().toISOString(),
            client,
            category,
            region,
            amount,
            status
        };

        transactions.unshift(newTx);
        pushToast("Manual Inject Success", `Recorded transaction ${txId} for ${client}`, "success");
        addConsoleLog(`User injected invoice ${txId} (${client}) into the local node database.`, "success");
        
        updateDashboard();
        closeDrawer();
    });

    // Simulator button
    document.getElementById("toggle-simulator-btn").addEventListener("click", toggleSimulator);

    // Chart period toggles
    document.querySelectorAll(".chart-tab").forEach(tab => {
        tab.addEventListener("click", (e) => {
            document.querySelectorAll(".chart-tab").forEach(t => t.classList.remove("active"));
            e.currentTarget.classList.add("active");
            activePeriod = parseInt(e.currentTarget.dataset.period);
            renderRevenueChart();
        });
    });

    // Pagination events
    document.getElementById("prev-page").addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            filterAndPaginateTable();
        }
    });

    document.getElementById("next-page").addEventListener("click", () => {
        const totalRows = filteredTransactions.length;
        const totalPages = Math.ceil(totalRows / pageSize);
        if (currentPage < totalPages) {
            currentPage++;
            filterAndPaginateTable();
        }
    });

    // Table search filter events
    document.getElementById("table-search").addEventListener("input", () => {
        currentPage = 1;
        filterAndPaginateTable();
    });

    document.getElementById("category-filter").addEventListener("change", () => {
        currentPage = 1;
        filterAndPaginateTable();
    });

    // Reset filters
    document.getElementById("reset-filters").addEventListener("click", () => {
        document.getElementById("table-search").value = "";
        document.getElementById("category-filter").value = "ALL";
        currentPage = 1;
        filterAndPaginateTable();
        pushToast("Filters Reset", "Table filters set back to default values", "info");
    });
}
