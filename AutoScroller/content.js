let scrollInterval;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "start") {
    // Clear any existing scroll intervals so they don't overlap
    clearInterval(scrollInterval); 
    
    // Convert minutes to milliseconds for the timer
    const milliseconds = request.minutes * 60 * 1000;
    
    // Approximate 1 text line as 24 pixels
    const pixelsToScroll = request.lines * 24; 

    // Set the repeating timer
    scrollInterval = setInterval(() => {
      window.scrollBy({
        top: pixelsToScroll,
        left: 0,
        behavior: 'smooth'
      });
    }, milliseconds);
    
    console.log(`Auto-scroll started: every ${request.minutes} minute(s) by ${request.lines} lines.`);
    
  } else if (request.action === "stop") {
    clearInterval(scrollInterval);
    console.log("Auto-scroll stopped.");
  }
});