import { AppPreview } from "@/components/app-preview";
import { Candle } from "@/components/candle";
import { Companion } from "@/components/companion";
import { Feather } from "@/components/feather";
import { Glyph } from "@/components/glyph";
import { IlluminatedInitial } from "@/components/illuminated-initial";
import { Legal } from "@/components/legal";
import { LegalLinks } from "@/components/legal-links";
import { PrayerSlip } from "@/components/prayer-slip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreButtons } from "@/components/store-buttons";
import { site, storeHelp, supportLink } from "@/lib/site";

export default function Home() {
  return (
    <>
      <LegalLinks />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="sky" aria-hidden="true" />
      <SiteHeader />
      <main id="main">
        <section className="leaf incipit" aria-labelledby="hero-heading">
          <div className="text incipit-text">
            <h1 id="hero-heading">
              <span className="h1-line h1-first"><IlluminatedInitial /><span className="visually-hidden">A</span> little prayer</span>{" "}
              <span className="h1-line">goes a <span className="rubric">long way</span>.</span>
            </h1>
            <p className="lede incipit-lede">Share what’s on your heart. Lift someone else in prayer. Find a little light in the everyday.</p>
            <div className="actions"><StoreButtons /></div>
            <p className="incipit-note"><Glyph name="heart" />Anonymous prayer. Meaningful connection.</p>
          </div>
          <aside className="gloss incipit-gloss" aria-label="An example of praying for someone">
            <PrayerSlip />
            <div className="drollery"><Companion /><p>Pip, a little lamb, keeps you company.</p></div>
          </aside>
        </section>

        <section id="app" className="leaf marked app-section" aria-labelledby="app-heading">
          <div className="text">
            <div className="section-head">
              <h2 id="app-heading">A small moment.<br />A meaningful connection.</h2>
              <p className="lede">A place to pause, pray, and walk a little further together.</p>
            </div>
            <div className="app-body">
              <AppPreview />
              <ol className="litany">
                <li><h3>Bring what you carry.</h3><p>Share a prayer request anonymously and make room for encouragement from others.</p><span className="litany-note"><Glyph name="star" />A place to be heard</span></li>
                <li><h3>Be someone’s little light.</h3><p>Pray for others, leave a kind word, or gather your circle in a prayer group.</p><span className="litany-note"><Glyph name="star" />A little kindness goes a long way</span></li>
                <li><h3>Let your practice grow.</h3><p>Return to your prayers, reflect in your journal, and grow alongside a little companion.</p><span className="litany-note"><Glyph name="star" />One day, one prayer at a time</span></li>
              </ol>
            </div>
          </div>
          <aside className="gloss app-gloss"><p className="gloss-label">A little glimpse inside</p><p>The Pray screen in Saint Central: your Prayer Pal, your quests for the day, and three ways to pray.</p></aside>
        </section>

        <figure className="vault">
          <blockquote><p>“Where two or three gather, there am I.”</p></blockquote>
          <figcaption>Matthew 18:20</figcaption>
        </figure>

        <section id="pals" className="leaf marked pals-section" aria-labelledby="pals-heading">
          <div className="text">
            <div className="section-head">
              <h2 id="pals-heading">A little company.<br />A little encouragement.</h2>
              <p className="lede">Build a gentle rhythm of prayer with a companion by your side. As you show up, your little friend grows with you.</p>
            </div>
            <div className="bestiary">
              <article className="plate plate-pip">
                <div className="plate-arch"><Companion /></div>
                <div className="plate-caption"><h3>Pip</h3><p>A little lamb. A little light.</p><span className="plate-label">No. 001</span></div>
              </article>
              <article className="plate plate-feather">
                <div className="plate-arch"><Feather /></div>
                <div className="plate-caption"><h3>Feather</h3><p>Your little prayer companion.</p><span className="plate-label">A seasonal friend</span></div>
              </article>
            </div>
          </div>
          <aside className="gloss pals-gloss"><p className="gloss-label">Prayer Pals</p><p>Small moments. Room to grow.</p></aside>
        </section>

        <section id="support" className="leaf marked support-section" aria-labelledby="support-heading">
          <div className="text">
            <div className="section-head">
              <h2 id="support-heading">Need a<br />helping hand?</h2>
              <p className="lede">Questions, feedback, or something that needs a little care.</p>
            </div>
            <div className="faq-list">
              <details className="faq"><summary>How do I manage my subscription?<span className="expand-icon" aria-hidden="true" /></summary><div><p>On iPhone, open Settings → your name → Subscriptions → Saint Central. On Android, open the Google Play Store app → your profile icon → Payments &amp; subscriptions → Subscriptions → Saint Central. You can review your plan or cancel renewal there. Your current access continues through the paid period shown by the store.</p><div className="faq-links"><a href={storeHelp.appleSubscriptions} target="_blank" rel="noopener noreferrer">Apple subscription help<Glyph name="arrow-up-right" /></a><a href={storeHelp.playSubscriptions} target="_blank" rel="noopener noreferrer">Google Play subscription help<Glyph name="arrow-up-right" /></a></div></div></details>
              <details className="faq"><summary>How do I restore a purchase?<span className="expand-icon" aria-hidden="true" /></summary><div><p>On your phone, sign in to the Apple or Google account used for the original purchase, open the Saint Central Store, and tap Restore purchases. Sign in to your Saint Central account as well so your access can sync.</p><p>If access is still missing, email us with your app version and the product you purchased.</p></div></details>
              <details id="delete-account" className="faq"><summary>How do I delete my account and data?<span className="expand-icon" aria-hidden="true" /></summary><div><p>In Saint Central, go to Me → the Settings gear → Delete account. Follow the confirmation steps. If your account has an email address, enter the code sent to that address.</p><p>This permanently removes your account and associated prayers and notes. Cancel any active subscription separately through the App Store or Google Play. You can also request deletion by email without the app.</p><a href="/delete-account">Account deletion steps and details<Glyph name="arrow-up-right" /></a></div></details>
              <details className="faq"><summary>What can I post in Saint Central?<span className="expand-icon" aria-hidden="true" /></summary><div><p>Share honest prayers, updates, and kind encouragement, including difficult experiences and doubts. Keep private individuals anonymous and leave out identifying details, harmful instructions, harassment, explicit sexual content, and spam.</p><p>Our content policy explains posting limits, examples, and what to do if a submission is blocked.</p><a href="#content-policy">Read the content policy<Glyph name="arrow-up-right" /></a></div></details>
              <details className="faq"><summary>How do I report a problem or concern?<span className="expand-icon" aria-hidden="true" /></summary><div><p>To report a prayer or encouragement note, use Report on it in the app and choose a reason. Reports are anonymous, and the item is hidden for you right away.</p><p>For anything else, email support with a description and enough context to locate the issue. For a content concern, include when and where it appeared. Share only the personal information needed to investigate.</p><a href={supportLink("Saint Central content concern or review request") ?? "#support"}>Report content or request a moderation review<Glyph name="arrow-up-right" /></a><p>For purchase refunds, submit a request to the store you bought from.</p><div className="faq-links"><a href={storeHelp.appleRefunds} target="_blank" rel="noopener noreferrer">Apple refund help<Glyph name="arrow-up-right" /></a><a href={storeHelp.playRefunds} target="_blank" rel="noopener noreferrer">Google Play refund help<Glyph name="arrow-up-right" /></a></div></div></details>
            </div>
          </div>
          <aside className="gloss support-gloss">
            <p className="gloss-label">Write to us</p>
            <a className="support-email" href={supportLink("Saint Central support") ?? "#support"}>{site.supportEmail ?? "Contact support"}<Glyph name="arrow-up-right" /></a>
            <p>For app issues, include your device model, app version, and what happened.</p>
            <div className="drollery"><Feather /><p>Feather, a seasonal friend, keeps you company too.</p></div>
          </aside>
        </section>

        <Legal />

        <section id="download" className="leaf marked closing" aria-labelledby="closing-heading">
          <div className="text closing-text">
            <Candle lit className="closing-candle" />
            <h2 id="closing-heading">There’s room for you here.</h2>
            <div className="actions"><StoreButtons /></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
