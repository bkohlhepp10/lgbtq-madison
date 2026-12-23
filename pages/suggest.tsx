import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { NEEDS, placeById } from "../data/places";

const EMPTY = { name: "", category: "", description: "", link: "", reason: "", website: "" };

export default function Suggest() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const fix = typeof router.query.fix === "string" ? placeById(router.query.fix) : undefined;

  useEffect(() => {
    setForm(fix ? { ...EMPTY, name: fix.name, category: "Correction" } : EMPTY);
    setState("idle");
  }, [fix]);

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
    <Layout title="Suggest a place | The Pride Guide" description="Add a place to The Pride Guide or fix a listing." feedback={false}>
      <div className="band n-food"><div className="page"><h1>{fix ? `Fix ${fix.name}` : "Suggest a place"}</h1></div></div>
      <div className="page">
        {state === "done" ? (
          <div role="status">
            <p className="lead">Got it, thank you. It'll be checked before it goes on the guide.</p>
            <button className="solid" onClick={() => { router.replace("/suggest"); setState("idle"); }}>Suggest another place</button>
          </div>
        ) : (
          <form onSubmit={submit} className="form">
            <label>Name of the place or group
              <input name="name" value={form.name} onChange={set} required maxLength={120} />
            </label>
            {!fix && (
              <label>What is it for?
                <select name="category" value={form.category} onChange={set} required>
                  <option value="">Choose one</option>
                  {NEEDS.map((n) => <option key={n.id}>{n.short}</option>)}
                  <option>Something else</option>
                </select>
              </label>
            )}
            <label>{fix ? "What's wrong, and what should it say?" : "Why is it good for LGBTQ+ people?"}
              <textarea name="reason" value={form.reason} onChange={set} required maxLength={1000} rows={4} />
            </label>
            <label>Website or link <small>Optional, but it helps us check</small>
              <input name="link" value={form.link} onChange={set} maxLength={400} inputMode="url" />
            </label>
            {!fix && (
              <label>Anything else? <small>Optional</small>
                <textarea name="description" value={form.description} onChange={set} maxLength={1000} rows={3} />
              </label>
            )}
            <label className="trap" aria-hidden="true">Leave this empty
              <input name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" />
            </label>
            {state === "error" && (
              <p className="notice" role="alert">
                This didn't go through, and what you wrote is still here. Try again in a minute, or{" "}
                <a href={`https://github.com/bkohlhepp10/lgbtq-madison/issues/new?title=${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.reason)}`} target="_blank" rel="noopener noreferrer">
                  post it on GitHub
                </a>
                , where your account name will be public.
              </p>
            )}
            <button className="solid" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : fix ? "Send correction" : "Send suggestion"}
            </button>
            <p className="proof">We don't ask who you are. Please don't include anyone's private information.</p>
          </form>
        )}
      </div>
    </Layout>
  );
}
