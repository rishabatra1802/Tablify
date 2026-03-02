const elements = {
    backBtn: document.getElementById('backBtn'),
    sessionsList: document.getElementById('sessionsList'),
    emptyState: document.getElementById('emptyState'),
    statusMessage: document.getElementById('statusMessage'),
};

document.addEventListener('DOMContentLoaded', async () => {
    await loadSessions();
    elements.backBtn.addEventListener('click', () => window.close());
});

// ===========================================
// LOAD & DISPLAY SESSIONS
// ===========================================


        if (sessions.length === 0) {
            elements.emptyState.style.display = 'flex';
            elements.sessionsList.innerHTML = '';
            return;
        }

        elements.emptyState.style.display = 'none';
        
        // Display sessions in reverse chronological order (newest first)
        elements.sessionsList.innerHTML = sessions
            .reverse()


        // Add event listeners
        document.querySelectorAll('.btn-restore').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sessionId = e.currentTarget.dataset.sessionId;
                handleRestore(sessionId, sessions);
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sessionId = e.currentTarget.dataset.sessionId;
                handleDelete(sessionId);
            });
        });
    } catch (error) {
        console.error('Error loading sessions:', error);
        showStatus('Error loading sessions', 'error');
    }
}

function createSessionElement(session, index) {
    const date = new Date(session.timestamp);
    const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    const groups = session.data.groups || [];
    const totalTabs = session.data.totalTabs || 0;

    return `
        <div class="session-item">
            <div class="session-header">
                <div>
                    <div class="session-timestamp">Session ${index + 1}</div>
                    <div class="session-date">${dateStr}</div>
                </div>
                <div class="session-badge">${totalTabs} tabs</div>
            </div>

            <div class="session-groups">
                ${groups
                    .slice(0, 5)
                    .map(group => `
                        <div class="group-chip">
                            🔗 ${escapeHtml(group.domain.substring(0, 12))}${group.domain.length > 12 ? '...' : ''}
                            <span class="group-chip-count">${group.tabCount}</span>
                        </div>
                    `)
                    .join('')}
                ${groups.length > 5 ? `<div class="group-chip">+${groups.length - 5} more</div>` : ''}
            </div>

            <div class="session-actions">
                <button class="btn btn-restore" data-session-id="${session.id}">
                    ↩️ Restore
                </button>
                <button class="btn btn-delete" data-session-id="${session.id}">
                    🗑️ Delete
                </button>
            </div>
        </div>
    `;
}

// ===========================================
// HANDLERS
        const session = sessions.find(s => s.id == sessionId);
        if (!session) {
            showStatus('Session not found', 'error');
            return;
        }

        showStatus('Restoring session...', 'info');

        // Get current tabs
        const currentTabs = await chrome.tabs.query({});
        const groupedTabs = session.data.groups || [];

        // Create new groups for saved tabs
        for (const group of groupedTabs) {
            
            // Note: We can only restore tab structure, not actual tabs
            // So we'll just create a new group for this domain
                const firstTabId = currentTabs[0]?.id;
                if (firstTabId) {
                    try {

                            collapsed: false,
                        });
                    } catch (error) {
                        console.error('Error creating group:', error);
                    }
                }
            }
        }

        showStatus('✓ Session restored! Check your tab groups', 'success', 3000);
        setTimeout(() => window.close(), 1500);
    } catch (error) {
        console.error('Error restoring session:', error);
        showStatus('Error restoring session', 'error');
    }
}

async function handleDelete(sessionId) {
    const confirmed = confirm('Delete this session? This cannot be undone.');
    if (!confirmed) return;

    try {
        const stored = await chrome.storage.local.get('savedSessions');
        const sessions = (stored.savedSessions || []).filter(s => s.id != sessionId);

        await chrome.storage.local.set({ savedSessions: sessions });
        await loadSessions();
        showStatus('✓ Session deleted', 'success', 1500);
    } catch (error) {
        console.error('Error deleting session:', error);
        showStatus('Error deleting session', 'error');
    }
}

// ===========================================
// UI UTILITIES
// ===========================================

function showStatus(message, type = 'info', duration = 0) {
    elements.statusMessage.textContent = message;
    elements.statusMessage.className = `status-message show ${type}`;

    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
