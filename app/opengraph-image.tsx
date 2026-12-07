import { ImageResponse } from "next/og";
export const alt = "Ovelah — connected job, quotation and invoice management for UK contractors";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ display: "flex", width: "100%", height: "100%", background: "#102a36", color: "#ffffff", padding: "64px", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: -3 }}>ovelah.</span>
      <span style={{ fontSize: 20, color: "#d8f48b" }}>FOR UK HVAC & ENGINEERING CONTRACTORS</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1 }}>Keep the job moving.</span>
      <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, color: "#d8f48b", lineHeight: 1.1 }}>Right through to invoice.</span>
    </div>
    <div style={{ display: "flex", borderTop: "1px solid #647a80", paddingTop: 24, justifyContent: "space-between", fontSize: 23, color: "#d3e0dd" }}>
      <span>Clients / Sites / Jobs / Quotations / Invoices</span>
      <span>ovelah.com</span>
    </div>
  </div>, size);
}
