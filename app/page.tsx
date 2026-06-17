const SEND_MODE = "demo / no-send";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        maxWidth: 640,
        margin: "0 auto",
        padding: "0 24px",
      }}
    >
      <p style={{ color: "var(--muted)", margin: 0, fontSize: 13 }}>
        commit 1 / foundation
      </p>
      <h1 style={{ fontSize: 28, margin: "8px 0 4px", fontWeight: 600 }}>
        Demo Outbound Engine
      </h1>
      <p style={{ color: "var(--muted)", margin: 0 }}>
        Personalized multi-step email sequencing.
      </p>

      <div
        style={{
          marginTop: 28,
          padding: 16,
          background: "var(--panel)",
          border: "1px solid var(--line)",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          aria-hidden
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--ok)",
            display: "inline-block",
          }}
        />
        <span>
          app is running &middot; mode:{" "}
          <strong style={{ color: "var(--text)" }}>{SEND_MODE}</strong>
        </span>
      </div>

      <p style={{ color: "var(--muted)", marginTop: 20, fontSize: 13 }}>
        No emails are sent in this mode. Live sending is gated behind a separate
        step that requires warmed domains and a real sending configuration.
      </p>
    </main>
  );
}
