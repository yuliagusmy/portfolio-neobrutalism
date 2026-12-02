import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { rateCardData } from "@/lib/data";

export const runtime = "nodejs";
export const alt = "Yuliagus M. Yunus - Media Kit & Rate Card 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photoBuffer = await readFile(
    join(process.cwd(), "public/images/profile-black.jpg")
  );
  const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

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
          {/* Left: Purple Neobrutalism Portrait Card */}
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
              alt={rateCardData.creatorName}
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
              {rateCardData.location}
            </div>
          </div>

          {/* Right: Info & Verified Insight Metrics */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  backgroundColor: "#ffdb58",
                  border: "3px solid #000000",
                  borderRadius: "12px",
                  padding: "8px 16px",
                  fontSize: "18px",
                  fontWeight: 900,
                  color: "#000000",
                  boxShadow: "4px 4px 0px #000000",
                }}
              >
                MEDIA KIT &amp; RATE CARD {rateCardData.year}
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
                {rateCardData.creatorName}
              </div>

              <div
                style={{
                  display: "flex",
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#1f2937",
                }}
              >
                {rateCardData.creatorRole} ({rateCardData.handle})
              </div>
            </div>

            {/* 3 Stat Boxes */}
            <div style={{ display: "flex", gap: "16px" }}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#faf8ff",
                  border: "3px solid #000000",
                  borderRadius: "16px",
                  padding: "16px",
                  boxShadow: "4px 4px 0px #000000",
                }}
              >
                <div style={{ display: "flex", fontSize: "38px", fontWeight: 900, color: "#000000" }}>
                  3.320+
                </div>
                <div style={{ display: "flex", fontSize: "16px", fontWeight: 700, color: "#111827" }}>
                  Followers Lokal
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#ffdb58",
                  border: "3px solid #000000",
                  borderRadius: "16px",
                  padding: "16px",
                  boxShadow: "4px 4px 0px #000000",
                }}
              >
                <div style={{ display: "flex", fontSize: "38px", fontWeight: 900, color: "#000000" }}>
                  2.8M+
                </div>
                <div style={{ display: "flex", fontSize: "16px", fontWeight: 700, color: "#000000" }}>
                  Top Viral Reels
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#a3e635",
                  border: "3px solid #000000",
                  borderRadius: "16px",
                  padding: "16px",
                  boxShadow: "4px 4px 0px #000000",
                }}
              >
                <div style={{ display: "flex", fontSize: "38px", fontWeight: 900, color: "#000000" }}>
                  203K+
                </div>
                <div style={{ display: "flex", fontSize: "16px", fontWeight: 700, color: "#000000" }}>
                  TikTok FYP Views
                </div>
              </div>
            </div>

            {/* Bottom Black Strip */}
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
              <span>portofolio-yuliagus.vercel.app/rate-card</span>
              <span style={{ color: "#a3e635" }}>Free Mirroring TikTok</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
