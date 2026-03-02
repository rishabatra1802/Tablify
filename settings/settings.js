const elements = {
    groupThreshold: document.getElementById('groupThreshold'),
    autoCleanup: document.getElementById('autoCleanup'),
    excludedList: document.getElementById('excludedList'),
    newDomain: document.getElementById('newDomain'),
    addDomainBtn: document.getElementById('addDomainBtn'),
    clearSessionsBtn: document.getElementById('clearSessionsBtn'),
    resetBtn: document.getElementById('resetBtn'),
    saveBtn: document.getElementById('saveBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    backBtn: document.getElementById('backBtn'),
    statusMessage: document.getElementById('statusMessage'),
    sessionCount: document.getElementById('sessionCount'),
    versionText: document.getElementById('versionText'),
};

let currentSettings = {};
let excludedDomains = [];

// ===========================================
// INITIALIZATION
// ===========================================

    updateSessionCount();
});

// ===========================================
// EVENT LISTENERS
// ===========================================

    });
    elements.saveBtn.addEventListener('click', handleSave);
    elements.cancelBtn.addEventListener('click', handleCancel);
    elements.backBtn.addEventListener('click', handleBack);
    elements.clearSessionsBtn.addEventListener('click', handleClearSessions);
    elements.resetBtn.addEventListener('click', handleReset);
}

// ===========================================
// LOAD & DISPLAY SETTINGS
// ===========================================

async function loadSettings() {
    try {
        const stored = await chrome.storage.local.get(['settings', 'savedSessions']);
        
        };

        // Display settings
        elements.groupThreshold.value = currentSettings.groupThreshold;
        elements.autoCleanup.checked = currentSettings.autoCleanup;
        excludedDomains = [...currentSettings.excludedDomains];
        
        displayExcludedDomains();
        showStatus('Settings loaded', 'info', 1500);
    } catch (error) {
        showStatus('Error loading settings', 'error');
    }
}

 displayExcludedDomains() {
    elements.excludedList.innerHTML = excludedDomains
        .map(domain => `
            <div class="domain-tag">
                ${escapeHtml(domain)}
                <button class="domain-remove" data-domain="${escapeHtml(domain)}">×</button>
            </div>
        `)
        .join('');

    // Add remove listeners
    document.querySelectorAll('.domain-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const domain = e.currentTarget.dataset.domain;
            excludedDomains = excludedDomains.filter(d => d !== domain);
        });
    });
}

async function updateSessionCount() {
    try {
        const stored = await chrome.storage.local.get('savedSessions');
        const count = stored.savedSessions ? stored.savedSessions.length : 0;
        elements.sessionCount.textContent = `${count} ${count === 1 ? 'session' : 'sessions'} stored`;
    } catch (error) {
        console.error('Error updating session count:', error);
    }
}

// ===========================================
// HANDLERS
// ===========================================

function handleAddDomain() {
    const domain = elements.newDomain.value.trim().toLowerCase();
    }

if (excludedDomains.includes(domain)) {
        showStatus('Domain already in list', 'error', 2000);
        return;
    }

    excludedDomains.push(domain);
    displayExcludedDomains();
    elements.newDomain.value = '';
    showStatus(`Added ${domain}`, 'success', 1500);
}

async function handleSave() {
    try {
        elements.saveBtn.disabled = true;
        showStatus('Saving settings...', 'info');

        const updatedSettings = {
            groupThreshold: parseInt(elements.groupThreshold.value),
            autoCleanup: elements.autoCleanup.checked,
            excludedDomains: excludedDomains,
        };

        await chrome.storage.local.set({ settings: updatedSettings });
        currentSettings = updatedSettings;

        showStatus('✓ Settings saved successfully!', 'success', 2500);
        
        // Close after delay
        setTimeout(() => {
            window.close();
        }, 500);
    } catch (error) {
ving settings', 'error');
    } finally {
        elements.saveBtn.disabled = false;
    }
}

function handleCancel() {
    loadSettings(); // Reload to discard changes
    showStatus('Changes discarded', 'info', 1500);
}

function handleBack() {
    window.close();
}

async function handleClearSessions() {
    const confirmed = confirm('Are you sure? This will delete all saved sessions.');
    if (!confirmed) return;

    try {
        await chrome.storage.local.set({ savedSessions: [] });
        updateSessionCount();
        showStatus('✓ All sessions cleared', 'success', 2000);
    } catch (error) {
        console.error('Error clearing sessions:', error);
        showStatus('Error clearing sessions', 'error');
    }
}

async function handleReset() {
    const confirmed = confirm('Reset all settings to defaults? This cannot be undone.');
    if (!confirmed) return;

    try {
        const defaultSettings = {
            groupThreshold: 2,
            autoCleanup: false,
            excludedDomains: ['newtab', 'chrome://', 'about:'],
        };

        await chrome.storage.local.set({ settings: defaultSettings });
        currentSettings = defaultSettings;
        await loadSettings();
        showStatus('✓ Settings reset to defaults', 'success', 2000);
    } catch (error) {
        console.error('Error resetting settings:', error);
        showStatus('Error resetting settings', 'error');
    }
}

// ===========================================
// UI UTILITIES
// ===========================================

function showStatus(message, type = 'info', duration = 0) {
    elements.statusMessage.textContent = message;
            elements.statusMessage.classList.remove('show');
        }, duration);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function displayVersion() {
    try {
        const manifest = chrome.runtime.getManifest();
        elements.versionText.textContent = manifest.version;
    } catch (error) {
        console.error('Error getting version:', error);
    }
}
