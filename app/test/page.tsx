export default function TestPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#059669",
        color: "white",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>🧪 Test Page</h1>
      <p style={{ fontSize: "18px", marginBottom: "20px" }}>This is a test page to verify routing works!</p>
      <a
        href="/"
        style={{
          backgroundColor: "#1e40af",
          color: "white",
          padding: "12px 24px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        ← Back to Home
      </a>
    </div>
  )
}
