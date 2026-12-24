'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PHONE, TEL, EMAIL, WA, MAP } from '@/lib/site';
import { useQuote } from '@/components/QuoteProvider';
import { track } from '@/lib/track';

const UNITS = ['pcs', 'box', 'pack', 'kit', 'set', 'bottle', 'other'];
const TYPES = [['Wholesale Supply', '📦 Wholesale Supply'], ['Multi-Brand Sourcing', '🔎 Multi-Brand Sourcing'], ['Bulk Order', '🚚 Bulk Order'], ['Custom Requirement', '🛠️ Custom Requirement']];
const blank = () => ({ n: '', b: '', q: '', u: 'pcs' });

export default function RfqForm() {
  const { cart, ready } = useQuote();
  const [type, setType] = useState(TYPES[0][0]);
  const [f, setF] = useState({ fb: '', fn: '', ph: '', em: '', pin: '', note: '', hp: '' });
  const [rows, setRows] = useState([blank()]);
  const [prefilled, setPrefilled] = useState(0);
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(null);
  const [busy, setBusy] = useState(false);
  const last = useRef({ t: '', at: 0 });
  const init = useRef(false);

  useEffect(() => {
    if (ready && !init.current) {
      init.current = true;
      const ks = Object.keys(cart).slice(0, 20);
      if (ks.length) { setRows(ks.map((k) => ({ n: k, b: '', q: String(cart[k].q), u: 'pcs' }))); setPrefilled(ks.length); }
    }
  }, [ready, cart]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setRow = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (f.hp) return;
    const bad = (m) => setErr(m);
    const ph = f.ph.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
    if (!f.fb.trim() || !f.fn.trim()) return bad('Please enter your business name and your name.');
    if (!/^[6-9]\d{9}$/.test(ph)) return bad('Please enter a valid 10-digit mobile number.');
    if (f.em.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.em.trim())) return bad('Please enter a valid email address.');
    if (!/^\d{6}$/.test(f.pin.trim())) return bad('Please enter a 6-digit delivery PIN code.');
    if (rows.some((r) => !r.n.trim() || !(Number(r.q) > 0))) return bad('Each product line needs a product name and a quantity.');
    if (!consent) return bad('Please tick the consent box so we can contact you about this quotation.');
    const t = '*Request for Quotation - Edge Biogene*\nEnquiry type: ' + type + '\nBusiness: ' + f.fb.trim() + '\nContact person: ' + f.fn.trim() + '\nPhone: +91' + ph + '\nEmail: ' + (f.em.trim() || '-') + '\nDelivery PIN: ' + f.pin.trim() + '\n\n*Products:*\n' + rows.map((r, i) => (i + 1) + '. ' + r.n.trim() + (r.b.trim() ? ' (' + r.b.trim() + ')' : '') + ' - ' + r.q + ' ' + r.u).join('\n') + (f.note.trim() ? '\n\nNotes: ' + f.note.trim() : '');
    const wa = 'https://api.whatsapp.com/send?phone=917009350898&text=' + encodeURIComponent(t);
    const mail = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quotation request from ' + f.fb.trim()) + '&body=' + encodeURIComponent(t);
    const dup = t === last.current.t && Date.now() - last.current.at < 60000;
    last.current = { t, at: Date.now() };
    setBusy(true); setTimeout(() => setBusy(false), 4000);
    setSent({ wa, mail });
    if (!dup) { track('rfq_submit', { lines: rows.length }); track('generate_lead'); window.open(wa, '_blank'); }
  };

  return (
    <section id="s-contact">
      <h2 className="h2 rv in">Request a <span className="grad">Quotation</span></h2>
      <div className="qc">
        <a className="qcard rv in" href={'tel:' + TEL}><span>📞</span><b>Call Us</b><small>{PHONE}</small></a>
        <a className="qcard wa2 rv in" target="_blank" rel="noopener noreferrer" href={WA}><span>💬</span><b>WhatsApp</b><small>Chat for a quick quotation</small></a>
        <a className="qcard rv in" href={'mailto:' + EMAIL}><span>✉️</span><b>Email Us</b><small>{EMAIL}</small></a>
        <a className="qcard rv in" target="_blank" rel="noopener noreferrer" href={MAP}><span>📍</span><b>Visit Us</b><small>Balawala, Haridwar Road, Dehradun</small></a>
      </div>
      <div className="cgrid">
        <form className="cform rv in" id="f" noValidate onSubmit={submit}>
          <h3>Send your <span className="grad">requirement</span></h3>
          <p className="cs">Add one or more products. We confirm pricing, availability and lead time in your quotation.</p>
          <div className="types" id="types">
            {TYPES.map(([v, l]) => <button key={v} type="button" className={'ty' + (type === v ? ' on' : '')} onClick={() => setType(v)}>{l}</button>)}
          </div>
          <div className="r2">
            <label className="fl"><input id="fb" placeholder=" " autoComplete="organization" value={f.fb} onChange={set('fb')} /><span>Business / institution name *</span></label>
            <label className="fl"><input id="fn" placeholder=" " autoComplete="name" value={f.fn} onChange={set('fn')} /><span>Contact person *</span></label>
          </div>
          <div className="r2">
            <label className="fl"><input id="ph" type="tel" inputMode="tel" placeholder=" " autoComplete="tel" value={f.ph} onChange={set('ph')} /><span>Mobile number *</span></label>
            <label className="fl"><input id="em" type="email" placeholder=" " autoComplete="email" value={f.em} onChange={set('em')} /><span>Email</span></label>
          </div>
          <label className="fl"><input id="pin" inputMode="numeric" maxLength={6} placeholder=" " autoComplete="postal-code" value={f.pin} onChange={set('pin')} /><span>Delivery PIN code *</span></label>
          <h4 style={{ marginTop: 6 }}>Products</h4>
          {prefilled > 0 && <div id="fq" className="fq" style={{ display: 'block' }}>📋 {prefilled} item{prefilled > 1 ? 's' : ''} from your quote list added below. You can edit them.</div>}
          <div id="pl">
            {rows.map((r, i) => (
              <div className="prow" key={i}>
                <label className="fl"><input className="pn" placeholder=" " maxLength={120} value={r.n} onChange={(e) => setRow(i, 'n', e.target.value)} /><span>Product name *</span></label>
                <label className="fl"><input className="pb" placeholder=" " maxLength={80} value={r.b} onChange={(e) => setRow(i, 'b', e.target.value)} /><span>Brand / model</span></label>
                <label className="fl"><input className="pq" type="number" min="1" max="999999" placeholder=" " value={r.q} onChange={(e) => setRow(i, 'q', e.target.value)} /><span>Qty *</span></label>
                <select className="pu" aria-label="Unit" value={r.u} onChange={(e) => setRow(i, 'u', e.target.value)}>{UNITS.map((u) => <option key={u}>{u}</option>)}</select>
                <button type="button" className="rmv" aria-label="Remove product line" onClick={() => rows.length > 1 && setRows(rows.filter((_, j) => j !== i))}>✕</button>
              </div>
            ))}
          </div>
          <button type="button" className="btn o sm" id="addrow" style={{ justifySelf: 'start' }} onClick={() => (rows.length < 20 ? setRows([...rows, blank()]) : alert('Maximum 20 product lines. Please send longer lists on WhatsApp.'))}>+ Add another product</button>
          <label className="fl"><textarea id="fnote" rows={3} maxLength={600} placeholder=" " value={f.note} onChange={set('note')} /><span>Notes / specifications / required documents</span></label>
          <p className="cs" style={{ margin: 0 }}>To share photos or PDF specifications, send them on WhatsApp after submitting.</p>
          <input id="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999 }} name="website" value={f.hp} onChange={set('hp')} />
          <label className="cons"><input type="checkbox" id="cons" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> <span>I agree that Edge Biogene may contact me about this quotation. See the <Link href="/privacy-policy/">Privacy Policy</Link>.</span></label>
          <div id="ferr" className="ferr" role="alert" style={{ display: err ? 'block' : 'none' }}>{err}</div>
          <button className="btn" type="submit" disabled={busy}>Request Quotation on WhatsApp →</button>
          <div id="st" className={'stok' + (sent ? ' on' : '')}>
            <div className="ck">✓</div>
            <div><b>Your request is ready!</b><br /><small>If WhatsApp doesn&apos;t open automatically, use the buttons below.</small>
              <div style={{ marginTop: 10 }}>
                <a id="wl" className="btn" style={{ padding: '9px 20px', fontSize: '.88rem' }} href={sent ? sent.wa : '#'} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>{' '}
                <a id="ml" className="btn o" style={{ padding: '9px 20px', fontSize: '.88rem' }} href={sent ? sent.mail : '#'}>Send via Email</a>
              </div>
            </div>
          </div>
        </form>
        <aside className="cside rv in">
          <div className="pcard"><div className="av"><span>HS</span></div><div><small>Contact Person</small><h3 style={{ fontSize: '1.15rem' }}>Himanshu Sharma</h3><p>Edge Biogene</p></div></div>
          <ul className="why2"><li>Multi-item quotation in one request</li><li>Brand and model requests reviewed</li><li>Price, stock and lead time confirmed in the quote</li></ul>
          <Link className="btn o" href="/products/">Browse Products</Link>
        </aside>
      </div>
    </section>
  );
}
