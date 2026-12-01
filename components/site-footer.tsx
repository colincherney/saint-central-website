import Image from "next/image";
import { site } from "@/lib/site";

/** Pass home="/" on pages other than the one-page home so section links lead back to it. */
export function SiteFooter({ home = "" }: { home?: "" | "/" }) {
  return (
    <footer className="footer section-shell">
      <div><a className="brand footer-brand" href={home || "#"}><Image src="/app-icon.png" alt="" width={30} height={30} /><span>Saint Central</span></a><p>© {new Date().getUTCFullYear()} {site.company}</p></div>
      <nav aria-label="Legal and support"><a href={`${home}#privacy`}>Privacy policy</a><a href={`${home}#content-policy`}>Content policy</a><a href={`${home}#child-safety`}>Child safety</a><a href={`${home}#terms`}>Terms</a><a href={`${home}#eula`}>EULA</a><a href={`${home}#support`}>Support</a><a href="/delete-account">Delete account</a></nav>
      <a className="back-top" href="#">Back to top ↑</a>
    </footer>
  );
}
