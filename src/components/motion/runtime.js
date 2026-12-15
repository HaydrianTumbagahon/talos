let instance = null;

export const getLenis = () => instance;

export function setLenis(nextInstance) {
  instance = nextInstance;
}
