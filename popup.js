// Popup controls
document.addEventListener('DOMContentLoaded', () => {
  const enabledToggle = document.getElementById('toggle-enabled');
  const chaosToggle = document.getElementById('toggle-chaos');

  // Load saved state
  chrome.storage.sync.get(['enabled', 'chaos'], (data) => {
    if (data.enabled !== false) enabledToggle.classList.add('active');
    else enabledToggle.classList.remove('active');

    if (data.chaos) chaosToggle.classList.add('active');
  });

  // Toggle handlers
  enabledToggle.addEventListener('click', () => {
    enabledToggle.classList.toggle('active');
    const enabled = enabledToggle.classList.contains('active');
    chrome.storage.sync.set({ enabled });

    // Notify content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'toggle', enabled });
      }
    });
  });

  chaosToggle.addEventListener('click', () => {
    chaosToggle.classList.toggle('active');
    const chaos = chaosToggle.classList.contains('active');
    chrome.storage.sync.set({ chaos });

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'chaos', enabled: chaos });
      }
    });
  });
});
