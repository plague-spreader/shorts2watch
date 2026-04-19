browser.runtime.onConnect.addListener((port) => {
    port.onMessage.addListener((message) => {
        window.location.href = "https://www.youtube.com/watch?v=" + message.videoId;
    });
});
