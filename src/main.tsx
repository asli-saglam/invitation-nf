import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

type BootBoundaryState = {
  failed: boolean;
};

class BootBoundary extends Component<{ children: ReactNode }, BootBoundaryState> {
  state: BootBoundaryState = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <p style={{ margin: 0, padding: 24, color: "#5a1f26", background: "#fdfaf3" }}>
          Davetiye yüklenemedi. Sayfayı yenileyin.
        </p>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BootBoundary>
      <App />
    </BootBoundary>
  </StrictMode>,
);
