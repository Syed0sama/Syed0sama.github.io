import { useState } from "react";
import type { FormEvent } from "react";

// https://web3forms.com par apni email daal ke free access key lo aur yahan paste karo
const ACCESS_KEY = "e3bc4a31-62f1-4814-a673-5b83d361a854";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-lg border border-[var(--line)] bg-transparent px-4 py-3 text-sm text-ink placeholder:text-mute outline-none transition-colors focus:border-[var(--accent)]";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from portfolio");
    data.append("from_name", "Portfolio Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="panel p-6 sm:p-8">
        <div className="scan-overlay" aria-hidden />
        <p className="label-mono">Contact</p>
        <h2 className="page-title mt-2">Get In Touch</h2>
        <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-mute">
          Have a project, an idea, or just want to say hi? Send me a message and I'll get back to you soon.
        </p>

        <form onSubmit={onSubmit} className="mt-8 grid max-w-2xl gap-4">
          {/* spam honeypot */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              aria-label="Your name"
              className={fieldClass}
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your email"
              aria-label="Your email"
              className={fieldClass}
            />
          </div>

          <textarea
            name="message"
            required
            rows={6}
            placeholder="Your message"
            aria-label="Your message"
            className={`${fieldClass} resize-y`}
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <span className="font-mono text-xs text-signal" role="status">
                Message sent. Thanks, I'll reply soon!
              </span>
            )}
            {status === "error" && (
              <span className="font-mono text-xs text-red-400" role="alert">
                Something went wrong. Please try again or email me directly.
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}