interface PreloaderProps {
  visible: boolean;
}

export function Preloader({ visible }: PreloaderProps) {
  if (!visible) return null;
  return (
    <div className="preloader" aria-hidden="true" data-testid="preloader" />
  );
}
