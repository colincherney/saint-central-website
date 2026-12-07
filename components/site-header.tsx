import { Candle } from "./candle";
import { Glyph } from "./glyph";

/** The running head. Pass home="/" on pages other than the one-page home so section links lead back to it. */
export function SiteHeader({ home = "" }: { home?: "" | "/" }) {
  return (
    <header className="running-head">
      <div className="leaf running-head-inner">
        <div className="text running-head-main">
          <a className="brand" href={home || "#"} aria-label="Saint Central home"><Candle /><span>Saint Central</span></a>
          <nav aria-label="Main navigation"><a href={`${home}#app`}>The app</a><a href={`${home}#pals`}>Prayer Pals</a><a href={`${home}#support`}>Support</a><a className="nav-privacy" href={`${home}#privacy`}>Privacy</a></nav>
        </div>
        <div className="gloss running-head-aside"><a className="head-download" href={`${home}#download`}>Get the app<Glyph name="arrow-down" /></a></div>
      </div>
    </header>
  );
}
