import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeContext } from "./hooks/themeContext";
import { useTheme } from "./hooks/useTheme";
import "./styles.css";

function Root() {
  const themeState = useTheme();

  return (
    <ThemeContext.Provider value={themeState}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
