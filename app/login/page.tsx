export default function LoginPage() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #24152f, #70445f, #d69aab)",
      color: "white",
      fontFamily: "Georgia, serif",
      padding: "20px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
        padding: "40px 28px",
        borderRadius: "24px",
        background: "rgba(255,255,255,0.13)",
        border: "1px solid rgba(255,255,255,0.3)",
        textAlign: "center",
        backdropFilter: "blur(15px)"
      }}>
        <div style={{ fontSize: "42px" }}>♡</div>

        <h1 style={{ fontSize: "36px", fontWeight: "normal" }}>
          Welcome Back
        </h1>

        <p style={{ opacity: 0.85 }}>
          This little world is waiting for you.
        </p>

        <input
          placeholder="Your username"
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "20px",
            borderRadius: "12px",
            border: "none",
            boxSizing: "border-box"
          }}
        />

        <input
          type="password"
          placeholder="Your password"
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "14px",
            borderRadius: "12px",
            border: "none",
            boxSizing: "border-box"
          }}
        />

        <button style={{
          width: "100%",
          padding: "15px",
          marginTop: "22px",
          borderRadius: "30px",
          border: "none",
          background: "#ffe0e8",
          color: "#70445f",
          cursor: "pointer"
        }}>
          Enter Our World ♡
        </button>

        <p style={{ fontSize: "12px", marginTop: "25px", opacity: 0.7 }}>
          JUST YOU · JUST ME · FOREVER US
        </p>
      </div>
    </main>
  );
}
