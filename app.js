// Global State
let appData = {
    series: [],
<<<<<<< Updated upstream
    sermons: {}
=======
    sermons: {},
    settings: {
        bubbleScale: 1.0 // Default 1x scale
    }
>>>>>>> Stashed changes
};

let currentView = 'home'; // 'home', 'series', 'sermon'
let activeSeriesId = null;
let activeSermonId = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadData();
<<<<<<< Updated upstream
=======

    // Ensure settings exists for older data models
    if (!appData.settings) {
        appData.settings = { bubbleScale: 1.0 };
    }

    // Apply initial scale globally
    applyBubbleScale(appData.settings.bubbleScale);

>>>>>>> Stashed changes
    if (appData.series.length === 0) {
        // Add a default series if empty
        const defaultSeriesId = generateId();
        appData.series.push({
            id: defaultSeriesId,
            name: 'My Sermons',
            sermons: []
        });
        saveData();
    }
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    // Setup initial view
    renderView();
    setupModals();
});

// --- State Management (localStorage) ---
function saveData() {
    localStorage.setItem('sermonOutlineApp', JSON.stringify(appData));
}

function loadData() {
    const saved = localStorage.getItem('sermonOutlineApp');
    if (saved) {
        try {
            appData = JSON.parse(saved);
        } catch (e) {
            console.error("Error loading data from localStorage", e);
        }
    }
}

function generateId() {
    return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

// Data Manipulations
function createSeries(name) {
    const id = generateId();
    appData.series.push({ id, name, sermons: [] });
    saveData();
    return id;
}

function createSermon(seriesId, title) {
    const id = generateId();
    const newSermon = {
        id,
        seriesId,
        title,
        scripture: '',
        points: [
            createEmptyPoint(),
            createEmptyPoint(),
            createEmptyPoint()
        ]
    };
<<<<<<< Updated upstream

    appData.sermons[id] = newSermon;

=======

    appData.sermons[id] = newSermon;

>>>>>>> Stashed changes
    const series = appData.series.find(s => s.id === seriesId);
    if (series) {
        series.sermons.push(id);
    }
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    saveData();
    return id;
}

function createEmptyPoint() {
    return {
        id: generateId(),
        title: '',
        subpoints: {
            A: '', // Explanation
            B: '', // Validation
            C: '', // Illustration
            D: ''  // Application
        }
    };
}

function deleteSermon(id) {
    const sermon = appData.sermons[id];
    if (sermon) {
        const series = appData.series.find(s => s.id === sermon.seriesId);
        if (series) {
            series.sermons = series.sermons.filter(sId => sId !== id);
        }
        delete appData.sermons[id];
        saveData();
    }
}

// --- View Navigation & Rendering ---
const appContainer = document.getElementById('app-container');

function navigateTo(view, params = {}) {
    currentView = view;
    if (params.seriesId) activeSeriesId = params.seriesId;
    if (params.sermonId) activeSermonId = params.sermonId;
    renderView();
}

function renderView() {
    const container = document.getElementById('app-container');
    container.innerHTML = ''; // Clear current
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    if (currentView === 'home') {
        container.innerHTML = renderHomeView();
    } else if (currentView === 'series') {
        container.innerHTML = renderSeriesView();
    } else if (currentView === 'sermon') {
        container.innerHTML = renderSermonView();
        attachSermonListeners(); // Needs special handling for the editor
    }
}

// --- Template Generators ---

function renderHomeView() {
    let html = `
        <div class="nav-bar">
            <h1>Series</h1>
            <button class="action-btn" onclick="promptCreateSeries()">Add</button>
        </div>
        <div class="list-container">
    `;
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    if (appData.series.length === 0) {
        html += `<div class="empty-state">No series found. Create one to get started.</div>`;
    } else {
        appData.series.forEach(series => {
            const count = series.sermons ? series.sermons.length : 0;
            html += `
                <div class="list-item" onclick="navigateTo('series', {seriesId: '${series.id}'})">
                    <div>
                        <div class="list-item-title">${escapeHTML(series.name)}</div>
                        <div class="list-item-subtitle">${count} Sermon${count !== 1 ? 's' : ''}</div>
                    </div>
                    <div class="list-item-chevron"></div>
                </div>
            `;
        });
    }
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    html += `</div>`;
    return html;
}

function renderSeriesView() {
    const series = appData.series.find(s => s.id === activeSeriesId);
    if (!series) {
        navigateTo('home');
        return '';
    }

    let html = `
        <div class="nav-bar">
            <button class="back-btn" onclick="navigateTo('home')">Series</button>
            <button class="action-btn" onclick="promptCreateSermon()">Add</button>
        </div>
        <h1>${escapeHTML(series.name)}</h1>
        <div class="list-container">
    `;
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    if (!series.sermons || series.sermons.length === 0) {
        html += `<div class="empty-state">No sermons in this series yet. Tap 'Add' to create one.</div>`;
    } else {
        // Need to lookup sermons from global appData.sermons
        series.sermons.forEach(sermonId => {
            const sermon = appData.sermons[sermonId];
            if (sermon) {
                html += `
                    <div class="list-item" onclick="navigateTo('sermon', {sermonId: '${sermon.id}'})">
                        <div>
                            <div class="list-item-title">${escapeHTML(sermon.title || 'Untitled Sermon')}</div>
                            <div class="list-item-subtitle">${escapeHTML(sermon.scripture || 'No scripture added')}</div>
                        </div>
                        <div class="list-item-chevron"></div>
                    </div>
                `;
            }
        });
    }
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    html += `</div>`;
    return html;
}

function renderSermonView() {
    const sermon = appData.sermons[activeSermonId];
    if (!sermon) {
        navigateTo('series');
        return '';
    }

    let html = `
        <div class="nav-bar">
            <button class="back-btn" onclick="navigateTo('series')">Back</button>
<<<<<<< Updated upstream
            <div>
                <button class="action-btn" onclick="exportToPDF()" style="margin-right: 16px;">Export PDF</button>
                <button class="action-btn" onclick="deleteCurrentSermon()" style="color: var(--danger-color);">Delete</button>
            </div>
        </div>

=======
            <div style="display: flex; align-items: center; gap: 16px;">
                <div style="display: flex; align-items: center; gap: 8px; color: var(--text-secondary); font-size: 14px;">
                    <span style="font-size: 12px;">A</span>
                    <input type="range" id="scale-slider" min="0.8" max="1.5" step="0.05" value="${appData.settings.bubbleScale}" oninput="handleScaleChange(this.value)">
                    <span style="font-size: 16px; font-weight: bold;">A</span>
                </div>
                <button class="action-btn" onclick="exportToPDF()">Export PDF</button>
                <button class="action-btn" onclick="deleteCurrentSermon()" style="color: var(--danger-color);">Delete</button>
            </div>
        </div>

>>>>>>> Stashed changes
        <div class="sermon-header">
            <input type="text" class="sermon-title-input" id="sermon-title" value="${escapeHTML(sermon.title)}" placeholder="Sermon Title">
        </div>

        <div class="scripture-box">
            <label class="scripture-label">Scripture Focus</label>
            <input type="text" class="scripture-input" id="sermon-scripture" value="${escapeHTML(sermon.scripture)}" placeholder="e.g. John 3:16">
        </div>

        <h2>Mind Map Outline</h2>
        <div class="mind-map-container" id="points-container">
    `;

    sermon.points.forEach((point, index) => {
        html += renderPoint(point, index);
    });

    html += `
        </div>
        <button class="btn-secondary" onclick="addPoint()">+ Add Point Bubble</button>
    `;

    return html;
}

function renderPoint(point, index) {
    return `
        <div class="mind-map-node" id="node-${point.id}">
            <div class="point-bubble" onclick="togglePoint('${point.id}')">
                <div class="point-number">${index + 1}</div>
                <input type="text" class="point-title" id="title-${point.id}" value="${escapeHTML(point.title)}" placeholder="Main Point" onclick="event.stopPropagation()">
                <div class="point-toggle">›</div>
            </div>
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
            <div class="subpoints-container">
                <div class="subpoint-bubble">
                    <div class="subpoint-label"><span class="subpoint-letter">A</span> Explanation</div>
                    <textarea class="subpoint-input" id="sub-A-${point.id}" placeholder="Explain the point...">${escapeHTML(point.subpoints.A)}</textarea>
                </div>
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
                <div class="subpoint-bubble">
                    <div class="subpoint-label"><span class="subpoint-letter">B</span> Validation</div>
                    <textarea class="subpoint-input" id="sub-B-${point.id}" placeholder="Scriptural or logical backing...">${escapeHTML(point.subpoints.B)}</textarea>
                </div>
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
                <div class="subpoint-bubble">
                    <div class="subpoint-label"><span class="subpoint-letter">C</span> Illustration</div>
                    <textarea class="subpoint-input" id="sub-C-${point.id}" placeholder="A story or example...">${escapeHTML(point.subpoints.C)}</textarea>
                </div>
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
                <div class="subpoint-bubble">
                    <div class="subpoint-label"><span class="subpoint-letter">D</span> Application</div>
                    <textarea class="subpoint-input" id="sub-D-${point.id}" placeholder="How does this apply to life?">${escapeHTML(point.subpoints.D)}</textarea>
                </div>
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
                <div class="point-actions">
                    <button class="btn-danger" onclick="removePoint('${point.id}')">Remove Bubble</button>
                </div>
            </div>
        </div>
    `;
}

function attachSermonListeners() {
    if (currentView !== 'sermon') return;

    const sermon = appData.sermons[activeSermonId];
    if (!sermon) return;

    // Title & Scripture auto-save
    document.getElementById('sermon-title').addEventListener('input', (e) => {
        sermon.title = e.target.value;
        saveData();
    });

    document.getElementById('sermon-scripture').addEventListener('input', (e) => {
        sermon.scripture = e.target.value;
        saveData();
    });

    // Points auto-save
    sermon.points.forEach(point => {
        // Main point title
        const titleEl = document.getElementById(`title-${point.id}`);
        if (titleEl) {
            titleEl.addEventListener('input', (e) => {
                point.title = e.target.value;
                saveData();
            });
        }

        // Sub-points
        ['A', 'B', 'C', 'D'].forEach(letter => {
            const subEl = document.getElementById(`sub-${letter}-${point.id}`);
            if (subEl) {
                subEl.addEventListener('input', (e) => {
                    point.subpoints[letter] = e.target.value;
                    saveData();
                });
            }
        });
    });
}

// Interactive Editor Functions

function togglePoint(id) {
    const node = document.getElementById(`node-${id}`);
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    if (node) {
        node.classList.toggle('expanded');
    }
}

function addPoint() {
    const sermon = appData.sermons[activeSermonId];
    if (sermon) {
        sermon.points.push(createEmptyPoint());
        saveData();
        renderView(); // Re-render to show new point
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
        // Auto-expand the new point
        const newPointId = sermon.points[sermon.points.length - 1].id;
        setTimeout(() => togglePoint(newPointId), 50);
    }
}

function removePoint(id) {
    if (confirm("Are you sure you want to delete this point?")) {
        const sermon = appData.sermons[activeSermonId];
        if (sermon) {
            sermon.points = sermon.points.filter(p => p.id !== id);
            saveData();
            renderView();
        }
    }
}

function deleteCurrentSermon() {
    if (confirm("Are you sure you want to delete this entire sermon?")) {
        deleteSermon(activeSermonId);
        navigateTo('series');
    }
}

function exportToPDF() {
    const sermon = appData.sermons[activeSermonId];
    if (!sermon) return;

    // Create a temporary, clean container for the PDF
    const tempContainer = document.createElement('div');
    tempContainer.style.padding = '40px';
    tempContainer.style.color = 'black'; // PDFs are usually better with black text on white
    tempContainer.style.backgroundColor = 'white';
    tempContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
<<<<<<< Updated upstream

=======

>>>>>>> Stashed changes
    let html = `
        <div style="margin-bottom: 30px; border-bottom: 2px solid #ccc; padding-bottom: 10px;">
            <h1 style="font-size: 32px; margin: 0 0 10px 0;">${escapeHTML(sermon.title) || 'Untitled Sermon'}</h1>
            <div style="font-size: 18px; color: #555; font-weight: bold;">Scripture Focus: ${escapeHTML(sermon.scripture) || 'None'}</div>
        </div>
    `;

    sermon.points.forEach((point, index) => {
        html += `
            <div style="margin-bottom: 25px; page-break-inside: avoid;">
                <h2 style="font-size: 22px; color: #0a84ff; margin: 0 0 15px 0; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                    ${index + 1}. ${escapeHTML(point.title) || 'Untitled Point'}
                </h2>
        `;
<<<<<<< Updated upstream

        ['A', 'B', 'C', 'D'].forEach(letter => {
            const val = point.subpoints[letter];
            if (val && val.trim().length > 0) {
                const label = letter === 'A' ? 'Explanation' :
                              letter === 'B' ? 'Validation' :
                              letter === 'C' ? 'Illustration' : 'Application';

=======

        ['A', 'B', 'C', 'D'].forEach(letter => {
            const val = point.subpoints[letter];
            if (val && val.trim().length > 0) {
                const label = letter === 'A' ? 'Explanation' :
                              letter === 'B' ? 'Validation' :
                              letter === 'C' ? 'Illustration' : 'Application';

>>>>>>> Stashed changes
                html += `
                    <div style="margin-bottom: 12px; margin-left: 20px;">
                        <div style="font-weight: bold; font-size: 14px; color: #666; margin-bottom: 4px;">${letter}. ${label}</div>
                        <div style="font-size: 16px; line-height: 1.5; white-space: pre-wrap;">${escapeHTML(val)}</div>
                    </div>
                `;
            }
        });

        html += `</div>`;
    });

    tempContainer.innerHTML = html;

    // html2pdf options
    const opt = {
        margin:       0.5,
        filename:     `${sermon.title || 'Sermon'}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // Use the library to save it
    html2pdf().set(opt).from(tempContainer).save();
}

<<<<<<< Updated upstream
=======
// Zoom functionality
function handleScaleChange(val) {
    const scale = parseFloat(val);
    appData.settings.bubbleScale = scale;
    applyBubbleScale(scale);
    saveData(); // Save preference to localStorage
}

function applyBubbleScale(scale) {
    document.documentElement.style.setProperty('--bubble-scale', scale);
}

>>>>>>> Stashed changes
// Make globally available
window.togglePoint = togglePoint;
window.addPoint = addPoint;
window.removePoint = removePoint;
window.deleteCurrentSermon = deleteCurrentSermon;
window.exportToPDF = exportToPDF;
<<<<<<< Updated upstream
=======
window.handleScaleChange = handleScaleChange;
>>>>>>> Stashed changes


// --- Modals & Prompts ---

function promptCreateSeries() {
    const name = prompt("Enter Series Name:");
    if (name && name.trim().length > 0) {
        createSeries(name.trim());
        renderView();
    }
}

function promptCreateSermon() {
    const title = prompt("Enter Sermon Title:");
    if (title && title.trim().length > 0) {
        createSermon(activeSeriesId, title.trim());
        renderView();
    }
}

// Utility to prevent XSS
function escapeHTML(str) {
    if (!str) return '';
<<<<<<< Updated upstream
    return str.replace(/[&<>'"]/g,
=======
    return str.replace(/[&<>'"]/g,
>>>>>>> Stashed changes
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Make functions globally available for inline onclick handlers
window.navigateTo = navigateTo;
window.promptCreateSeries = promptCreateSeries;
window.promptCreateSermon = promptCreateSermon;

function setupModals() {
    // We can enhance to nice HTML modals later if prompt() is too ugly on iPad
}
