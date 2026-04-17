export function drawImageCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) {
  if (!img || !img.complete || img.width === 0 || img.height === 0) return;

  const canvasAspect = width / height;
  const imgAspect = img.width / img.height;
  
  let renderWidth, renderHeight, x, y;

  if (canvasAspect > imgAspect) {
    // Canvas is wider than image aspect ratio, so we scale height to match width
    renderWidth = width;
    renderHeight = width / imgAspect;
    x = 0;
    y = (height - renderHeight) / 2;
  } else {
    // Canvas is taller than image aspect ratio, so we scale width to match height
    renderHeight = height;
    renderWidth = height * imgAspect;
    y = 0;
    x = (width - renderWidth) / 2;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, x, y, renderWidth, renderHeight);
}
