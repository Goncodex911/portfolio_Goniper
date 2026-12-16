import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// "G" for Gon; apple-icon.tsx reuses this at 180px.
export function Mark({ px }: { px: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: px * 0.7,
        fontWeight: 700,
        color: "white",
        background: "linear-gradient(135deg, #0f172a 0%, #312e81 100%)",
        borderRadius: px * 0.2,
      }}
    >
      G
    </div>
  );
}

export default function Icon() {
  return new ImageResponse(<Mark px={size.width} />, size);
}
