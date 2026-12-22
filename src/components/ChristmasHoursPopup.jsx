import { useEffect, useState } from 'react';

// Christmas Day hours popup for Bullfrog Wine & Spirits.
// Self-expires at the end of Dec 25, 2026 (America/Denver):
// Dec 26, 2026 00:00 MST = 2026-12-26T07:00:00Z.
const CUTOFF = new Date('2026-12-26T07:00:00Z');
const STORAGE_KEY = 'bullfrog-christmas-hours-popup-dismissed-2026';

export default function ChristmasHoursPopup() {
const [visible, setVisible] = useState(false);
useEffect(() => {
if (new Date() >= CUTOFF) return;
try {
if (window.localStorage.getItem(STORAGE_KEY)) return;
} catch (e) {}
let ticks = 0;
let sawGate = false;
const timer = window.setInterval(() => {
ticks += 1;
const gate = document.querySelector('.age-gate');
if (gate) { sawGate = true; return; }
if (sawGate || ticks >= 6) {
window.clearInterval(timer);
setVisible(true);
}
}, 250);
return () => window.clearInterval(timer);
}, []);
if (!visible) return null;
const dismiss = () => {
try { window.localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
setVisible(false);
};
const backdrop = { position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', boxSizing: 'border-box', background: 'rgba(4, 26, 18, 0.72)' };
const card = { position: 'relative', width: '100%', maxWidth: '430px', boxSizing: 'border-box', textAlign: 'center', padding: '36px 28px 30px', borderRadius: '18px', border: '2px solid #c9a227', background: 'linear-gradient(160deg, #0b3d2a 0%, #06281c 100%)', color: '#f7f1dd', boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)', fontFamily: 'Georgia, serif' };
const closeBtn = { position: 'absolute', top: '10px', right: '14px', border: 'none', background: 'transparent', color: '#e8cf8a', fontSize: '28px', lineHeight: 1, cursor: 'pointer', padding: '4px' };
const cta = { border: 'none', borderRadius: '999px', padding: '12px 30px', background: '#c9a227', color: '#06281c', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'inherit' };
return (
<div role="dialog" aria-modal="true" aria-label="Bullfrog Wine and Spirits Christmas Day hours" onClick={dismiss} style={backdrop}>
<div onClick={(e) => e.stopPropagation()} style={card}>
<button type="button" aria-label="Close" onClick={dismiss} style={closeBtn}>{'\u00d7'}</button>
<div aria-hidden="true" style={{ fontSize: '52px', lineHeight: 1.1 }}>{'\u{1f3a9}\u{1f438}'}</div>
<p style={{ margin: '10px 0 4px', letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '12px', color: '#e8cf8a' }}>Merry Christmas from</p>
<h2 style={{ margin: '0 0 14px', fontSize: '28px', lineHeight: 1.2 }}>Bullfrog Wine &amp; Spirits</h2>
<p style={{ margin: '0 0 6px', fontSize: '21px', lineHeight: 1.35 }}>Open on Christmas Day</p>
<p style={{ margin: '0 0 16px', fontSize: '34px', fontWeight: 'bold', color: '#e8cf8a', lineHeight: 1.2 }}>10 AM {'\u2013'} 8 PM</p>
<p style={{ margin: '0 0 22px', fontSize: '16px', lineHeight: 1.5 }}>1820 N College Ave, Fort Collins</p>
<button type="button" onClick={dismiss} style={cta}>See you there</button>
</div>
</div>
);
}
