import { useEffect, useRef, useState, type FormEvent } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { contact, profile, shared } from "../data/site-content.json";
import {
  MAX_BRIEF_LENGTH,
  MAX_NAME_LENGTH,
  WEB3FORMS_HCAPTCHA_SITEKEY,
  createContactRequest,
  resolvePublicAccessKey,
  type ContactTransport,
} from "./contact-request";

type Status = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full rounded-control border border-foreground/55 bg-card px-4 py-3 text-sm text-foreground transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const labelClasses =
  "mb-2 block label-mono text-muted-foreground";
const { form } = contact;

export function ContactFoot() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [brief, setBrief] = useState("");
  const [website, setWebsite] = useState(""); // honeypot - must stay empty
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef<HCaptcha>(null);
  // hCaptcha's script is about 230 KB, so the widget mounts only when the
  // contact section comes within a couple of screens of the viewport.
  const sectionRef = useRef<HTMLElement>(null);
  const [captchaNear, setCaptchaNear] = useState(false);
  // The form is in the built HTML. Until this script runs, sending it would
  // put the visitor's details in the address bar, so it cannot be used yet.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setCaptchaNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCaptchaNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!captchaToken) {
      setErrorMsg(form.errors.captcha);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      const transport = (import.meta.env.VITE_CONTACT_TRANSPORT ?? "client") as ContactTransport;
      const publicAccessKey = await resolvePublicAccessKey(
        transport,
        import.meta.env.VITE_EMAIL_ACCESS_KEY as string | undefined,
      );
      const request = createContactRequest(transport, publicAccessKey, {
        name,
        email,
        projectType,
        brief,
        website,
        captchaToken,
      });
      // A token is single-use, so every attempt needs a fresh solve.
      captchaRef.current?.resetCaptcha();
      setCaptchaToken("");
      const res = await fetch(request.url, request.init);

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setProjectType("");
        setBrief("");
        setWebsite("");
      } else {
        setErrorMsg(data.message ?? form.errors.submission);
        setStatus("error");
      }
    } catch (error) {
      setErrorMsg(
        error instanceof Error && error.message === form.errors.unconfigured
          ? error.message
          : error instanceof DOMException && error.name === "TimeoutError"
            ? form.errors.timeout
            : form.errors.network,
      );
      setStatus("error");
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="scroll-mt-20 bg-linen">
      <div className="page-frame pb-8 pt-[clamp(4.5rem,7.5vw,7rem)]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div className="min-w-0">
            <HomeSectionTitle title={contact.headline + contact.headlinePunctuation} className="mb-4" />
            <div data-home-entry className="entry-detail contact-invite">
              <img src="/profile-photo.webp" width={800} height={947} alt={contact.portraitAlt} loading="lazy" decoding="async" />
              <p className="text-base leading-relaxed text-muted-foreground">{contact.introduction}</p>
            </div>
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            {status === "success" ? (
              <div role="status" className="page-intro flex h-full flex-col justify-center rounded-panel border border-border bg-card p-8">
                <div className="mb-2 label-mono text-accent">
                  {contact.success.heading}
                </div>
                <p className="headline-font text-2xl text-foreground">
                  {contact.success.message}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {contact.success.replyHint}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="-mb-3.5 mt-2.5 inline-flex min-h-11 w-fit items-center label-mono text-muted-foreground underline underline-offset-4 transition-colors hover:text-accent"
                >
                  {contact.success.sendAnother}
                </button>
              </div>
            ) : (
              <form inert={!ready} onSubmit={handleSubmit} onFocus={() => setCaptchaNear(true)} className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className={labelClasses}>{form.name}</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={MAX_NAME_LENGTH}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClasses}
                  />
                </label>
                <label className="block">
                  <span className={labelClasses}>{form.email}</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClasses}
                  />
                </label>
                <label className="block md:col-span-2">
                  <span className={labelClasses}>{form.projectType}</span>
                  <input
                    type="text"
                    name="projectType"
                    placeholder={form.projectPlaceholder}
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={`${inputClasses} placeholder:text-muted-foreground`}
                  />
                </label>
                <label className="block md:col-span-2">
                  <span className={labelClasses}>{form.message}</span>
                  <textarea
                    name="brief"
                    rows={5}
                    required
                    maxLength={MAX_BRIEF_LENGTH}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    className={`${inputClasses} resize-none`}
                  />
                </label>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="min-h-[78px] max-[359px]:-mx-[16px] md:col-span-2">
                  {captchaNear && (
                    <HCaptcha
                      ref={captchaRef}
                      sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
                      reCaptchaCompat={false}
                      onVerify={setCaptchaToken}
                      onExpire={() => setCaptchaToken("")}
                      onError={() => setCaptchaToken("")}
                    />
                  )}
                </div>

                <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <span className="meta-mono text-muted-foreground">
                    {status === "error" && <span role="alert" className="text-accent">{errorMsg}</span>}
                  </span>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="action-primary disabled:opacity-50"
                  >
                    {status === "sending" ? form.sending : form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-start-1 lg:row-start-2">
            <a
              href="/cv"
              className="action-secondary"
            >
              {contact.cvButton} <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
              {[
                { label: shared.linkedin, href: profile.linkedinUrl },
                { label: shared.github, href: profile.githubUrl },
                // Dribbble is hidden until the profile is updated. To show
                // it again: { label: shared.dribbble, href: profile.dribbbleUrl }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 meta-mono text-muted-foreground transition-colors hover:text-accent"
                >
                  {link.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col justify-between gap-3 border-t border-border pt-6 pb-2 meta-mono text-muted-foreground md:flex-row">
          <span>{contact.footer.copyright}</span>
          <span>{contact.footer.buildCredit}</span>
        </footer>
      </div>
    </section>
  );
}
