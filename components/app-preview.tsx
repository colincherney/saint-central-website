import { Feather } from "./feather";
import { Glyph } from "./glyph";
import { PrayerIcon } from "./prayer-icon";

/** The app's Pray screen, set as an arched miniature. Drawn from the real screen; decorative inside, described once. */
export function AppPreview() {
  return (
    <figure className="miniature">
      <div className="miniature-arch" aria-hidden="true" />
      <div className="phone" role="img" aria-label="The Saint Central Pray screen: Feather, your Prayer Pal, at level 2, with buttons to share a request, pray right now, or pray for others.">
        <div className="phone-screen" aria-hidden="true">
          <div className="phone-status">
            <span>9:41</span>
            <span className="phone-island" />
            <svg className="phone-status-icons" viewBox="0 0 34 10"><g fill="currentColor"><rect x="0" y="6" width="2.6" height="4" rx=".6" /><rect x="4" y="4" width="2.6" height="6" rx=".6" /><rect x="8" y="2" width="2.6" height="8" rx=".6" /><rect x="12" y="0" width="2.6" height="10" rx=".6" /><rect x="20" y="1" width="12" height="8" rx="2" fillOpacity=".35" /><rect x="21.2" y="2.2" width="8" height="5.6" rx="1.2" /><rect x="32.6" y="3.6" width="1.4" height="2.8" rx=".7" fillOpacity=".35" /></g></svg>
          </div>
          <div className="phone-body">
            <div className="phone-top"><span className="phone-brand">Saint <b>Central</b></span><span className="phone-streak"><Glyph name="star" />1 day streak</span></div>
            <p className="phone-heading">How will you pray?</p>
            <p className="phone-sub">Choose where your heart is right now.</p>
            <div className="phone-level"><span>Lv <strong>2</strong></span><span className="phone-quests"><PrayerIcon name="journal" />Quests <b>0/4</b></span></div>
            <div className="phone-pal">
              <svg className="phone-arc" viewBox="0 0 220 145"><path d="M13 134a99 99 0 1 1 194 0" fill="none" stroke="#4a4b5c" strokeWidth="2.5" strokeLinecap="round" /><path d="M13 134A99 99 0 0 1 145 15" fill="none" stroke="#f5cba2" strokeWidth="2.5" strokeLinecap="round" /><circle cx="145" cy="15" r="4.5" fill="#f4ead5" /></svg>
              <div className="phone-feather"><Feather /></div>
            </div>
            <p className="phone-pal-name">Feather</p>
            <div className="phone-xp"><span /></div>
            <p className="phone-xp-label">30 / 50 XP · Little Poult</p>
            <div className="phone-actions">
              <div><span><PrayerIcon name="edit" /></span><p>Share request</p><small>+20 XP</small></div>
              <div className="phone-pray-now"><span><PrayerIcon name="heart" /></span><p>Pray right now</p><small>+15 XP</small></div>
              <div><span><PrayerIcon name="leaf" /></span><p>Pray for others</p><small>+10 XP</small></div>
            </div>
            <div className="phone-more"><span><PrayerIcon name="users" />Pray with group</span><span><PrayerIcon name="journal" />Journal</span><span><PrayerIcon name="star" />Meet the pals</span></div>
            <div className="phone-tabs"><span><PrayerIcon name="home" /><small>Home</small></span><span className="active"><PrayerIcon name="leaf" /><small>Pray</small></span><span><PrayerIcon name="person" /><small>Me</small></span></div>
            <div className="phone-home" />
          </div>
        </div>
      </div>
    </figure>
  );
}
