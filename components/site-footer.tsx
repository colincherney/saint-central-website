import { Candle } from "./candle";
import { Glyph } from "./glyph";
import { site } from "@/lib/site";

/** The colophon. Pass home="/" on pages other than the one-page home so section links lead back to it. */
export function SiteFooter({ home = "" }: { home?: "" | "/" }) {
  return (
    <footer className="colophon">
      <div className="leaf colophon-inner">
        <div className="text colophon-main">
          <a className="brand" href={home || "#"}><Candle /><span>Saint Central</span></a>
          <nav aria-label="Legal and support"><a href={`${home}#privacy`}>Privacy policy</a><a href={`${home}#content-policy`}>Content policy</a><a href={`${home}#child-safety`}>Child safety</a><a href={`${home}#terms`}>Terms</a><a href={`${home}#eula`}>EULA</a><a href={`${home}#support`}>Support</a><a href="/delete-account">Delete account</a></nav>
        </div>
        <div className="gloss colophon-aside">
          <p>© {new Date().getUTCFullYear()} {site.company}</p>
          <p className="colophon-set">Set in Alegreya</p>
          <a className="back-top" href="#">Back to top<Glyph name="arrow-up" /></a>
        </div>
      </div>
    </footer>
  );
}
