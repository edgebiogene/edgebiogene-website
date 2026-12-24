'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { IMG } from '@/lib/images';
import { track } from '@/lib/track';

const Ctx = createContext(null);
export const useQuote = () => useContext(Ctx);
const clamp = (v) => Math.max(1, Math.min(99999, parseInt(v) || 1));

export default function QuoteProvider({ children }) {
  const [cart, setCart] = useState({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [sent, setSent] = useState(null);
  const [who, setWho] = useState({ n: '', p: '', a: '' });
  const th = useRef(null);
  const total = Object.values(cart).reduce((a, x) => a + x.q, 0);

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem('eb_cart') || '{}')); } catch (e) {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) { try { localStorage.setItem('eb_cart', JSON.stringify(cart)); } catch (e) {} }
  }, [cart, ready]);

  const flash = (t) => { setToast(t); clearTimeout(th.current); th.current = setTimeout(() => setToast(''), 1800); };

  // Product cards are server-rendered HTML, so quantity and "Add to Quote" use event delegation.
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest('#cd')) return;
      const b = e.target.closest('.qb');
      if (b) {
        const i = b.parentNode.querySelector('.qi');
        if (i) i.value = clamp(+i.value + +b.dataset.d);
        return;
      }
      const a = e.target.closest('.ad');
      if (a) {
        const c = a.closest('.pc,.p');
        const i = c && c.querySelector('.qi');
        const q = clamp(i ? i.value : 1);
        const t = a.dataset.t;
        setCart((p) => ({ ...p, [t]: { q: (p[t] ? p[t].q : 0) + q, k: (c && c.dataset.k) || '' } }));
        if (i) i.value = 1;
        flash('✓ ' + q + ' × ' + t + ' added to quote list');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const change = (t, d) => setCart((p) => { const q = (p[t]?.q || 0) + d; if (q < 1) return p; return { ...p, [t]: { ...p[t], q } }; });
  const setQty = (t, v) => setCart((p) => ({ ...p, [t]: { ...p[t], q: clamp(v) } }));
  const remove = (t) => setCart((p) => { const n = { ...p }; delete n[t]; return n; });
  const keys = Object.keys(cart);

  const send = () => {
    if (!keys.length) { flash('Quote list is empty'); return; }
    const n = who.n.trim(), p = who.p.trim();
    if (!n || !p) { flash('Please enter name and phone'); return; }
    const text = '*Quotation Request - Edge Biogene*\nName: ' + n + '\nPhone: ' + p + '\nDelivery city / PIN: ' + (who.a.trim() || '-') + '\n\n*Items:*\n' + keys.map((k, i) => (i + 1) + '. ' + k + '  x ' + cart[k].q).join('\n') + '\n\nTotal items: ' + total + '\nPlease share wholesale price, availability and lead time.';
    const wa = 'https://api.whatsapp.com/send?phone=917009350898&text=' + encodeURIComponent(text);
    const mail = 'mailto:sales.edgebiogene@gmail.com?subject=' + encodeURIComponent('Quotation request from ' + n) + '&body=' + encodeURIComponent(text);
    setSent({ wa, mail });
    track('generate_lead', { source: 'quote_list' });
    window.open(wa, '_blank');
  };

  return (
    <Ctx.Provider value={{ cart, total, ready, open, setOpen }}>
      {children}
      <div id="co" className={open ? 'on' : ''} onClick={() => setOpen(false)} />
      <aside id="cd" className={open ? 'on' : ''} aria-label="Quote list">
        <div className="ch"><h3>📋 Your Quote List</h3><button id="cx" aria-label="Close" onClick={() => setOpen(false)}>✕</button></div>
        <div id="ci">
          {keys.length ? keys.map((t) => (
            <div className="it" key={t}>
              {cart[t].k && IMG[cart[t].k] ? <img alt="" src={IMG[cart[t].k]} /> : <div className="nt">📦</div>}
              <div className="nm">{t}
                <div className="qr">
                  <button className="qb" onClick={() => change(t, -1)}>−</button>
                  <input className="qi" type="number" min="1" value={cart[t].q} onChange={(e) => setQty(t, e.target.value)} />
                  <button className="qb" onClick={() => change(t, 1)}>+</button>
                </div>
              </div>
              <button className="rm" aria-label="Remove" onClick={() => remove(t)}>🗑</button>
            </div>
          )) : <div className="emp">📋<br />Your quote list is empty.<br />Add products from the Products page.</div>}
        </div>
        <div className="cf">
          <div className="tot"><span>Total items</span><span id="tt">{total}</span></div>
          <input id="cn" placeholder="Your name / Hospital / Lab name" value={who.n} onChange={(e) => setWho({ ...who, n: e.target.value })} />
          <input id="cp" placeholder="Phone number" inputMode="tel" value={who.p} onChange={(e) => setWho({ ...who, p: e.target.value })} />
          <textarea id="ca" rows={2} placeholder="Delivery city / PIN code" value={who.a} onChange={(e) => setWho({ ...who, a: e.target.value })} />
          <button className="btn" id="po" onClick={send}>Send Quote Request on WhatsApp</button>
          <div id="cs" style={{ display: sent ? 'block' : 'none' }}>
            ✅ Request ready! If WhatsApp doesn&apos;t open automatically, use the buttons below:<br />
            <a id="cw" className="btn" href={sent ? sent.wa : '#'} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
            <a id="cm" className="btn o" href={sent ? sent.mail : '#'}>Send via Email</a>
          </div>
          <button className="btn o" id="cl" style={{ padding: 9 }} onClick={() => { setCart({}); setSent(null); }}>Clear List</button>
        </div>
      </aside>
      <div id="ts" className={toast ? 'on' : ''}>{toast}</div>
    </Ctx.Provider>
  );
}
