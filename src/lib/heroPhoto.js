import gsap from 'gsap';
import { D } from './motion.js';

const PIXEL_STEPS = [48, 24, 12, 6, 1];
const heroResolveTimers = new WeakMap();

export function cancelHeroResolve(photoField) {
  const timer = heroResolveTimers.get(photoField);
  if (timer) window.clearTimeout(timer);
  photoField?.querySelector('.hero-poster__pixel-canvas')?.remove();
  heroResolveTimers.delete(photoField);
}

export function resolveHeroPhoto(photoField, photo) {
  if (window.innerWidth < 768) return;
  if (!photo?.complete || !photo.naturalWidth) {
    photo?.addEventListener('load', () => resolveHeroPhoto(photoField, photo), { once: true });
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-poster__pixel-canvas';
  canvas.width = photo.naturalWidth;
  canvas.height = photo.naturalHeight;
  canvas.setAttribute('aria-hidden', 'true');
  photoField.append(canvas);

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) {
    canvas.remove();
    return;
  }
  context.imageSmoothingEnabled = false;

  let stepIndex = 0;
  const drawStep = () => {
    if (!photoField.isConnected) {
      canvas.remove();
      return;
    }
    if (stepIndex >= PIXEL_STEPS.length) {
      gsap.set(photo, { autoAlpha: 1 });
      canvas.remove();
      return;
    }

    const block = PIXEL_STEPS[stepIndex];
    const reducedWidth = Math.max(1, Math.ceil(photo.naturalWidth / block));
    const reducedHeight = Math.max(1, Math.ceil(photo.naturalHeight / block));
    const buffer = document.createElement('canvas');
    buffer.width = reducedWidth;
    buffer.height = reducedHeight;
    const bufferContext = buffer.getContext('2d', { alpha: true });
    if (!bufferContext) {
      canvas.remove();
      gsap.set(photo, { autoAlpha: 1 });
      return;
    }
    bufferContext.imageSmoothingEnabled = false;

    try {
      bufferContext.drawImage(photo, 0, 0, reducedWidth, reducedHeight);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(buffer, 0, 0, canvas.width, canvas.height);
    } catch {
      canvas.remove();
      gsap.set(photo, { autoAlpha: 1 });
      return;
    }

    stepIndex += 1;
    heroResolveTimers.set(photoField, window.setTimeout(drawStep, D.pixelStep * 1000));
  };

  gsap.set(photo, { autoAlpha: 0 });
  drawStep();
}
