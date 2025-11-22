(function () {
  const copyBtn = document.getElementById('copyBtn');
  const promptText = document.getElementById('promptText');
  const copyStatus = document.getElementById('copyStatus');

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(promptText.value.trim());
      copyStatus.textContent = 'Copied! Paste this into your AI chat.';
      copyStatus.style.color = '#16a34a';
    } catch (err) {
      // Fallback
      promptText.select();
      document.execCommand('copy');
      copyStatus.textContent = 'Copied (fallback)!';
      copyStatus.style.color = '#16a34a';
    }
    setTimeout(() => {
      copyStatus.textContent = '';
    }, 2500);
  }

  copyBtn?.addEventListener('click', copyToClipboard);
})();
