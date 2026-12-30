import { useEffect, useState } from 'react';

// New Year hours popup for Bullfrog Wine & Spirits.
// Shows once per browser session, only AFTER the age gate is gone
// (never covers it). Auto-expires after Jan 1, 2027.
// Satinder Dec 30, 2026 (amended): Dec 31 regular hours 8:30 AM-11 PM,
// Jan 1 only is 10 AM-8 PM.
const SHOW_AFTER = new Date('2026-12-30T00:00:00-07:00');
const EXPIRES_AFTER = new Date('2027-01-02T00:00:00-07:00');
const STORAGE_KEY = 'bullfrog-new-year-2026-dismissed-v2';

export default function ChristmasHoursPopup() {
const [open, setOpen] = useState(false);

useEffect(() => {
const now = new Date();
if (now < SHOW_AFTER || now >= EXPIRES_AFTER) return;
try {
if (sessionStorage.getItem(STORAGE_KEY)) return;
} catch (e) {}
let tries = 0;
const timer = setInterval(() => {
tries += 1;
const gate = document.querySelector('.age-gate');
if (!gate) {
clearInterval(timer);
setOpen(true);
} else if (tries > 600) {
clearInterval(timer);
}
}, 500);
return () => clearInterval(timer);
}, []);

if (!open) return null;

const close = () => {
setOpen(false);
try {
sessionStorage.setItem(STORAGE_KEY, '1');
} catch (e) {}
};

return (
<div className="holiday-popup-backdrop" onClick={close} role="presentation" style={{ position: 'fixed', inset: 0, background: 'rgba(4, 26, 14, 0.72)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
<div className="holiday-popup-card" role="dialog" aria-modal="true" aria-label="Happy New Year from Bullfrog Wine and Spirits. Open New Year's Eve regular hours 8:30 AM to 11 PM, New Year's Day 10 AM to 8 PM. 1820 N College Ave, Fort Collins." onClick={(e) => e.stopPropagation()} style={{ position: 'relative', background: 'linear-gradient(160deg, #0b3d20 0%, #062915 100%)', border: '2px solid #c9a227', borderRadius: '18px', maxWidth: '440px', width: '100%', padding: '38px 30px 30px', textAlign: 'center', color: '#f7f3e3', boxShadow: '0 24px 60px rgba(0,0,0,0.55)', fontFamily: "'Playfair Display', Georgia, serif" }}>
<button type="button" aria-label="Close" onClick={close} style={{ position: 'absolute', top: '10px', right: '14px', background: 'transparent', border: 'none', color: '#c9a227', fontSize: '26px', lineHeight: 1, cursor: 'pointer', padding: '6px' }}>{'\u00d7'}</button>
<div aria-hidden="true" style={{ fontSize: '34px', letterSpacing: '8px', marginBottom: '10px' }}>{'\u{1f389}\u{1f438}\u2728'}</div>
<div style={{ fontSize: '15px', letterSpacing: '3px', textTransform: 'uppercase', color: '#c9a227', marginBottom: '8px' }}>Happy New Year from</div>
<div style={{ fontSize: '30px', fontWeight: 700, lineHeight: 1.2, marginBottom: '14px' }}>Bullfrog Wine &amp; Spirits</div>
<div style={{ fontSize: '19px', lineHeight: 1.5, marginBottom: '4px' }}>Open {'New Year\u2019s Eve regular hours'}</div>
<div style={{ fontSize: '30px', fontWeight: 700, color: '#c9a227', lineHeight: 1.2, marginBottom: '10px' }}>{'8:30 AM \u2013 11 PM'}</div>
<div style={{ fontSize: '19px', lineHeight: 1.5, marginBottom: '4px' }}>Open {'New Year\u2019s Day'}</div>
<div style={{ fontSize: '30px', fontWeight: 700, color: '#c9a227', lineHeight: 1.2, marginBottom: '14px' }}>{'10 AM \u2013 8 PM'}</div>
<div style={{ fontSize: '16px', opacity: 0.9, marginBottom: '22px' }}>1820 N College Ave, Fort Collins</div>
<button type="button" onClick={close} style={{ background: '#c9a227', color: '#062915', border: 'none', borderRadius: '999px', padding: '12px 34px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>Happy New Year!</button>
</div>
</div>
);
}
