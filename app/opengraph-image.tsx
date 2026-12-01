import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Share image for links on WhatsApp, LinkedIn, Facebook and X: the RTL mark, the event name and the organisers,
// in the RTL palette. The mark is the official logo artwork (public/assets/logo/rtl-mark.png).

export const alt = "Road to Legacy 3.0 — IT career guidance event by the IEEE Student Branch of USJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public/assets/logo/rtl-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          gap: 64,
          background: "linear-gradient(90deg, #130c26 0%, #192e50 50%, #130c26 100%)",
          color: "#f4f6fc",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={300} height={220} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 26, color: "rgba(244,246,252,.64)" }}>Organised by the IEEE Student Branch of USJ</div>
          <div style={{ display: "flex", whiteSpace: "nowrap", fontSize: 72, letterSpacing: -2, lineHeight: 1, marginTop: 20 }}>
            <span>Road to Legacy</span>
            <span style={{ color: "#fc6444", marginLeft: 18 }}>3.0</span>
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "rgba(244,246,252,.78)", marginTop: 28, maxWidth: 640 }}>
            Career guidance and knowledge-sharing for IT undergraduates
          </div>
          <div style={{ fontSize: 22, color: "rgba(244,246,252,.56)", marginTop: 36 }}>With AIESEC UoM, ACM UCSC and IEEE SB UoK</div>
        </div>
      </div>
    ),
    size
  );
}
