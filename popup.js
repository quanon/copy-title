document.addEventListener('DOMContentLoaded', async () => {
  const copyBtn = document.getElementById('copy-btn');
  const preview = document.getElementById('preview');
  const previewPlain = document.getElementById('preview-plain');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const title = tab.title;
  const url = tab.url;
  const markdownLink = `[${title}](${url})`;

  const autoResize = (textarea) => {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  };

  preview.textContent = markdownLink;
  previewPlain.value = `${title}\n${url}`;

  autoResize(previewPlain);

  copyBtn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(markdownLink);

    copyBtn.textContent = 'Copied!';
    copyBtn.style.background = '#4CAF50';

    setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.style.background = '#4285f4';
    }, 1500);
  });
});
