var shortsRegex = /^https?:\/\/www.youtube.com\/shorts\/(.*)$/;
var videoId = null;
var videoTabId = null;

browser.runtime.onInstalled.addListener(() => {
  browser.action.disable();
});

async function tabFunc(tabId) {
    let {url} = await browser.tabs.get(tabId);
    let match = shortsRegex.exec(url);
    if (match) {
        browser.action.enable(tabId);
        videoTabId = tabId;
        videoId = match[1];
    }
}

function handleTabUpdate(tabId, changeInfo, tab) {
    tabFunc(tabId);
}

function handleTabChange(tabObj) {
    tabFunc(tabObj.tabId);
}

async function handleWindowChange(windowId) {
    tabFunc((await browser.tabs.query({active: true,
                                       windowId: windowId}))[0].id);
}

browser.tabs.onUpdated.addListener(handleTabUpdate);
browser.tabs.onActivated.addListener(handleTabChange);
browser.windows.onFocusChanged.addListener(handleWindowChange);
browser.action.onClicked.addListener(function() {
    browser.tabs.connect(videoTabId).postMessage({"videoId": videoId});
});
