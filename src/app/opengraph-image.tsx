import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { personalInfo } from "@/lib/data";

export const runtime = "nodejs";
export const alt = "Yuliagus M. Yunus | Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photoBuffer = await readFile(
    join(process.cwd(), "public/images/profile-black.jpg")
  );
  const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  const badges = ["Next.js 15", "React 19", "TypeScript", "Rate Card 2026"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#e0d1ff",
          padding: "36px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundColor: "#ffffff",
            border: "5px solid #000000",
            borderRadius: "28px",
            padding: "32px",
            gap: "32px",
            alignItems: "stretch",
          }}
        >
          {/* Left: Purple Portrait Card */}
          <div
            style={{
              width: "340px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: "#a388ee",
              border: "4px solid #000000",
              borderRadius: "22px",
              padding: "16px",
              boxShadow: "8px 8px 0px #000000",
            }}
          >
            <img
              src={photoSrc}
              alt={personalInfo.name}
              width={300}
              height={395}
              style={{
                width: "100%",
                height: "410px",
                objectFit: "cover",
                objectPosition: "center 24%",
                borderRadius: "14px",
                border: "3px solid #000000",
                backgroundColor: "#ffdb58",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#ffffff",
                border: "3px solid #000000",
                borderRadius: "12px",
                padding: "8px 12px",
                fontSize: "18px",
                fontWeight: 800,
                color: "#000000",
              }}
            >
              {personalInfo.brand}
            </div>
          </div>

          {/* Right: Developer & Creator Identity */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  backgroundColor: "#a3e635",
                  border: "3px solid #000000",
                  borderRadius: "12px",
                  padding: "8px 16px",
                  fontSize: "18px",
                  fontWeight: 900,
                  color: "#000000",
                  boxShadow: "4px 4px 0px #000000",
                }}
              >
                PORTFOLIO &amp; MEDIA KIT
              </div>

              <div
                style={{
                  display: "flex",
                  fontSize: "58px",
                  fontWeight: 900,
                  color: "#000000",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              >
                {personalInfo.name}
              </div>

              <div
                style={{
                  display: "flex",
                  fontSize: "25px",
                  fontWeight: 700,
                  color: "#1f2937",
                  lineHeight: 1.3,
                }}
              >
                Front-End Web Developer &amp; Content Creator
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {badges.map((tag, idx) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    backgroundColor: idx % 2 === 0 ? "#ffdb58" : "#88aaee",
                    border: "3px solid #000000",
                    borderRadius: "12px",
                    padding: "10px 18px",
                    fontSize: "20px",
                    fontWeight: 900,
                    color: "#000000",
                    boxShadow: "4px 4px 0px #000000",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#000000",
                color: "#ffffff",
                borderRadius: "14px",
                padding: "14px 20px",
                fontSize: "19px",
                fontWeight: 800,
              }}
            >
              <span>portofolio-yuliagus.vercel.app</span>
              <span style={{ color: "#ffdb58" }}>Makassar, Indonesia</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
