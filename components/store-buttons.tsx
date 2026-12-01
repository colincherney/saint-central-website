import { site } from "@/lib/site";

/** Download buttons for both stores. Google Play shows as "coming soon" until site.playStoreUrl is set. */
export function StoreButtons() {
  return (
    <>
      <a className="button button-primary" href={site.appStoreUrl ?? "/#support"}>Download for iPhone<span aria-hidden="true">↗</span></a>
      {site.playStoreUrl
        ? <a className="button button-secondary" href={site.playStoreUrl}>Download for Android<span aria-hidden="true">↗</span></a>
        : <span className="button button-soon">Android: coming soon to Google Play</span>}
    </>
  );
}
