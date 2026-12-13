const copyStatus = document.querySelector('[data-copy-status]');
let statusTimer;

document.querySelectorAll('[data-copy-from]').forEach((button) => {
  const source = document.getElementById(button.dataset.copyFrom);
  if (!source || !copyStatus) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let message;
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      message = button.dataset.copyFrom === 'install-command'
        ? '安装命令已复制，可以粘贴到终端。'
        : '任务已复制，可以粘贴到 Agent 对话。';
    } catch {
      message = '请手动选中文字并复制。';
    }
    clearTimeout(statusTimer);
    copyStatus.textContent = message;
    statusTimer = setTimeout(() => { copyStatus.textContent = ''; }, 4500);
  });
});
