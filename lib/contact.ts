export type ContactData = {
  name: string;
  email: string;
  company: string;
  industry: string;
  teamSize: string;
  users: string;
  message: string;
  website: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};
export function validateContact(body: unknown): {
  data: ContactData;
  error?: never;
} | {
  error: string;
  data?: never;
} {
  if (!body || typeof body !== "object" || Array.isArray(body))
    return { error: "Please send a valid enquiry." };
  const raw = body as Record<string, unknown>;
  const limits: Record<keyof ContactData, number> = { name: 120, email: 200, company: 160, industry: 120, teamSize: 60, users: 20, message: 3000, website: 200, utm_source: 120, utm_medium: 120, utm_campaign: 120 };
  const data = {} as ContactData;
  for (const key of Object.keys(limits) as (keyof ContactData)[]) {
    const value = raw[key];
    if (value !== undefined && typeof value !== "string")
      return { error: "Please check the enquiry fields and try again." };
    const text = (value as string | undefined)?.trim() || "";
    if (text.length > limits[key])
      return { error: "One of the fields is too long. Please shorten it and try again." };
    data[key] = text;
  }
  if (data.website)
    return { data };
  if (!data.name || !data.company || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return { error: "Please enter your name, business, a valid email address and a message." };
  if (/[\r\n]/.test(data.name + data.email + data.company))
    return { error: "Please remove line breaks from the contact fields." };
  if (data.users && (!/^\d+$/.test(data.users) || Number(data.users) < 1 || Number(data.users) > 100000))
    return { error: "Please enter a valid number of system users." };
  return { data };
}
