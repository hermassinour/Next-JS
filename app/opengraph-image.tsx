import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at top, rgba(125,249,208,0.18), transparent 24%), linear-gradient(180deg, #07090d 0%, #090c12 48%, #06070a 100%)",
          color: "#f5f7fb",
          padding: "64px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(circle at center, black 20%, transparent 78%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", zIndex: 1 }}>
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7df9d0",
                fontSize: "20px",
              }}
            >
              IC
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ fontSize: "20px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#7df9d0" }}>
                        Iheb Chatti
                      </div>
                      <div style={{ fontSize: "20px", color: "#8f98a8" }}>Senior Full-Stack Engineer</div>
                    </div>
                  </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "820px" }}>
            <div style={{ fontSize: "84px", lineHeight: 0.92, letterSpacing: "-0.07em" }}>Scalable backend systems and workflow automation platforms.</div>
            <div style={{ fontSize: "28px", color: "#c0c8d8", lineHeight: 1.5 }}>
              Senior engineering portfolio focused on API architecture, asynchronous workflows, and production-ready delivery.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
