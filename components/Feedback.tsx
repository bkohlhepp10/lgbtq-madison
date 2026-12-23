import { useT } from "../lib/i18n";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type State = "ask" | "sending" | "done" | "error";

export default function Feedback() {
  const t = useT();
  const { asPath } = useRouter();
  const [state, setState] = useState<State>("ask");
  const path = asPath.split("?")[0];
  useEffect(() => setState("ask"), [path]);

  const send = async (answer: "yes" | "no") => {
    setState("sending");
    try {
      const r = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "feedback", answer, page: path }),
      });
      setState(r.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <section className="feedback" aria-live="polite">
      {state === "done" ? (
        <p>{t("Thanks. That helps us decide what to fix next.")}</p>
      ) : state === "error" ? (
        <p>{t("Your answer didn't go through.")}{" "}<button className="link" onClick={() => setState("ask")}>{t("Try again")}</button></p>
      ) : (
        <>
          <p>{t("Did this page help you?")}</p>
          <button disabled={state === "sending"} onClick={() => send("yes")}>{t("Yes")}</button>
          <button disabled={state === "sending"} onClick={() => send("no")}>{t("Not really")}</button>
        </>
      )}
    </section>
  );
}
