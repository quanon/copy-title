chrome.action.onClicked.addListener(async (tab) => {
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: getPageInfo
  });

  if (results && results[0]) {
    const { title, url } = results[0].result;
    const markdownLink = `[${title}](${url})`;

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: copyToClipboard,
      args: [markdownLink]
    });
  }
});

function getPageInfo() {
  return {
    title: document.title,
    url: window.location.href
  };
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}
