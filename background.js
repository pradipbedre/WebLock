// Store unlocked websites in memory
const unlockedWebsites = new Set();

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "loading") return;

  const url = tab.url;

  chrome.storage.local.get("lockedWebsites", (result) => {
    const lockedWebsites = result.lockedWebsites || [];
    const isLocked = lockedWebsites.some((site) => url.startsWith(site.url));

    if (isLocked) {
      // Check if this website is already unlocked in this session
      const domain = new URL(url).hostname;
      if (unlockedWebsites.has(domain)) {
        return; // Already unlocked, don't show password prompt
      }

      chrome.scripting.executeScript({
        target: { tabId },
        files: ["content.js"],
      });
    }
  });
});

// Listen for messages from content script when user successfully authenticates
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "websiteUnlocked") {
    const domain = new URL(sender.tab.url).hostname;
    unlockedWebsites.add(domain);
  }
});

// Clear unlocked websites when browser restarts or extension reloads
chrome.runtime.onStartup.addListener(() => {
  unlockedWebsites.clear();
});

chrome.runtime.onInstalled.addListener(() => {
  unlockedWebsites.clear();
});
