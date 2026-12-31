import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export const alt = `${SITE.fullName} — ${SITE.tagline}`;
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
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#17120f",
          color: "#faf5eb",
          padding: "56px 64px",
          border: "14px solid #2b211a",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(200, 169, 110, 0.45)",
            paddingBottom: "22px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#c8a96e",
            }}
          >
            Forno a Legna · Est. {SITE.foundedYear}
          </span>
          <span
            style={{
              fontSize: 20,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#e28569",
            }}
          >
            {SITE.hours.summary}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "0.06em",
              lineHeight: 1.05,
              color: "#faf5eb",
            }}
          >
            LUCOLI
          </div>
          <div
            style={{
              fontSize: 38,
              fontStyle: "italic",
              color: "#e28569",
              lineHeight: 1.2,
            }}
          >
            Wood-Fired Brick Oven Pizza in Red Hook, NY
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#d6cbbd",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Paper-thin crusts, daily hand-pressed mozzarella, slow-roasted
            tomato sauce, signature folded Lucolis &amp; dedicated vegan tahini
            pies.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(200, 169, 110, 0.45)",
            paddingTop: "22px",
            fontSize: 22,
            color: "#c8a96e",
          }}
        >
          <span>{SITE.address.full}</span>
          <span>Call {SITE.phone.display}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
