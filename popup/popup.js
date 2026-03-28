const toggle = document.getElementById('darkModeToggle');
const status = document.getElementById('status');

function updateStatus(enabled) {
  status.textContent = enabled ? 'On' : 'Off';
  status.className = enabled ? 'status active' : 'status';
}

// Load current state
chrome.storage.sync.get({ darkMode: false }, (result) => {
  toggle.checked = result.darkMode;
  updateStatus(result.darkMode);
});

// Handle toggle change
toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  updateStatus(enabled);
  chrome.storage.sync.set({ darkMode: enabled });

  // Send message to active tab's content script
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.id) {
      chrome.tabs.sendMessage(tabs[0].id, {
        type: 'TOGGLE_DARK_MODE',
        enabled,
      }).catch(() => {
        // Content script may not be injected yet (e.g. extension just installed)
      });
    }
  });
});
