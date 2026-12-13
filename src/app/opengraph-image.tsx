import { ImageResponse } from "next/og";
import { PRICE_PER_AIRCRAFT, TRIAL_DAYS } from "@/lib/site";

export const runtime = "edge";
export const alt =
  "AerScheduler - aircraft scheduling, rental billing, and flight school management software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f4ef",
          padding: "64px 72px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          border: "1px solid rgba(20, 20, 19, 0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: "#141413",
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                background: "#141413",
                color: "#f6f4ef",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              A
            </div>
            AerScheduler
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              background: "#141413",
              color: "#f6f4ef",
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            ${PRICE_PER_AIRCRAFT}/aircraft/mo · {TRIAL_DAYS}-day free trial
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#141413",
              fontSize: 70,
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
              maxWidth: 960,
            }}
          >
            The command deck for your aircraft and flight school.
          </div>
          <div
            style={{
              color: "#57534e",
              fontSize: 27,
              lineHeight: 1.38,
              maxWidth: 880,
            }}
          >
            Scheduling, wet and dry Hobbs billing, maintenance tracking, and pilot
            records for flight schools, flying clubs, private aircraft owners, and
            maintenance shops.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(20, 20, 19, 0.12)",
            paddingTop: 22,
            color: "#78716c",
            fontSize: 22,
            fontWeight: 500,
          }}
        >
          <span>aerscheduler.com</span>
          <span>Web · iOS · Android · Unlimited users</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
