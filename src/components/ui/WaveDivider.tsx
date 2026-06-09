interface WaveDividerProps {
  fillColor: string;
  position?: 'top' | 'bottom';
  className?: string;
}

export default function WaveDivider({ fillColor, position = 'bottom', className = '' }: WaveDividerProps) {
  const path =
    position === 'bottom'
      ? 'M0,40 C360,0 1080,60 1440,20 L1440,60 L0,60 Z'
      : 'M0,20 C360,60 1080,0 1440,40 L1440,0 L0,0 Z';

  return (
    <div className={`w-full overflow-hidden leading-[0] ${className}`}>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[60px]"
      >
        <path d={path} fill={fillColor} />
      </svg>
    </div>
  );
}
