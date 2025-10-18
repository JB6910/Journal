export default function User() {
  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#00e1ffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: "2rem",
          color: "#ff1313ff",
          marginBottom: "1rem",
        }}
      >
        User Page
      </h2>
      <p
        style={{
          fontSize: "1.1rem",
          color: "#ffffffff",
          maxWidth: "600px",
          lineHeight: "1.6",
        }}
      >
        This demo Milroy application shows how to implement routing in React using{" "}
        <strong>react-router-dom</strong>
      </p>
    </div>
  );
}
