/* ==========================================================================
   ADITYAFLIX PORTFOLIO INTERACTIVE ACTIONS (VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Systems
    initHeaderScroll();
    initParticleSystem();
    initProjectSliders();
    initAudioSynthesizer();
    initSkillGenreBadges();
    initSQLTerminal();
    initTelemetryCharts();
    initContactUplink();
    initModalBridges();
});

/* ==========================================================================
   MODULE 1: Sticky Navigation Frosted Header
   ========================================================================== */
function initHeaderScroll() {
    const header = document.getElementById('mainHeader');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Simple scrollspy to highlight active menu section
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   MODULE 2: Dynamic Canvas Particle System
   ========================================================================== */
function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    let mouse = { x: null, y: null, radius: 120 };

    // Handle Resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse Proximity Coordinates
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            // Mixed coloring (red nodes vs cyan nodes)
            this.color = Math.random() > 0.8 ? 'rgba(229, 9, 20, 0.4)' : 'rgba(0, 242, 254, 0.3)';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce on boundary walls
            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

            // Mouse interact
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    this.x -= dx * force * 0.03;
                    this.y -= dy * force * 0.03;
                }
            }
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        const quantity = Math.floor((canvas.width * canvas.height) / 9000);
        for (let i = 0; i < Math.min(quantity, 150); i++) {
            particlesArray.push(new Particle());
        }
    }

    // Connect node branches
    function drawLines() {
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 90) {
                    let opacity = (1 - (distance / 90)) * 0.15;
                    ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        drawLines();
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
}

/* ==========================================================================
   MODULE 3: Netflix Slider Horizontal Arrow Scrollers
   ========================================================================== */
function initProjectSliders() {
    const slider = document.getElementById('projectsSlider');
    const leftArrow = document.getElementById('arrowLeft');
    const rightArrow = document.getElementById('arrowRight');
    if (!slider || !leftArrow || !rightArrow) return;

    const scrollAmount = 300;

    leftArrow.addEventListener('click', () => {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        playBeep(250, 0.05);
    });

    rightArrow.addEventListener('click', () => {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        playBeep(250, 0.05);
    });
}

/* ==========================================================================
   MODULE 4: Pure Web Audio Sci-Fi Sound Synthesizer (No MP3 loads!)
   ========================================================================== */
let audioCtx = null;
let sfxEnabled = false;

function initAudioSynthesizer() {
    const control = document.getElementById('soundControl');
    const icon = document.getElementById('soundIcon');
    if (!control || !icon) return;

    control.addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        if (sfxEnabled) {
            // Instantiate AudioContext on user interaction
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            icon.className = 'fa-solid fa-volume-high';
            control.querySelector('span').textContent = 'SFX ON';
            control.style.borderColor = 'var(--text-green)';
            control.style.boxShadow = '0 0 15px rgba(57, 255, 20, 0.4)';
            control.style.color = 'var(--text-green)';
            playBeep(600, 0.1);
            setTimeout(() => playBeep(850, 0.15), 100);
        } else {
            icon.className = 'fa-solid fa-volume-xmark';
            control.querySelector('span').textContent = 'SFX OFF';
            control.style.borderColor = 'var(--holo-cyan)';
            control.style.boxShadow = 'var(--glow-shadow-cyan)';
            control.style.color = 'var(--holo-cyan)';
        }
    });
}

// Generate retro console audio frequencies
function playBeep(freq = 440, duration = 0.1, type = 'sine') {
    if (!sfxEnabled || !audioCtx) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.type = type;
        
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.warn('Audio Context block: ', e);
    }
}

function playKeyClick() {
    // Generate typing tick sound
    playBeep(Math.random() * 200 + 400, 0.02, 'triangle');
}

/* ==========================================================================
   MODULE 5: "Genre Cluster" Badge Diagnostic Logs Console
   ========================================================================== */
function initSkillGenreBadges() {
    const badges = document.querySelectorAll('.skill-badge');
    const descBody = document.getElementById('skillDescBody');
    if (!badges || !descBody) return;

    badges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            const title = badge.querySelector('.badge-title').textContent;
            const exp = badge.querySelector('.badge-exp')?.textContent || 'Core Capability';
            const logText = badge.getAttribute('data-desc') || 'Advanced integration logic compile active.';
            
            playKeyClick();
            
            // Format dynamic output with blinking indicators
            descBody.style.opacity = '0.3';
            setTimeout(() => {
                descBody.innerHTML = `
                    <p style="color: var(--text-pure); margin-bottom: 5px;">
                        <strong>[NODE: ${title.toUpperCase()}]</strong> | LEVEL: <span style="color: var(--holo-cyan)">${exp}</span>
                    </p>
                    <p style="color: var(--text-muted); font-size: 0.78rem;">
                        >> SYSTEM LOGS: ${logText}
                    </p>
                `;
                descBody.style.opacity = '1';
            }, 100);
        });
    });
}

/* ==========================================================================
   MODULE 6: Interactive SQL Terminal 'aditya_db'
   ========================================================================== */
// Mock Database populated with real resume details
const mockDatabase = {
    skills: [
        { key: 'Programming', tools: 'Python, SQL' },
        { key: 'Visualization', tools: 'Power BI, Tableau' },
        { key: 'Database', tools: 'MySQL' },
        { key: 'Office Tools', tools: 'MS Excel' },
        { key: 'Concepts', tools: 'Data Cleaning, Manipulation, Insights' }
    ],
    certifications: [
        { code: 'CRT-01', title: 'Data Analytics Fundamentals', org: 'Academic Portal' },
        { code: 'CRT-02', title: 'SQL Basics', org: 'Academic Portal' },
        { code: 'CRT-03', title: 'Power BI Fundamentals', org: 'Academic Portal' },
        { code: 'CRT-04', title: 'Python for Beginners', org: 'Academic Portal' }
    ],
    experience: [
        { block: 'Academic Projects', timeline: 'Ongoing', outcome: 'Dashboard reporting & statistical algorithms practice.' },
        { block: 'Self-Learning', timeline: 'Continuous', outcome: 'Building pipeline workflows, cleaning outliers on tabular data.' }
    ],
    coordinates: [
        { channel: 'Email Signal', address: 'adiwankhede01@gmail.com' },
        { channel: 'Holo Phone', address: '+91-8766947529' },
        { channel: 'Geo Location', address: 'Nagpur, Maharashtra, India' },
        { channel: 'Tactical Net', address: 'linkedin.com/in/aditya-wankhede' }
    ],
    strengths: [
        { attribute: 'Analytical Thinking', competency: 'Expert' },
        { attribute: 'Problem Solving', competency: 'Advanced' },
        { attribute: 'Quick Learner', competency: 'Highly Adaptive' },
        { attribute: 'Attention to Detail', competency: 'Outstanding' }
    ]
};

function initSQLTerminal() {
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');
    const output = document.getElementById('terminalOutput');
    if (!form || !input || !output) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawCmd = input.value.trim();
        if (!rawCmd) return;

        playBeep(450, 0.08);
        processQuery(rawCmd);
        input.value = '';
    });
}

function runPredefinedQuery(table) {
    const input = document.getElementById('terminalInput');
    if (!input) return;
    input.value = `SELECT * FROM ${table};`;
    playBeep(350, 0.05);
    // Smooth submit
    document.getElementById('terminalForm').dispatchEvent(new Event('submit'));
}

function processQuery(query) {
    const output = document.getElementById('terminalOutput');
    
    // Create query entry log
    const queryRow = document.createElement('div');
    queryRow.className = 'terminal-row';
    queryRow.innerHTML = `
        <span class="prompt">aditya_db&gt;</span>
        <span class="command-typed">${escapeHTML(query)}</span>
    `;
    output.appendChild(queryRow);

    // Parse commands (standard SELECT, clear, help)
    const normalized = query.toLowerCase().replace(/;/g, '').trim();
    
    const loader = document.createElement('div');
    loader.className = 'output-block text-glow';
    loader.textContent = 'Query compiled. Accessing tactical datasets...';
    output.appendChild(loader);
    output.scrollTop = output.scrollHeight;

    setTimeout(() => {
        loader.remove();
        const resultBlock = document.createElement('div');
        resultBlock.className = 'output-block';

        if (normalized === 'clear') {
            output.innerHTML = '';
            playBeep(200, 0.1);
            return;
        } else if (normalized === 'help') {
            resultBlock.innerHTML = `
                <p style="color: var(--holo-cyan); margin-bottom: 5px;">AVAILABLE DATA TABLES:</p>
                <ul style="padding-left: 20px;">
                    <li>SELECT * FROM skills;</li>
                    <li>SELECT * FROM certifications;</li>
                    <li>SELECT * FROM experience;</li>
                    <li>SELECT * FROM strengths;</li>
                    <li>SELECT * FROM coordinates;</li>
                </ul>
                <p style="margin-top: 5px;">Commands are case-insensitive. Type 'clear' to purge display logs.</p>
            `;
            playBeep(700, 0.15);
        } else if (normalized.startsWith('select * from ')) {
            const tableTarget = normalized.substring(14).trim();
            if (mockDatabase[tableTarget]) {
                resultBlock.innerHTML = renderASCIITable(tableTarget, mockDatabase[tableTarget]);
                playBeep(850, 0.15);
            } else {
                resultBlock.innerHTML = `<span style="color: var(--netflix-red)">ERROR 104 (42S02): Table 'aditya_db.${escapeHTML(tableTarget)}' does not exist. Type 'help' for schema details.</span>`;
                playBeep(150, 0.25, 'sawtooth');
            }
        } else {
            resultBlock.innerHTML = `<span style="color: var(--netflix-red)">SYNTAX ERROR: Command unrecognized. Query must conform to standard telemetry SQL schema (e.g., SELECT * FROM skills;). Type 'help' for guidance.</span>`;
            playBeep(150, 0.25, 'sawtooth');
        }

        output.appendChild(resultBlock);
        output.scrollTop = output.scrollHeight;
    }, 450);
}

// Convert JSON arrays into neat tabular rows
function renderASCIITable(tableName, data) {
    if (!data || data.length === 0) return 'Empty set (0.00 sec)';
    
    const headers = Object.keys(data[0]);
    let html = `<table class="db-table"><thead><tr>`;
    
    // Draw header columns
    headers.forEach(h => {
        html += `<th>${h.toUpperCase()}</th>`;
    });
    html += `</tr></thead><tbody>`;
    
    // Draw values columns
    data.forEach(row => {
        html += `<tr>`;
        headers.forEach(h => {
            html += `<td>${escapeHTML(String(row[h]))}</td>`;
        });
        html += `</tr>`;
    });
    
    html += `</tbody></table>`;
    html += `<span style="font-size: 0.7rem; color: var(--text-muted);">${data.length} row(s) compiled successfully. (0.02 sec)</span>`;
    return html;
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

/* ==========================================================================
   MODULE 7: Skill Telemetry Charts (Chart.js Configs)
   ========================================================================== */
let telemetryChartInstance = null;
let currentChartMode = 'tools';

const chartDatasets = {
    tools: {
        labels: ['SQL (MySQL)', 'Python (Pandas)', 'Power BI', 'MS Excel', 'Tableau'],
        data: [90, 85, 78, 92, 70],
        label: 'Competency %',
        type: 'bar',
        systemMetric: '94.8%',
        status: 'OPTIMAL'
    },
    strengths: {
        labels: ['Analytical Thinking', 'Problem Solving', 'Quick Learner', 'Attention to Detail', 'Team Synergy', 'Communication'],
        data: [95, 90, 96, 92, 88, 85],
        label: 'Strengths Index',
        type: 'radar',
        systemMetric: '97.2%',
        status: 'SUPERIOR'
    }
};

function initTelemetryCharts() {
    const canvas = document.getElementById('telemetryChart');
    if (!canvas) return;
    
    // Configure default bar chart
    renderTelemetryChart(currentChartMode);
}

function switchChartMode(mode) {
    if (mode === currentChartMode) return;
    playBeep(300, 0.08);
    
    // Update active tab visuals
    const buttons = document.querySelectorAll('#chartModes button');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(mode)) {
            btn.classList.add('active');
        }
    });

    currentChartMode = mode;
    renderTelemetryChart(mode);
}

function renderTelemetryChart(mode) {
    const canvas = document.getElementById('telemetryChart');
    const ctx = canvas.getContext('2d');
    const config = chartDatasets[mode];
    
    // Update numerical telemetry boxes
    document.getElementById('telemetrySystemMetric').textContent = config.systemMetric;
    const statusBox = document.getElementById('telemetryStatusVal');
    statusBox.textContent = config.status;
    if (config.status === 'SUPERIOR') {
        statusBox.className = 'readout-val text-cyan';
    } else {
        statusBox.className = 'readout-val text-green';
    }

    if (telemetryChartInstance) {
        telemetryChartInstance.destroy();
    }

    // Custom CSS-gradient fills for bars and lines
    let gradientFill;
    if (config.type === 'bar') {
        gradientFill = ctx.createLinearGradient(0, 0, 0, 250);
        gradientFill.addColorStop(0, 'rgba(0, 242, 254, 0.8)'); // Holo Cyan top
        gradientFill.addColorStop(1, 'rgba(127, 0, 255, 0.2)'); // Cyber Purple base
    } else {
        gradientFill = 'rgba(229, 9, 20, 0.25)'; // Transparent Red radar
    }

    const chartConfig = {
        type: config.type,
        data: {
            labels: config.labels,
            datasets: [{
                label: config.label,
                data: config.data,
                backgroundColor: gradientFill,
                borderColor: config.type === 'bar' ? '#00f2fe' : '#e50914',
                borderWidth: 2,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#e50914',
                pointHoverRadius: 6,
                pointRadius: config.type === 'radar' ? 4 : 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: config.type === 'bar' ? {
                y: {
                    min: 0,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a3a3a3', font: { family: 'JetBrains Mono', size: 9 } }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#ffffff', font: { family: 'Outfit', size: 11, weight: 'bold' } }
                }
            } : {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.07)' },
                    grid: { color: 'rgba(255, 255, 255, 0.07)' },
                    pointLabels: { color: '#ffffff', font: { family: 'Outfit', size: 10, weight: 'bold' } },
                    ticks: { display: false },
                    min: 0,
                    max: 100
                }
            }
        }
    };

    telemetryChartInstance = new Chart(ctx, chartConfig);
}

/* ==========================================================================
   MODULE 8: Transmission Contact form encryption simulation
   ========================================================================== */
function initContactUplink() {
    // Submitting logic executed directly via handleContactSubmit(e)
}

function handleContactSubmit(event) {
    event.preventDefault();
    playBeep(500, 0.1);
    setTimeout(() => playBeep(700, 0.15), 100);

    const name = document.getElementById('senderName').value;
    const email = document.getElementById('senderEmail').value;
    const subject = document.getElementById('transmissionSubject').value;
    const message = document.getElementById('senderMessage').value;

    const form = document.getElementById('contactForm');
    const logConsole = document.getElementById('transmissionTerminalLog');
    const logLines = document.getElementById('terminalLogLines');

    // Hide inputs, reveal glowing matrix terminal logs
    form.style.display = 'none';
    logConsole.style.display = 'block';
    logLines.innerHTML = '';

    const steps = [
        'INITIATING SECURE ENCRYPTION TUNNEL...',
        'UPLINK PROTOCOL: ESTABLISHED ON SECURE CHANNELS...',
        `ENCRYPTING SUBJECT HEADER: "${subject.toUpperCase()}"`,
        `COMPILING IDENTIFIER: ${name.toUpperCase()} <${email.toLowerCase()}>`,
        'STRUCTURING TRANS-LAYER SIGNALS...',
        `PACKAGING DATA STREAM: "${message.substring(0, 20)}..."`,
        'TRANSMITTING OVER SECURE SAT-LINK...',
        'CONFIRMATION RECEIVED FROM HOST SENSORS.',
        'TRANSMISSION SUCCESSFUL! UPLINK STANDBY DIRECTED.'
    ];

    let currentStep = 0;

    function printStep() {
        if (currentStep < steps.length) {
            playBeep(400 + (currentStep * 40), 0.04, 'square');
            const p = document.createElement('p');
            p.innerHTML = `<span style="color: var(--text-green)">[ok]</span> ${steps[currentStep]}`;
            logLines.appendChild(p);
            logConsole.scrollTop = logConsole.scrollHeight;
            currentStep++;
            setTimeout(printStep, 350 + Math.random() * 200);
        } else {
            // End signal beeps
            setTimeout(() => {
                playBeep(880, 0.12);
                setTimeout(() => playBeep(1320, 0.25), 100);
            }, 300);
        }
    }

    printStep();
}

/* ==========================================================================
   MODULE 9: Holographic Detailed Modals (Personal & Projects logs)
   ========================================================================== */
const projectData = {
    'sales-dashboard': {
        title: 'THE INSIGHT ENGINE',
        tags: 'Power BI • MS Excel • Data Analytics Pipeline',
        desc: 'A premium corporate sales analysis tracking framework designed to cleanse massive raw business transactions sheets, structure custom performance analytics indexes, and display key revenue indicators in interactive real-time visual dashboards.',
        achievements: [
            'Analyzed highly diversified retail transactions datasets to identify seasonal demand peaks and consumer segments.',
            'Built complete multi-tab Power BI visual boards detailing custom key pipelines: Revenue, Unit Volume, and Profit Margins.',
            'Engineered custom calculated columns, variables, and mathematical models in MS Excel for robust pre-cleansing before dashboard injection.',
            'Developed targeted geographic insight filters, enabling localized sales teams to benchmark historical performance.'
        ],
        match: '98% Match',
        tools: 'Power BI, Excel Data Modeling',
        source: 'Corporate Retail Datasets',
        impl: '100%',
        opt: '85%',
        deploy: '90%'
    },
    'student-db': {
        title: 'THE QUERY MATRIX',
        tags: 'MySQL • Relational Schema Architecture',
        desc: 'An advanced database optimization project designed to structure, map, and query comprehensive student academic and institutional performance metrics. Focuses on entity relationship integrity and structural query acceleration.',
        achievements: [
            'Created robust entity relationship diagrams (ERD) defining students, courses, enrollments, and grading scales in third normal form.',
            'Wrote optimized SQL queries utilizing complex multi-table JOIN blocks, aggregates, grouping, and core mathematical sub-queries.',
            'Engineered database triggers and custom views, automating grade reports compilation and performance warnings.',
            'Successfully stress-tested table schemas with massive mock entries to ensure indexes respond with zero latency.'
        ],
        match: '96% Match',
        tools: 'MySQL DB Engine',
        source: 'Educational Institution Schema',
        impl: '100%',
        opt: '92%',
        deploy: '80%'
    },
    'python-analytics': {
        title: 'CODE CONVERGENCE',
        tags: 'Python • Pandas • Numpy • Exploratory Analysis',
        desc: 'A structured, code-driven exploratory analysis repository utilizing Python scripting ecosystems to clean tabular sheets, handle null data cells, isolate outliers, and visualize complex numerical metrics.',
        achievements: [
            'Utilized Pandas and Numpy components to execute statistical analyses on raw, unstructured data sources.',
            'Engineered robust processing pipelines in Python to automate null entries imputation and filter statistical anomalies.',
            'Programmed custom graphical plots to identify hidden variables correlations and present trend findings.',
            'Optimized data cleaning scripts, decreasing processing delays by 40% on standard CSV database uploads.'
        ],
        match: '97% Match',
        tools: 'Python 3, Anaconda Suite',
        source: 'Kaggle & Open Data Tables',
        impl: '95%',
        opt: '88%',
        deploy: '75%'
    },
    'self-learning': {
        title: 'DATA ODYSSEY',
        tags: 'Tableau • Advanced Analytics • Regression Modeling',
        desc: 'An active personal research sandbox dedicated to exploring cutting-edge data science methodologies, predictive analytics, advanced dashboard triggers, and statistical communication tactics.',
        achievements: [
            'Constructed complex story boards in Tableau illustrating multi-dimensional datasets with clarity and high premium layouts.',
            'Explored standard regression concepts and basic data mining scripts in Python for statistical prediction metrics.',
            'Regularly downloading open-source datasets to sharpen problem-solving, feature engineering, and quick adaptation.',
            'Actively analyzing real-world systems to bridge analytical theories with impactful tactical decisions.'
        ],
        match: '99% Match',
        tools: 'Tableau, Jupyter, Scikit-Learn',
        source: 'Active Learning Repository',
        impl: '80%',
        opt: '75%',
        deploy: '60%'
    }
};

function initModalBridges() {
    const modalBackdrop = document.getElementById('projectModal');
    const infoModalBackdrop = document.getElementById('moreInfoModal');
    const btnMoreInfo = document.getElementById('btnMoreInfo');

    // Click outside to close project modal
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            closeProjectModal();
        }
    });

    // Click outside to close more info modal
    infoModalBackdrop.addEventListener('click', (e) => {
        if (e.target === infoModalBackdrop) {
            closeMoreInfoModal();
        }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeMoreInfoModal();
        }
    });

    // Wire up "More Info" trigger
    if (btnMoreInfo) {
        btnMoreInfo.addEventListener('click', () => {
            playBeep(650, 0.1);
            setTimeout(() => playBeep(850, 0.12), 80);
            infoModalBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
}

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const data = projectData[projectId];
    if (!modal || !data) return;

    playBeep(600, 0.1);
    
    // Set banner theme class
    const banner = document.getElementById('modalBanner');
    banner.className = `modal-banner ${projectId}`;

    // Pop values
    document.getElementById('modalProjectTitle').textContent = data.title;
    document.getElementById('modalProjectTags').textContent = data.tags;
    document.getElementById('modalProjectDesc').innerHTML = data.desc;
    document.getElementById('modalProjectMatch').textContent = data.match;
    document.getElementById('modalProjectTools').textContent = data.tools;
    document.getElementById('modalProjectSource').textContent = data.source;

    // Pop achievements list
    const achievementsContainer = document.getElementById('modalProjectAchievements');
    achievementsContainer.innerHTML = '';
    data.achievements.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        achievementsContainer.appendChild(li);
    });

    // Pop telemetry progress fills
    document.getElementById('modalBarImpl').style.width = data.impl;
    document.getElementById('modalBarOpt').style.width = data.opt;
    document.getElementById('modalBarDeploy').style.width = data.deploy;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    playBeep(300, 0.08);
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function closeMoreInfoModal() {
    const modal = document.getElementById('moreInfoModal');
    if (!modal) return;
    playBeep(300, 0.08);
    modal.classList.remove('active');
    document.body.style.overflow = '';
}
