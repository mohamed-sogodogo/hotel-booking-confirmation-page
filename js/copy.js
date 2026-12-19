// Copy button: puts the wifi password in the clipboard and confirms it,
// on the button for everyone and in a status message for screen readers.

const copyButton = document.querySelector('.wifi__copy');
const password = document.querySelector('.wifi__password');
const copyStatus = document.querySelector('.wifi__status');

const initialLabel = copyButton.textContent;
let resetTimer;

function showResult(label, message) {
  copyButton.textContent = label;
  copyStatus.textContent = message;

  // A second click restarts the two seconds instead of adding a timer
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    copyButton.textContent = initialLabel;
    copyStatus.textContent = '';
  }, 2000);
}

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(password.textContent);
    showResult('Copied', 'Password copied');
  } catch {
    // Clipboard refused or unavailable (it needs HTTPS): select the password
    // so the guest can copy it by hand
    window.getSelection().selectAllChildren(password);
    showResult('Selected', 'Copy failed. The password is selected, copy it manually.');
  }
});
