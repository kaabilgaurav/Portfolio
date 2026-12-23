export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'grid',
        placeItems: 'center',
        minHeight: '50dvh',
        color: '#a7b0be',
        fontSize: '0.875rem',
      }}
    >
      Loading…
    </div>
  );
}
