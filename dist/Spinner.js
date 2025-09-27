import { jsx as _jsx } from "react/jsx-runtime";
export default function Spinner({ size = 24, className = "" }) {
    return (_jsx("div", { className: `inline-block ${className}`, style: {
            width: size,
            height: size,
            border: `2px solid #e5e7eb`,
            borderTop: `2px solid #6b7280`,
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
        } }));
}
// Add the CSS animation to the document head
if (typeof document !== "undefined") {
    const style = document.createElement("style");
    style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
    document.head.appendChild(style);
}
