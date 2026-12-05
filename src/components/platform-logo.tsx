import type { AiPlatform } from "@/lib/ai-platforms";

/**
 * An AI app's mark on a white tile, or its initial in its brand color when we have no mark
 * we may use (see the note at the top of src/content/ai-platforms/registry.mjs).
 */
export function PlatformLogo({ platform, size = 48 }: { platform: AiPlatform; size?: number }) {
  const inner = Math.round(size * 0.55);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-white shadow-sm"
      style={{ width: size, height: size }}
    >
      {platform.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={platform.logo} alt={`${platform.name} logo`} width={inner} height={inner} style={{ width: inner, height: inner }} />
      ) : (
        <span aria-hidden className="font-semibold" style={{ color: platform.color, fontSize: Math.round(size * 0.42) }}>
          {platform.name.charAt(0)}
        </span>
      )}
    </span>
  );
}

/** AerScheduler's own mark, for the "AerScheduler + Claude" pairing. */
export function AerSchedulerTile({ size = 48 }: { size?: number }) {
  const inner = Math.round(size * 0.6);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-white shadow-sm"
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-white.png" alt="AerScheduler logo" width={inner} height={inner} style={{ width: inner, height: inner }} />
    </span>
  );
}
