import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/*
 * Share image (Figma Foundations → "Share image · 1200×630 (template)", 443:7578).
 * Eyebrow, title and italic tagline on cream; the page's hero photo in a taped frame on
 * a lilac panel. Pages without a photo keep the lilac panel only. Rendered at build time.
 */

export const shareSize = { width: 1200, height: 630 };
export const shareContentType = "image/png";

const INK = "#1e2033";
const RUST = "#6b2f22";

const read = (...p: string[]) => readFile(path.join(process.cwd(), ...p));
const font = (file: string) => read("src/components/site/og/fonts", file);

export type ShareCard = {
  eyebrow: string;
  title: string;
  tagline?: string;
  /** File in public/site/og/ (468×748 JPEG). */
  photo?: string;
  /** Long titles drop from 76px so they stay on two lines. */
  titleSize?: number;
};

export async function shareImage({ eyebrow, title, tagline, photo, titleSize = 76 }: ShareCard) {
  const [serif, serifItalic, sansBold, sansSemi, photoData] = await Promise.all([
    font("newsreader-latin-600-normal.woff"),
    font("newsreader-latin-600-italic.woff"),
    font("manrope-latin-700-normal.woff"),
    font("manrope-latin-600-normal.woff"),
    photo ? read("public/site/og", photo) : null,
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#fbf6ee",
        color: INK,
      }}
    >
      {/* Lilac panel with the photo frame */}
      <div
        style={{
          position: "absolute",
          left: 800,
          top: 0,
          width: 400,
          height: 630,
          background: "#e9e2f2",
        }}
      />
      {photoData && (
        <div
          style={{
            position: "absolute",
            left: 864,
            top: 126,
            width: 250,
            height: 390,
            display: "flex",
            padding: 8,
            background: "#fffefa",
            borderRadius: 16,
            boxShadow: "0 10px 22px rgba(26,26,64,0.12)",
            transform: "rotate(3deg)",
          }}
        >
          <img
            src={`data:image/jpeg;base64,${photoData.toString("base64")}`}
            width={234}
            height={374}
            style={{ borderRadius: 10, objectFit: "cover" }}
            alt=""
          />
        </div>
      )}
      {photoData && (
        <div
          style={{
            position: "absolute",
            left: 936,
            top: 92,
            width: 120,
            height: 34,
            background: "#faedc7",
            opacity: 0.9,
            transform: "rotate(-4deg)",
          }}
        />
      )}

      {/* Copy */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 64,
          fontFamily: "Newsreader",
          fontSize: 30,
        }}
      >
        Otaku Solutions
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 170,
          bottom: 120,
          width: 660,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: "Manrope",
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 1.28,
            color: RUST,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: "Newsreader",
            fontSize: titleSize,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        {tagline && (
          <div
            style={{
              fontFamily: "Newsreader",
              fontStyle: "italic",
              fontSize: 32,
              lineHeight: 1.3,
              color: RUST,
              marginTop: 6,
            }}
          >
            {tagline}
          </div>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 540,
          fontFamily: "Manrope",
          fontWeight: 600,
          fontSize: 18,
          color: "#737585",
        }}
      >
        otakusolutions.io
      </div>
    </div>,
    {
      ...shareSize,
      fonts: [
        { name: "Newsreader", data: serif, weight: 600, style: "normal" },
        { name: "Newsreader", data: serifItalic, weight: 600, style: "italic" },
        { name: "Manrope", data: sansBold, weight: 700, style: "normal" },
        { name: "Manrope", data: sansSemi, weight: 600, style: "normal" },
      ],
    }
  );
}
