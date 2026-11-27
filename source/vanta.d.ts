declare module "three";

declare module "vanta/dist/vanta.net.min" {
  const net: (options: {
    el: HTMLElement;
    THREE: unknown;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
    color: number;
    backgroundColor: number;
    points: number;
    maxDistance: number;
    spacing: number;
    showDots: boolean;
    scale: number;
    scaleMobile: number;
  }) => { destroy: () => void };
  export default net;
}
