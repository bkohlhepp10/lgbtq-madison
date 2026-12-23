import { useT } from "../lib/i18n";
import { useEffect, useState } from "react";

// Off until someone asks for it, because it leaves a copy of the guide on the device.
export default function Offline() {
  const t = useT();
  const [state, setState] = useState<"no" | "off" | "busy" | "on" | "error">("no");
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.getRegistration().then((r) => setState(r ? "on" : "off")).catch(() => {});
  }, []);
  const on = async () => {
    setState("busy");
    try {
      await navigator.serviceWorker.register("/sw.js");
      const ready = await navigator.serviceWorker.ready;
      const urls = performance.getEntriesByType("resource").map((e) => e.name).filter((u) => u.startsWith(location.origin + "/_next/"));
      await new Promise<void>((ok, no) => {
        const c = new MessageChannel();
        c.port1.onmessage = (e) => (e.data === "ok" ? ok() : no());
        ready.active!.postMessage({ save: urls }, [c.port2]);
        setTimeout(no, 30000);
      });
      setState("on");
    } catch {
      setState("error");
    }
  };
  const off = async () => {
    const r = await navigator.serviceWorker.getRegistration();
    await r?.unregister();
    for (const k of await caches.keys()) if (k.startsWith("pride-guide")) await caches.delete(k);
    setState("off");
  };
  if (state === "no") return null;
  return (
    <div className="banner" role="status">
      {state === "on" ? (
        <p>{t("This guide is saved on your device, without the map pictures.")}{" "}<button className="link" onClick={off}>{t("Remove it")}</button></p>
      ) : (
        <p>
          {state === "error" ? t("That didn't work. Check your connection. ") : t("Going somewhere without service? ")}
          <button className="link" disabled={state === "busy"} onClick={on}>{state === "busy" ? t("Saving…") : t("Save this guide for offline")}</button>{t(". It leaves a copy on this device, so skip it if someone else uses your phone.")}</p>
      )}
    </div>
  );
}
