import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

const root = document.getElementById("root")!;

// The build writes the home page and archive as finished HTML (prerender.tsx).
// Take that markup over only at its own address; anywhere else start afresh.
if (root.dataset.prerendered === window.location.pathname) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
