console.log('Tablify background service worker loaded');

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('Tablify installed');
        initializeStorage();
    } else if (details.reason === 'update') {
        console.log('Tablify updated');
    }
});

async function initializeStorage() {
    try {
        const stored = await chrome.storage.local.get(['settings', 'savedSessions']);

        if (!stored.settings) {
            const defaultSettings = {
                groupThreshold: 2,
                autoCleanup: false,
                excludedDomains: ['newtab', 'chrome://', 'about:'],
            };
            await chrome.storage.local.set({ settings: defaultSettings });
        }

        if (!stored.savedSessions) {
            await chrome.storage.local.set({ savedSessions: [] });
        }

        console.log('Storage initialized');
    } catch (error) {
        console.error('Error initializing storage:', error);
    }
}

// ===========================================
// MESSAGE HANDLING
// ===========================================

        handleGroupTabs(request.data, sendResponse);
    } else if (request.action === 'getSettings') {
        handleGetSettings(sendResponse);
    } else if (request.action === 'updateSettings') {
        handleUpdateSettings(request.data, sendResponse);
    } else if (request.action === 'saveSessions') {
        handleSaveSession(request.data, sendResponse);
    }

    // Return true to indicate async response
    return true;
});

// ===========================================
// MESSAGE HANDLERS
// ===========================================

asynreturn true;
});error.message });
    }
}

async function handleGroupTabs(data, sendResponse) {
    try {
        const { groupedData } = data;

        for (const group of groupedData) {
            const tabIds = group.tabIds;
            if (tabIds.length > 1) {
                const groupId = await chrome.tabs.group({ tabIds: [tabIds[0]] });
                await chrome.tabs.group({ tabIds: tabIds.slice(1), groupId });
                await chrome.tabGroups.update(groupId, { title: group.domain });
            }
        }

        sendResponse({ success: true, message: 'Tabs grouped successfully' });
    } catch (error) {
        console.error('Error grouping tabs:', error);
        sendResponse({ success: false, error: error.message });
    }
}

async function handleGetSettings(sendResponse) {
    try {
        const stored = await chrome.storage.local.get('settings');
        sendResponse({ success: true, settings: stored.settings });
    } catch (error) {
        console.error('Error getting settings:', error);
        sendResponse({ success: false, error: error.message });
    }
}

async function handleUpdateSettings(data, sendResponse) {
    try {
        const { settings } = data;
        await chrome.storage.local.set({ settings });
        sendResponse({ success: true, message: 'Settings updated' });
    } catch (error) {
        console.error('Error updating settings:', error);
        sendResponse({ success: false, error: error.message });
    }
}

async function handleSaveSession(data, sendResponse) {
    try {
        const { session } = data;
        const stored = await chrome.storage.local.get('savedSessions');
        const sessions = stored.savedSessions || [];

        sessions.push({
            id: Date.now(),
            timestamp: new Date().toISOString(),
            data: session,
        });

        // Keep only last 10 sessions
        if (sessions.length > 10) {
            sessions.shift();
        }

        await chrome.storage.local.set({ savedSessions: sessions });
        sendResponse({ success: true, message: 'Session saved' });
    } catch (error) {
        console.error('Error saving session:', error);
        sendResponse({ success: false, error: error.message });
    }
}

// Uncomment to enable auto-cleanup on a schedule
/*
chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'autoCleanup') {
        const stored = await chrome.storage.local.get('settings');
        if (stored.settings && stored.settings.autoCleanup) {
            cleanupDuplicateTabs();
        }
    }
});

async function cleanupDuplicateTabs() {
    try {
        const tabs = await chrome.tabs.query({});
        const urlMap = new Map();

        for (const tab of tabs) {
            if (urlMap.has(tab.url)) {
                await chrome.tabs.remove(tab.id);
            } else {
                urlMap.set(tab.url, tab.id);
            }
        }

        console.log('Auto-cleanup completed');
    } catch (error) {
        console.error('Error during auto-cleanup:', error);
    }
}
*/

// Uncomment to add context menu items
/*
chrome.contextMenus.create({
    id: 'tablify-group',
    title: 'Group Similar Tabs',
    contexts: ['all'],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'tablify-group') {
        // Handle grouping action
    }
});
*/

console.log('Background service worker initialized');
