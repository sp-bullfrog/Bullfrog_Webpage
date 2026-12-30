import { useEffect, useState } from 'react';

// New Year hours popup (Dec 30, 2026).
// Shows AFTER the age-verification gate is dismissed, never on top of it.
// Auto-expires after Jan 1, 2027 (end of day, America/Denver = Jan 2 07:00 UTC).
// Reuses the Christmas popup component/pattern; only content/dates changed.
const EXPIRY_UTC = Date.UTC(2027, 0, 2, 7, 0, 0);
const STORAGE_KEY = 'bullfrog-new-year-2026-dismissed';

export default function ChristmasHoursPopup() {
const [visible, setVisible] = useState(false);

useEffect(() => {
if (Date.now() >= EXPIRY_UTC) return undefined;
try {
if (sessionStorage.getItem(STORAGE_KEY)) return undefined;
} catch (e) { /* storage unavailable */ }

let timer = null;
const maybeShow = () => {
if (sessionStorage.getItem('bullfrog-age-verified') === 'true') {
timer = setTimeout(() => setVisible(true), 600);
return true;
}
return false;
};
if (!maybeShow()) {
const iv = setInterval(() => {
if (maybeShow()) clearInterval(iv);
}, 500);
return () => { clearInterval(iv); if (timer) clearTimeout(timer); };
}
return () => { if (timer) clearTimeout(timer); };
}, []);

if (!visible) return null;

const dismiss = () => {
setVisible(false);
try { sessionStorage.setItem(STORAGE_KEY, 'true'); } catch (e) { /* ignore */ }
};

return (
<div
role="dialog"
aria-modal="true"
aria-label="Happy New Year from Bullfrog Wine and Spirits. Open New Year's Eve 10 AM to 8 PM, New Year's Day 10 AM to 8 PM. 1820 N College Ave, Fort Collins."
style={{
position: 'fixed', inset: 0, zIndex: 9998,
display: 'flex', alignItems: 'center', justifyContent: 'center',
background: 'rgba(0, 0, 0, 0.55)', padding: '20px',
}}
onClick={dismiss}
>
<div
style={{
position: 'relative', maxWidth: '420px', width: '100%',
background: '#0f3d1e', color: '#fdf6e3',
border: '3px solid #c9a227', borderRadius: '16px',
padding: '36px 28px 28px', textAlign: 'center',
boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
fontFamily: 'Georgia, serif',
}}
onClick={(e) => e.stopPropagation()}
>
<button
type="button"
aria-label="Close"
onClick={dismiss}
style={{
position: 'absolute', top: '10px', right: '14px',
background: 'transparent', border: 'none',
color: '#c9a227', fontSize: '26px', lineHeight: 1,
cursor: 'pointer', padding: '4px',
}}
>
{'\u00d7'}
</button>
<div style={{ fontSize: '40px', lineHeight: 1.1 }} aria-hidden="true">
{'\u{1f389}\u{1f438}'}
</div>
<h2 style={{ margin: '12px 0 6px', fontSize: '28px', color: '#c9a227' }}>
Happy New Year
</h2>
<p style={{ margin: '0 0 16px', fontSize: '16px' }}>
from Bullfrog Wine &amp; Spirits
</p>
<p style={{ margin: '0 0 6px', fontSize: '20px', fontWeight: 'bold' }}>
Open {'New Year\u2019s Eve 10 AM\u20138 PM'}
</p>
<p style={{ margin: '0 0 6px', fontSize: '20px', fontWeight: 'bold' }}>
Open {'New Year\u2019s Day 10 AM\u20138 PM'}
</p>
<p style={{ margin: '0 0 20px', fontSize: '15px' }}>
1820 N College Ave, Fort Collins
</p>
<button
type="button"
onClick={dismiss}
style={{
background: '#c9a227', color: '#0f3d1e', border: 'none',
borderRadius: '8px', padding: '10px 28px',
fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
}}
>
Happy New Year!
</button>
</div>
</div>
);
}
