const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('[data-copy-status]');
copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyButton.textContent = '已复制';
    copyStatus.textContent = '安装命令已复制';
    window.setTimeout(() => { copyButton.textContent = '复制命令'; }, 1800);
  } catch {
    copyButton.textContent = '请手动复制';
    copyStatus.textContent = '复制失败，请手动选择命令文字';
  }
});

const gridCanvas = document.querySelector('[data-grid-canvas]');
const gridCaption = document.querySelector('[data-grid-caption]');
const gridDescriptions = {
  8: '8 字段适合验证标题、主图与说明的主次关系。',
  20: '20 字段适合验证正文、旁注和图像跨栏后的阅读顺序。',
  32: '32 字段适合比较图像序列与多类信息，但不需要填满每一格。',
};

document.querySelectorAll('.demo-choice').forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.grid;
    gridCanvas.dataset.grid = selected;
    gridCaption.textContent = gridDescriptions[selected];
    document.querySelectorAll('.demo-choice').forEach((choice) => {
      choice.setAttribute('aria-pressed', String(choice === button));
    });
  });
});
