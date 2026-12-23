import { BandArt } from "../components/Isthmus";
import { useT } from "../lib/i18n";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { NEEDS, placeById } from "../data/places";
import { TOUR } from "../data/tour";

const PERSON = { id: "person", title: "" };
const EMPTY = { name: "", category: "", description: "", link: "", reason: "", website: "" };

export default function Suggest() {
  const t = useT();
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const fix = typeof router.query.fix === "string" ? placeById(router.query.fix) : undefined;

  const memory = router.query.memory === "person" ? PERSON : TOUR.find((s) => s.id === router.query.memory);
  const plain = !fix && !memory;

  useEffect(() => {
    setForm(fix ? { ...EMPTY, name: fix.name, category: "Correction" } : memory ? { ...EMPTY, name: memory.title && t(memory.title), category: "Memory" } : EMPTY);
    setState("idle");
  }, [fix, memory]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "suggestion", ...form }),
      });
      if (!r.ok) throw new Error();
      setState("done");
      setForm(EMPTY);
    } catch {
      setState("error");
    }
  };

  return (
    <Layout title={t("Suggest a place | The Pride Guide")} description={t("Add a place to The Pride Guide or fix a listing.")} feedback={false}>
      <div className="band n-food"><BandArt /><div className="page"><h1>{fix ? t("Fix {name}", { name: fix.name }) : memory ? t("Share a memory") : t("Suggest a place")}</h1></div></div>
      <div className="page">
        {state === "done" ? (
          <div role="status">
            <p className="lead">{t("Got it, thank you. It'll be read before it goes on the guide.")}</p>
            <button className="solid" onClick={() => { router.replace("/suggest"); setState("idle"); }}>{t("Suggest another place")}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="form">
            <label>{memory?.id === "person" ? t("Name of the person") : t("Name of the place or group")}<input name="name" value={form.name} onChange={set} required maxLength={120} />
            </label>
            {plain && (
              <label>{t("What is it for?")}<select name="category" value={form.category} onChange={set} required>
                  <option value="">{t("Choose one")}</option>
                  {NEEDS.map((n) => <option key={n.id} value={n.short}>{t(n.short)}</option>)}
                  <option value="Something else">{t("Something else")}</option>
                </select>
              </label>
            )}
            <label>{memory ? (memory.id === "person" ? t("Why do they matter?") : t("What do you remember?")) : fix ? t("What's wrong, and what should it say?") : t("Why is it good for LGBTQ+ people?")}
              <textarea name="reason" value={form.reason} onChange={set} required maxLength={1000} rows={4} />
            </label>
            {memory ? (
              <label>{t("How should we credit you?")}{" "}<small>{t("Optional. A first name or \"anonymous\" is fine, and you can add an email if we may ask you more.")}</small>
                <input name="link" value={form.link} onChange={set} maxLength={400} />
              </label>
            ) : (
              <label>{t("Website or link")}{" "}<small>{t("Optional, but it helps us check")}</small>
                <input name="link" value={form.link} onChange={set} maxLength={400} inputMode="url" />
              </label>
            )}
            {plain && (
              <label>{t("Anything else?")}{" "}<small>{t("Optional")}</small>
                <textarea name="description" value={form.description} onChange={set} maxLength={1000} rows={3} />
              </label>
            )}
            <label className="trap" aria-hidden="true">{t("Leave this empty")}<input name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" />
            </label>
            {state === "error" && (
              <p className="notice" role="alert">{t("This didn't go through, and what you wrote is still here. Try again in a minute, or")}{" "}
                <a href={`https://github.com/bkohlhepp10/lgbtq-madison/issues/new?title=${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.reason)}`} target="_blank" rel="noopener noreferrer">{t("post it on GitHub")}</a>{t(", where your account name will be public.")}</p>
            )}
            <button className="solid" disabled={state === "sending"}>
              {state === "sending" ? t("Sending…") : memory ? t("Send memory") : fix ? t("Send correction") : t("Send suggestion")}
            </button>
            <p className="proof">{memory ? t("By sending this, you agree that we can publish it in this guide, lightly edited. Please don't name anyone who isn't publicly out.") : t("We don't ask who you are. Please don't include anyone's private information.")}</p>
          </form>
        )}
      </div>
    </Layout>
  );
}
