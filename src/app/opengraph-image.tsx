import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview shown when the site is shared in a chat or on social media.
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#f4f1ea",
        color: "#191814",
      }}
    >
      <div style={{ fontSize: 36 }}>{site.name}</div>
      <div style={{ fontSize: 88 }}>{site.headline}</div>
      <div style={{ fontSize: 36 }}>{site.title}</div>
    </div>,
    size,
  );
}
