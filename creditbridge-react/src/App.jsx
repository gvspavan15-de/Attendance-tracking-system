import { useEffect } from "react";
import { startApp } from "./legacy/engine.js";

// The CreditBridge screens are still drawn by the original engine.
// React owns the page shell; move screens into components one at a time.
export default function App() {
  useEffect(() => { startApp(); }, []);
  return <div id="app" />;
}
