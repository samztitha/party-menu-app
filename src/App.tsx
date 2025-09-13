import React from "react";
import DishListPage from "./pages/DishListPage";

const App: React.FC = () => {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f9f9f9", minHeight: "100vh" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "16px",
          textAlign: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h1>🎉 Party Menu</h1>
        <p>Delicious dishes for every celebration</p>
      </header>

      {/* Main Content */}
      <main style={{ padding: "20px" }}>
        <DishListPage />
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          textAlign: "center",
          padding: "12px",
          marginTop: "20px",
        }}
      >
        <p>© 2025 Party Menu App 🍴</p>
      </footer>
    </div>
  );
};

export default App;
