import { ImageResponse } from "next/og";
import { cvData } from "@portfolio/shared";
import { isLocale, locales } from "@portfolio/shared/i18n";

const { fullName, nickname, headline, roles } = cvData.profile;

export const alt = `${fullName} (${nickname}) — ${roles.join(" · ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Social preview for /[lang] and every page below it.
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 28,
        padding: 80,
        color: "white",
        background: "linear-gradient(135deg, #0f172a 0%, #312e81 100%)",
      }}
    >
      <div style={{ fontSize: 72, fontWeight: 700 }}>{fullName}</div>
      <div style={{ fontSize: 36, color: "#c7d2fe" }}>{headline[locale]}</div>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        {roles.map((role) => (
          <div
            key={role}
            style={{
              fontSize: 28,
              padding: "10px 24px",
              borderRadius: 999,
              border: "2px solid #818cf8",
            }}
          >
            {role}
          </div>
        ))}
      </div>
      <div
        style={{ fontSize: 28, color: "#94a3b8", marginTop: 24 }}
      >{`Portfolio · ${nickname}`}</div>
    </div>,
    size,
  );
}
