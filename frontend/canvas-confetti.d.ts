declare module "canvas-confetti" {
  type ConfettiOptions = {
    angle?: number;
    colors?: string[];
    origin?: { x?: number; y?: number };
    particleCount?: number;
    spread?: number;
    startVelocity?: number;
  };

  type ConfettiFunction = (options?: ConfettiOptions) => Promise<null> | null;

  const confetti: ConfettiFunction;

  export default confetti;
}
