'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { track } from '@/lib/track';

// Adds behaviour to the server-rendered page content: scroll-reveal, products filter,
// image lightbox, client-side navigation for internal links and analytics events.
export default function Enhancer() {
  const path = usePathname();
  const router = useRouter();

  // runs after every page change
  useEffect(() => {
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 })
      : null;
    document.querySelectorAll('.rv:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

    const norm = (t) => (t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const syn = { vial: 'tube', vials: 'tube', tubes: 'tube', gloves: 'glove', syringes: 'syringe', kits: 'kit', strips: 'strip', needles: 'needle', containers: 'container', bottles: 'bottle', cotton: 'cotton', edta: 'edta', vacutainer: 'vacuum tube', vacutainers: 'vacuum tube' };
    const matchQ = (hay, query) => {
      const h = ' ' + norm(hay) + ' ';
      return norm(query).split(' ').filter(Boolean).every((w) => {
        const v = syn[w] || w;
        return h.includes(v) || h.replace(/ /g, '').includes(v.replace(/ /g, ''));
      });
    };
    const g = document.getElementById('pg'), q = document.getElementById('q'), pt = document.getElementById('pt');
    if (g && q && pt) {
      let f = 'all';
      let msg = document.getElementById('nores');
      if (!msg) {
        msg = document.createElement('div');
        msg.id = 'nores';
        msg.className = 'nores';
        msg.style.display = 'none';
        g.parentNode.insertBefore(msg, g.nextSibling);
      }
      const run = () => {
        let shown = 0;
        g.querySelectorAll('.pc').forEach((x) => {
          const hay = x.dataset.t + ' ' + (x.textContent || '');
          const hide = (f !== 'all' && x.dataset.c !== f) || !matchQ(hay, q.value);
          x.classList.toggle('hide', hide);
          if (!hide) { shown++; x.classList.add('in'); }
        });
        if (shown === 0) {
          msg.innerHTML = 'No product found for &ldquo;' + q.value.replace(/</g, '') + '&rdquo;. We source multi-brand products on request &mdash; <a href="/contact/">ask for a quotation</a> and we will arrange it.';
          msg.style.display = 'block';
        } else {
          msg.style.display = 'none';
        }
        return shown;
      };
      q.oninput = () => { run(); if (q.value.length > 2) track('search'); };
      pt.onclick = (e) => {
        const t = e.target.closest('.tab'); if (!t) return;
        f = t.dataset.f;
        pt.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === t));
        run();
      };
      const u = new URLSearchParams(location.search).get('q');
      if (u) {
        q.value = u;
        run();
        setTimeout(() => { const sec = document.getElementById('pt'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 350);
      }
    }
    const hs = document.querySelector('form.hsrch');
    if (hs) {
      hs.addEventListener('submit', () => track('search'));
      const input = hs.querySelector('input[name="q"]');
      if (input && !hs.querySelector('.sugg')) {
        hs.style.position = 'relative';
        const box = document.createElement('div');
        box.className = 'sugg';
        box.style.display = 'none';
        hs.appendChild(box);
        const PRODUCTS = ["Sterilized Swab Stick", "Disposable Syringe 3 ml / 5 ml", "Insulin Syringe 1 ml (40 IU)", "Vacuum Blood Collection Needle", "EDTA Blood Collection Tubes (K2 EDTA)", "Sterile Urine / Sample Container", "Petri Dish", "Glass Test Tube", "Filter Paper", "ESR / Graduated Glass Tubes", "Nitrile Gloves, Powder Free (M / L)", "Latex Examination Gloves", "Adhesive Spot Bandage (Medicated Dressings)", "10 Parameter Urine Strips", "Sharps Waste Container", "Microscope Glass Slides", "Plastic Pipette 1 ml", "Plain Blood Tube 4 ml (Clot Activator)", "Absorbent Cotton Wool I.P. 500 g", "Absorbent Cotton \u2013 Bulk Pack", "Absorbent Cotton Wool I.P./B.P. 500 g", "Hemoglobin Cuvettes (DiaSpect)", "Enterocheck-WB (Typhoid IgM)", "Aspen Rapid Immunoassay Test", "Hepacard \u2013 HBsAg Test", "Trustline Rapid Tests", "Malaria Pf/Pv Antigen Rapid Test", "Troponin-I Rapid Test (Oscar)", "Troponin T Sensitive (Roche cobas)", "Citrate Blood Collection Tube (Light Blue Top)", "Heparin Blood Collection Tube (Green Top)", "Fluoride Blood Collection Tube (Grey Top)", "Gel Clot Activator Tube (Yellow Top)", "ESR Blood Collection Tube (Black Top)", "Serum Separator Tube (Gold Top)", "Blood Bank Tube (Pink Top)", "Disposable Syringe 2 ml", "Disposable Syringe 3 ml", "Disposable Syringe 5 ml", "Disposable Syringe 10 ml", "Disposable Syringe 20 ml", "Hypodermic Needles", "Butterfly Scalp Vein Set", "IV Cannula", "Conical Centrifuge Tube 15 ml", "Conical Centrifuge Tube 50 ml", "Microcentrifuge Tubes", "Cryovial Tubes", "Glass Beaker", "Measuring Cylinder", "Micropipette Tips", "Wash Bottle", "Blood Lancets", "Alcohol Prep Swabs", "Tourniquet", "Vacuum Tube Holder", "Capillary Tubes", "Sputum Container", "Reagent Bottle (Amber)", "Cover Slips", "HIV 1/2 Rapid Test Kit"];
        const render = () => {
          const v = input.value.trim();
          if (v.length < 2) { box.style.display = 'none'; return; }
          const hits = PRODUCTS.filter((n) => matchQ(n, v)).slice(0, 8);
          if (!hits.length) {
            box.innerHTML = '<div class="sugg-none">No match in our listed products &mdash; press Search and we can source it for you.</div>';
          } else {
            box.innerHTML = hits.map((n) => '<a class="sugg-item" href="/products/?q=' + encodeURIComponent(n) + '">' + n + '</a>').join('');
          }
          box.style.display = 'block';
        };
        input.addEventListener('input', render);
        input.addEventListener('focus', render);
        document.addEventListener('click', (e) => { if (!hs.contains(e.target)) box.style.display = 'none'; });
      }
    }
    return () => io && io.disconnect();
  }, [path]);

  // global click handling (once)
  useEffect(() => {
    const lb = document.getElementById('lb');
    const onClick = (e) => {
      const img = e.target.closest('.pc .im img');
      if (img && lb) { lb.querySelector('img').src = img.src; lb.classList.add('on'); track('view_product'); return; }
      if (lb && e.target.closest('#lb')) { lb.classList.remove('on'); return; }
      const a = e.target.closest('a[href]');
      if (!a) return;
      const h = a.getAttribute('href') || '';
      if (h.indexOf('tel:') === 0) track('click_call');
      else if (h.indexOf('whatsapp.com') > -1 || h.indexOf('wa.me') > -1) track('click_whatsapp');
      // client-side navigation for links inside the server-rendered HTML
      if (h.charAt(0) === '/' && h.indexOf('//') !== 0 && !a.target && !/\.[a-z0-9]+$/i.test(h.split('?')[0]) && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.closest('nav,footer')) {
        e.preventDefault();
        router.push(h);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [router]);

  return null;
}
