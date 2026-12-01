function httpsUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@saint-central.com";

export const site = {
  name: "Saint Central",
  company: "Saint Central LLC",
  description: "A quiet place for anonymous prayer, words of encouragement, and a little hope. Share what’s on your heart with Saint Central.",
  supportEmail: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
  appStoreUrl: httpsUrl(process.env.NEXT_PUBLIC_APP_STORE_URL || "https://apps.apple.com/tr/app/saint-central/id6742437524"),
  // Until this is set, the site shows "Android coming soon". Once the Play listing is public, set it to
  // https://play.google.com/store/apps/details?id=com.saintcentral.app (here or in NEXT_PUBLIC_PLAY_STORE_URL).
  playStoreUrl: httpsUrl(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
  url: httpsUrl(process.env.NEXT_PUBLIC_SITE_URL),
  appleEula: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  updated: "November 30, 2026",
  communityUpdated: "November 30, 2026",
  termsUpdated: "November 30, 2026",
  childSafetyUpdated: "November 30, 2026",
  deletionUpdated: "November 30, 2026"
};

export const storeHelp = {
  appleSubscriptions: "https://support.apple.com/en-us/118428",
  appleRefunds: "https://support.apple.com/en-us/118223",
  playSubscriptions: "https://support.google.com/googleplay/answer/7018481",
  playRefunds: "https://support.google.com/googleplay/answer/2479637"
};

export function supportLink(subject: string, body?: string) {
  if (!site.supportEmail) return undefined;
  const query = `subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  return `mailto:${site.supportEmail}?${query}`;
}
