type QrCodeProps = {
  svg: string;
  size: number;
  className?: string;
};

export function QrCode({ svg, size, className }: QrCodeProps) {
  if (!svg) {
    return null;
  }

  return (
    <div className={className} style={{ width: size, height: size }}>
      <div className="qr-code-slot" dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
