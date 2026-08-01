export function QrCode({ svg, size }: { svg: string; size: number }) {
  return (
    <div style={{ width: size, height: size }}>
      <div className="qr-code-slot" dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
