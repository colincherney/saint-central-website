import { Glyph } from "./glyph";
import { site } from "@/lib/site";

/** Download buttons for both stores. Google Play shows as "coming soon" until site.playStoreUrl is set. */
export function StoreButtons() {
  return (
    <>
      <a className="button button-primary" href={site.appStoreUrl ?? "/#support"}>Download for iPhone<Glyph name="arrow-up-right" /></a>
      {site.playStoreUrl
        ? <a className="button button-secondary" href={site.playStoreUrl}>Download for Android<Glyph name="arrow-up-right" /></a>
        : <span className="button button-soon">Android: coming soon to Google Play</span>}
    </>
  );
}
