// ✅ FIRST LINE
if (!(Object as any).hasOwn) {
  (Object as any).hasOwn = function (obj: any, prop: any) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };
}

import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";


const root = document.getElementById("root");

if (!root) throw new Error("Root container missing");

// Always render fresh, even over react-snap's pre-rendered HTML (which stays
// in the page for search engines). Hydrating it gave mismatch errors
// (#418/#423/#425) on pages whose pre-rendered HTML differs from the first
// client render, e.g. the Delhi pages that react-snap crawls with and
// without a trailing slash.
root.innerHTML = "";
ReactDOM.createRoot(root).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
