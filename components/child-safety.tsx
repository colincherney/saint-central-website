import { site, supportLink } from "@/lib/site";

export function ChildSafety() {
  const reportLink = supportLink("Child safety report") ?? "#support";
  return (
    <details id="child-safety" className="legal-item">
      <summary><span><h3>Child safety standards</h3><span className="legal-description">Zero tolerance for child sexual abuse and exploitation</span></span><span className="expand-icon" aria-hidden="true" /></summary>
      <div className="legal-body">
        <p className="updated">Last updated {site.childSafetyUpdated}</p>
        <p>{site.company} has zero tolerance for child sexual abuse and exploitation (CSAE), including child sexual abuse material (CSAM). These standards apply to everything shared in the Saint Central app, including prayer requests, paired prayer intentions, prayer updates, encouragement notes, and group content, and to this website.</p>

        <h4>What we prohibit</h4>
        <ul>
          <li>Child sexual abuse material of any kind, including descriptions of it, links to it, and requests for it.</li>
          <li>Content that sexualizes a minor or describes sexual activity involving a minor.</li>
          <li>Grooming, including attempts to build trust with a minor or arrange contact with one for sexual purposes.</li>
          <li>Sextortion, trafficking, or any sexual solicitation of a minor.</li>
          <li>Content that promotes, normalizes, or excuses the sexual abuse of children.</li>
        </ul>
        <p>Survivors are welcome here. You can ask for prayer about abuse you or someone you love experienced, as long as you leave out explicit detail.</p>

        <h4>How we prevent it</h4>
        <ul>
          <li><strong>Anonymity.</strong> Prayers and notes are shared anonymously, and our <a href="#content-policy">content policy</a> prohibits sharing names, contact details, and social handles.</li>
          <li><strong>Moderation before posting.</strong> Automated moderation checks every prayer, paired intention, prayer update, and encouragement note before it’s shared. Content that fails is not posted.</li>
          <li><strong>In-app reporting.</strong> Members can report any prayer or note from the app. Reports are anonymous and go to our team for review.</li>
        </ul>

        <h4>How we respond</h4>
        <p>We review reports promptly, remove violating content, and end the accounts responsible. We report apparent child sexual abuse material to the National Center for Missing &amp; Exploited Children (NCMEC) and cooperate with law enforcement, as required by law. We preserve information when the law requires it to support an investigation.</p>

        <h4>Report a concern</h4>
        <p>In the app, use Report on the prayer or note and choose <strong>Sexual content</strong> or <strong>Someone may be in danger</strong>. You can also email <a href={reportLink}>{site.supportEmail ?? "support"}</a> with the subject “Child safety report.” Describe where and when you saw the content. Don’t send copies of abusive images or material.</p>
        <p>If a child is in immediate danger, contact local emergency services right away. In the United States, you can also report to the NCMEC CyberTipline at <a href="https://report.cybertip.org/" target="_blank" rel="noopener noreferrer">report.cybertip.org</a> or 1-800-843-5678. Outside the United States, find your country’s hotline through <a href="https://www.inhope.org/" target="_blank" rel="noopener noreferrer">INHOPE</a>.</p>

        <h4>Child safety contact</h4>
        <p>{site.company}’s designated point of contact for child safety can be reached at <a href={reportLink}>{site.supportEmail ?? "support"}</a>. We treat child safety reports and law enforcement requests as a priority.</p>

        <h4>Compliance</h4>
        <p>We comply with applicable child safety laws, including legal reporting obligations. We will update these standards as Saint Central and the law change.</p>
      </div>
    </details>
  );
}
