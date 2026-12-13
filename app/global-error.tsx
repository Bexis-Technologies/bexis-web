'use client';

/**
 * Last-resort error boundary. It replaces the root layout, so it must render
 * its own <html>/<body> and cannot rely on global styles.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#0b0f17',
          color: '#e2e8f0',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        }}
      >
        <main style={{ maxWidth: 420, padding: 24, textAlign: 'center' }}>
          <p
            style={{
              fontSize: 12,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#94a3b8',
            }}
          >
            BEXIS
          </p>
          <h1 style={{ marginTop: 12, fontSize: 24 }}>The application could not start</h1>
          <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.6, color: '#94a3b8' }}>
            Reload the page to try again.
          </p>
          {error.digest ? (
            <p style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>
              Reference: {error.digest}
            </p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 24,
              height: 36,
              padding: '0 16px',
              borderRadius: 8,
              border: 'none',
              background: '#1f4fe9',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}
