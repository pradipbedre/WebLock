chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete") return;

  const url = tab.url;
  if (!url || !url.startsWith("https")) return;

  chrome.storage.local.get("lockedWebsites", (result) => {
    const lockedWebsites = result.lockedWebsites || [];
    const isLocked = lockedWebsites.some((site) => url.startsWith(site.url));

    if (isLocked) {
      chrome.scripting.executeScript({
        target: { tabId },
        files: ["content.js"],
      });
    }
  });
});
