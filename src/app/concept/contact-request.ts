import { contact } from "../data/site-content.json";

export type ContactPayload = {
  name: string;
  email: string;
  projectType: string;
  brief: string;
  website: string;
  captchaToken: string;
};

// Web3Forms' shared hCaptcha site key for free-plan forms
// (docs.web3forms.com, Spam protection > hCaptcha). Web3Forms checks the
// token once hCaptcha is switched on for the form in its dashboard.
export const WEB3FORMS_HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

export type ContactTransport = "client" | "server";

// A request that hangs longer than this ends in an error, not "Sending..." for ever.
export const CONTACT_TIMEOUT_MS = 15000;
export const MAX_NAME_LENGTH = 200;
export const MAX_BRIEF_LENGTH = 5000;

// Newlines in a subject could smuggle extra mail headers.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export function createContactRequest(
  transport: ContactTransport,
  publicAccessKey: string | undefined,
  payload: ContactPayload,
): { url: string; init: RequestInit } {
  const { name, email, projectType, brief, website, captchaToken } = payload;

  if (transport === "client") {
    if (!publicAccessKey) {
      throw new Error(contact.form.errors.unconfigured);
    }

    return {
      url: "https://api.web3forms.com/submit",
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(CONTACT_TIMEOUT_MS),
        body: JSON.stringify({
          access_key: publicAccessKey,
          name,
          email,
          subject: `Portfolio enquiry from ${oneLine(name)}${projectType ? ` - ${oneLine(projectType)}` : ""}`,
          message: `Role or project: ${projectType || "-"}\n\n${brief}`,
          botcheck: website || undefined,
          "h-captcha-response": captchaToken,
        }),
      },
    };
  }

  return {
    url: "/api/contact",
    init: {
      method: "POST",
      signal: AbortSignal.timeout(CONTACT_TIMEOUT_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  };
}

// A build without the key (the redesign builds in its own Vercel project)
// asks the main site for its public Web3Forms key instead of copying it.
export async function resolvePublicAccessKey(
  transport: ContactTransport,
  builtInKey: string | undefined,
  fetchKey: typeof fetch = fetch,
): Promise<string | undefined> {
  if (transport !== "client" || builtInKey) return builtInKey;

  try {
    const res = await fetchKey("/api/contact-key", { headers: { Accept: "application/json" } });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { accessKey?: unknown };
    return typeof data.accessKey === "string" && data.accessKey ? data.accessKey : undefined;
  } catch {
    return undefined;
  }
}
