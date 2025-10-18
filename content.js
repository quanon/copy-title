chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === 'getPageInfo') {
    const pageInfo = {
      title: document.title,
      url: window.location.href
    };
    sendResponse(pageInfo);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.shiftKey && event.key === 'C') {
    const title = document.title;
    const url = window.location.href;
    const markdownLink = `[${title}](${url})`;

    navigator.clipboard.writeText(markdownLink);
  }
});
