document.getElementById('startBtn').addEventListener('click', () => {
  const minutes = parseFloat(document.getElementById('minutes').value);
  const lines = parseInt(document.getElementById('lines').value);

  // Send a message to the active tab to start scrolling
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "start",
      minutes: minutes,
      lines: lines
    });
  });
});

document.getElementById('stopBtn').addEventListener('click', () => {
  // Send a message to the active tab to stop scrolling
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "stop" });
  });
});