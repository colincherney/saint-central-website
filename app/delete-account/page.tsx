import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { site, supportLink } from "@/lib/site";

const title = "Delete your account — Saint Central";
const description = "How to delete your Saint Central account and data, in the app or by email, and what is deleted or kept.";

export const metadata: Metadata = {
  title,
  description,
  ...(site.url ? { alternates: { canonical: "/delete-account" } } : {}),
  openGraph: { title, description, type: "website", locale: "en_US", siteName: site.name, ...(site.url ? { url: "/delete-account" } : {}) }
};

const requestLink = supportLink(
  "Delete my Saint Central account",
  "Please delete my Saint Central account and all of its data.\n\nEmail address on my account: \n\nI understand this is permanent and can’t be undone."
);

export default function DeleteAccount() {
  return (
    <>
      <div className="night-sky" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header section-shell">
        <a className="brand" href="/" aria-label="Saint Central home"><Image src="/app-icon.png" alt="" width={38} height={38} priority /><span>Saint Central</span></a>
        <nav aria-label="Main navigation"><a href="/#support">Support</a><a href="/#privacy">Privacy</a></nav>
      </header>
      <main id="main" className="deletion-page section-shell">
        <div className="deletion-intro">
          <p className="eyebrow">YOUR ACCOUNT, YOUR CHOICE</p>
          <h1>Delete your Saint Central account</h1>
          <p>You can delete your Saint Central account and the data that goes with it at any time, in the app or by email. Deletion is permanent and can’t be undone.</p>
          <p className="updated">Last updated {site.deletionUpdated}</p>
        </div>

        <div className="deletion-options">
          <section className="deletion-card" aria-labelledby="in-app-heading">
            <span className="deletion-card-label">FASTEST</span>
            <h2 id="in-app-heading">Delete in the app</h2>
            <ol className="deletion-steps">
              <li><span>Open Saint Central on your phone and sign in.</span></li>
              <li><span>Tap <strong>Me</strong>, then the <strong>Settings</strong> gear.</span></li>
              <li><span>Tap <strong>Delete account</strong>.</span></li>
              <li><span>Tap <strong>Email me a code</strong> and enter the code we send to your account’s email. Guests tap <strong>Delete my account</strong>.</span></li>
            </ol>
            <p className="deletion-card-note">Your account and data are deleted right away. In Simple mode, tap <strong>Settings</strong> on the home screen, then <strong>Delete account</strong>.</p>
          </section>

          <section className="deletion-card" aria-labelledby="email-heading">
            <span className="deletion-card-label">NO APP NEEDED</span>
            <h2 id="email-heading">Request by email</h2>
            <ol className="deletion-steps">
              <li><span>Email <a href={requestLink ?? "/#support"}>{site.supportEmail ?? "support"}</a> from the address on your Saint Central account, with the subject <strong>Delete my Saint Central account</strong>.</span></li>
              <li><span>We reply to confirm the request came from you.</span></li>
              <li><span>We delete your account and data within 30 days of confirming, then email you when it’s done.</span></li>
            </ol>
            <a className="button button-primary" href={requestLink ?? "/#support"}>Email a deletion request<span aria-hidden="true">↗</span></a>
          </section>
        </div>

        <div className="deletion-details">
          <section className="deletion-topic" aria-labelledby="deleted-heading">
            <h2 id="deleted-heading">What we delete</h2>
            <div className="legal-body">
              <p>Deleting your account permanently removes:</p>
              <ul>
                <li><strong>Your account.</strong> Your sign-in email, password and sign-in records, profile, and account identifiers.</li>
                <li><strong>What you shared.</strong> Your prayer requests, paired prayer intentions, prayer updates, and the encouragement notes you sent.</li>
                <li><strong>Responses to your prayers.</strong> Prayers and encouragement notes other members left on your prayers.</li>
                <li><strong>Groups.</strong> Your group memberships. Groups you created are deleted too, along with every prayer shared in them.</li>
                <li><strong>Personal entries.</strong> Journal entries, Bible reading history, notes, and highlights.</li>
                <li><strong>Progress and preferences.</strong> Companion progress, quests, event progress, decorations, unlocked items, and appearance choices.</li>
                <li><strong>Notifications.</strong> Your device push tokens, reminder times, and notification settings.</li>
                <li><strong>Other records.</strong> Purchase and subscription status stored with your Saint Central account, and any content reports you submitted.</li>
              </ul>
            </div>
          </section>

          <section className="deletion-topic" aria-labelledby="kept-heading">
            <h2 id="kept-heading">What we keep, and for how long</h2>
            <div className="legal-body">
              <ul>
                <li><strong>Backups and logs.</strong> Copies can remain in database backups and in our service providers’ operational, security, and moderation logs until those expire, generally within 30 days.</li>
                <li><strong>Purchase records.</strong> Apple, Google Play, and RevenueCat keep transaction and subscription records for billing, tax, refunds, and fraud prevention under their own retention policies.</li>
                <li><strong>Legal and safety needs.</strong> If the law requires it, or we need it to investigate fraud, abuse, or a safety concern, we keep only the records needed for as long as that requires.</li>
                <li><strong>Email requests.</strong> If you email us, we keep that conversation as a record of your request.</li>
              </ul>
              <p>We can’t remove copies other people saved, such as a screenshot of a prayer you shared.</p>
            </div>
          </section>

          <section id="delete-data" className="deletion-topic" aria-labelledby="partial-heading">
            <h2 id="partial-heading">Delete some data and keep your account</h2>
            <div className="legal-body">
              <p>In the app, you can delete individual journal entries, remove prayers you shared in a group, leave a group, or delete a group you created. To remove other content, such as a community prayer or encouragement note, email <a href={supportLink("Delete some of my Saint Central data") ?? "/#support"}>{site.supportEmail ?? "support"}</a> from your account’s address and tell us what to remove. We’ll confirm the request came from you and delete it within 30 days.</p>
            </div>
          </section>

          <section className="deletion-topic" aria-labelledby="subscription-heading">
            <h2 id="subscription-heading">Cancel your subscription separately</h2>
            <div className="legal-body">
              <p>Deleting your account doesn’t cancel a Saint Central+ subscription. Cancel it with the store you bought it from, before or after you delete your account.</p>
              <ul className="provider-links">
                <li><a href="https://support.google.com/googleplay/answer/7018481" target="_blank" rel="noopener noreferrer">Cancel on Google Play ↗</a></li>
                <li><a href="https://support.apple.com/en-us/118428" target="_blank" rel="noopener noreferrer">Cancel on the App Store ↗</a></li>
              </ul>
            </div>
          </section>

          <section className="deletion-topic" aria-labelledby="guest-heading">
            <h2 id="guest-heading">Guest sessions</h2>
            <div className="legal-body">
              <p>A guest session has no email or password, so the device using it is the only way to show it’s yours. Delete it in the app with the steps above. If you’ve already removed the app, that session can’t be reopened. Email us with details that help us find what you shared, such as a prayer’s approximate date and wording, and we’ll review your request.</p>
            </div>
          </section>

          <section className="deletion-topic" aria-labelledby="questions-heading">
            <h2 id="questions-heading">Questions</h2>
            <div className="legal-body">
              <p>Saint Central is provided by {site.company}. Email <a href={supportLink("Saint Central account deletion question") ?? "/#support"}>{site.supportEmail ?? "support"}</a>. Our <a href="/#privacy">privacy policy</a> explains how we handle information while your account is active.</p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter home="/" />
    </>
  );
}
