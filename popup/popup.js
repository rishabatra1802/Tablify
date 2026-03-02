const CONFIG = {
    groupThreshold: 2,
    autoCleanup: false,
    excludedDomains: ['newtab', 'chrome://', 'about:'],
};

let currentGroups = [];
let allTabs = [];

const elements = {
    totalTabs: document.getElementById('totalTabs'),
    totalGroups: document.getElementById('totalGroups'),
    groupsList: document.getElementById('groupsList'),
    searchInput: document.getElementById('searchTabs'),
    autoGroupBtn: document.getElementById('autoGroupBtn'),
    cleanupBtn: document.getElementById('cleanupBtn'),
    restoreBtn: document.getElementById('restoreBtn'),
    settingsBtn: document.getElementById('settingsBtn'),
    statusMessage: document.getElementById('statusMessage'),
};

// ===========================================
// INITIALIZATION
// ===========================================

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    queryAndDisplayTabs();
    setupEventListeners();
});

    elements.settingsBtn.addEventListener('click', handleSettings);
    elements.searchInput.addEventListener('input', handleSearch);
}

// ===========================================
// TAB MANAGEMENT
// ===========================================

async function queryAndDisplayTabs() {
    try {
        allTabs = await chrome.tabs.query({});
        const groupedTabs = groupTabsByDomain(allTabs);
        showStatus('Tabs loaded', 'info', 2000);
    } catch (error) {
        console.error('Error querying tabs:', error);
        showStatus('Error loading tabs', 'error');
    }
}

function groupTabsByDomain(tabs) {
    const groups = {};

    tabs.forEach(tab => {
        const domain = extractDomain(tab.url);

        // Skip excluded domains
        if (CONFIG.excludedDomains.some(excluded => 
            domain.includes(excluded) || tab.url.includes(excluded)
        )) {
            return;
        }

        if (!groups[domain]) {
        }
        groups[domain].push(tab);
    });

    // Sort tabs within each group alphabetically by title
    Object.keys(groups).forEach(domain => {
        groups[domain].sort((a, b) => a.title.localeCompare(b.title));
    });

    // Return only groups meeting threshold and sorted by domain
    return Object.entries(groups)
        .filter(([_, tabs]) => tabs.length >= CONFIG.groupThreshold)
        .sort(([domainA], [domainB]) => domainA.localeCompare(domainB))
    

function extractDomain(url) {
    try {
        const urlObj = new URL(url);
    } catch {
        return 'Other';
    }
}

function updateStats() {
    elements.totalTabs.textContent = allTabs.length;
    elements.totalGroups.textContent = currentGroups.length;
}

function displayGroups(groups) {
    if (groups.length === 0) {
        elements.groupsList.innerHTML = `
            <div class="empty-state">
                <p>No groups found. Click "Auto Group" to organize your tabs!</p>
            </div>
        `;
        return;
    }

    elements.groupsList.innerHTML = groups.map(group => `
        <div class="group-item" data-domain="${group.domain}">
            <div class="group-info">
                <div class="group-domain">${escapeHtml(group.domain)}</div>
                <div class="group-count">${group.tabs.length} ${group.tabs.length === 1 ? 'tab' : 'tabs'}</div>
            </div>
            <div class="group-tabs">${group.tabs.length}</div>
        </div>
    `).join('');

    // Add click listeners to group items
    document.querySelectorAll('.group-item').forEach(item => {
        item.addEventListener('click', (e) => handleGroupClick(e));
    });
}

// ===========================================
// A==========================================

async function handleAutoGroup() {
    try {
        elements.autoGroupBtn.disabled = true;
        showStatus('Grouping tabs...', 'info');
        for (const group of groups) {
            const tabIds = group.tabs.map(tab => tab.id);
            
            if (tabIds.length > 1) {
                // Create a new group
                const groupId = await chrome.tabs.group({ tabIds: [tabIds[0]] });
                
                // Add remaining tabs to group
                if (tabIds.length > 1) {
                    await chrome.tabs.group({ tabIds: tabIds.slice(1), groupId });
                }

                // Update group title
                await chrome.tabGroups.update(groupId, { 
                    title: group.domain,
                    collapsed: false,
                const groupId = await chrome.tabs.group({ tabIds: [tabIds[0]] });
                
        }

        // Save veCurrentSession(groups, groupedTabIds.length);

        showStatus(
            `✓ Grouped ${groups.length} domain${groups.length === 1 ? '' : 's'} successfully!`,
            'success',
            3000
        );
        await new Promise(resolve => setTimeout(resolve, 500));
        queryAndDisplayTabs(); // Refresh display
    } catch (error) {
        showStatus('Error during grouping', 'error');
    } finally {
        elements.autoGroupBtn.disabled = false;
    }
}

async function saveCurrentSession(groups, totalTabs) {
    try {
        const sessionData = {
            groups: groups.map
                domain: g.domain,
                tabCount: g.tabs.length,
                tabs: g.tabs.map(t => ({
                    id: t.id,
                    title: t.title,
                    url: t.url,
                })),
            })),
            totalTabs: totalTabs,
            groupedAt: new Date().toISOString(),
        };

        const stored = await chrome.storage.local.get('savedSessions');
        const sessions = stored.savedSessions || [];

        sessions.push({
            id: Date.now(),
            timestamp: new Date().toISOString(),
            data: sessionData,
        });

        // Keep only last 20 sessions
        if (sessions.length > 20) {
            sessions.shift();
        }

        await chrome.storage.local.set({ savedSessions: sessions });
        console.log('Session saved:', sessionData);
    } catch (error) {
        console.error('Error saving session:', error);
        // Don't show error to user, just log it
    }
}

async function handleCleanup() {
    try {
        // Find duplicates first
        const tabUrls = new Map();
        const duplicates = [];

        for (const tab of allTabs) {
    }
}

async function handleCleanup() {
    try {
        if (duplicates.length === 0) {
            showStatus('No duplicate tabs found!', 'success', 2500);
            return;
        }

        // Show confirmation
        const confirmed = confirm(
            `Found ${duplicates.length} duplicate tab(s).\n\nClose them?`
        );

        if (!confirmed) {
            showStatus('Cleanup cancelled', 'info', 1500);
            return;
        }

        elements.cleanupBtn.disabled = true;
        showStatus('Removing duplicates...', 'info');

        for (const tab of duplicates) {
            try {
                await chrome.tabs.remove(tab.id);
                removedCount++;
            } catch (error) {
                console.error('Error removing tab:', error);
            }
        }

        showStatus(
            `✓ Removed ${removedCount} duplicate ${removedCount === 1 ? 'tab' : 'tabs'}!`,
            'success',
            3000
        );

        // Refresh display
        await new Promise(resolve => setTimeout(resolve, 500));
        queryAndDisplayTabs();
    } catch (error) {
        console.error('Cleanup error:', error);
        showStatus('Error during cleanup', 'error');
    } finally {
        elements.cleanupBtn.disabled = false;
    }
}

function handleRestore() {
    try {
        // Open restore page in new window
        const width = 600;
        const height = 700;
        const left = (screen.width - width) / 2;
        const top = (screen.height - height) / 2;

        chrome.windows.create({
            url: chrome.runtime.getURL('restore/restore.html'),
            type: 'popup',
            width: width,
            height: height,
            left: Math.round(left),
            top: Math.round(top),
        tch (error) {
        console.error('Restore error:', error);
        showStatus('Error opening restore page', 'error');
    }
}

function handleSettings() {
    try {
        // Open settings page in new window
        const width = 600;
        const height = 800;
        const left = (screen.width - width) / 2;
        const top = (screen.height - height) / 2;

        chrome.windows.create({
            url: chrome.runtime.getURL('settings/settings.html'),
            type: 'popup',
            width: width,
            height: height,
            left: Math.round(left),
            top: Math.round(top),
        });
    } caconsole.error('Settings error:', error);
        showStatus('Error opening settings', 'error');
    }
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const filteredGroups = currentGroups.filter(group =>
        group.domain.toLowerCase().includes(query) ||
        group.tabs.some(tab => tab.title.toLowerCase().includes(query))
    );
    displayGroups(filteredGroups);
}

async function handleGroupClick(e) {
    const domain = e.currentTarget.dataset.domain;
    const group = currentGroups.find(g => g.domain === domain);

    if (group) {
        // Focus the first tab in the group
        try {
            await chrome.tabs.update(group.tabs[0].id, { active: true });
            window.close(); // Close popup after selection
        } catch (error) {
            console.error('Error focusing tab:', error);
        }
    }
}

// ===========================================
// SETTINGS & STORAGE
// ===========================================

async function loadSettings() {
    try {
        const stored = await chrome.storage.local.get('settings');
        if (stored.settings) {
            Object.assign(CONFIG, stored.settings);
        }
        console.log('Settings loaded:', CONFIG);
    } catch (error) {
        console.error('Error loading settings:', error);
    }
        await chrome.storage.local.set({ settings: CONFIG });
    } catch (error) {
        console.error('Error saving settings:', error);
    }
}

// ===========================================
// UI UTILITIES
// ===========================================

function showStatus(message, type = 'info', duration = 0) {
    elements.statusMessage.textContent = message;
    elements.statusMessage.className = `status-message show ${type}`;

    if (duration > 0) {
        setTimeout(() => {
            elements.statusMessage.classList.remove('show');
        }, duration);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
// REFRESH TABS ON POPUP OPEN
// ===========================================

window.addEventListener('focus', () => {
    queryAndDisplayTabs();
});
