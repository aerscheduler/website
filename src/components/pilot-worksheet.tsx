"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

export function PilotWorksheet({
  mode,
  title,
}: {
  mode: string;
  title: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [height, setHeight] = useState(340);
  useEffect(() => {
    function receive(message: MessageEvent) {
      if (
        !ref.current ||
        message.source !== ref.current.contentWindow ||
        message.origin !== "null"
      )
        return;
      const data = message.data;
      if (Number.isFinite(data?.height))
        setHeight(Math.max(120, Math.min(3000, Math.ceil(data.height) + 2)));
      // Never forward raw messages or file contents to the marketing SDK.
      if (
        ["sample", "analyzed", "print", "download", "calculated"].includes(
          data?.event,
        )
      )
        track("pilot_tool_used", { tool: mode, action: data.event });
    }
    window.addEventListener("message", receive);
    setReady(true);
    return () => window.removeEventListener("message", receive);
  }, [mode]);
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <noscript>
        Enable JavaScript to use this worksheet in your browser.
      </noscript>
      {ready && (
        <iframe
          ref={ref}
          title={title}
          className="block w-full"
          height={height}
          sandbox="allow-scripts allow-modals allow-downloads"
          referrerPolicy="no-referrer"
          src={"/pilot-tools.html#" + mode}
        />
      )}
    </div>
  );
}
