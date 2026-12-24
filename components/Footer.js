import Link from 'next/link';
import { NAV, CATS, PHONE, TEL, EMAIL, ADDR } from '@/lib/site';

export default function Footer() {
  const quick = [...NAV, ['Laboratory Supplies Dehradun', '/laboratory-supplies-dehradun/']];
  return (
    <footer className="ft">
      <div className="fw">
        <div className="fg">
          <div>
            <img className="flogo" src="/images/logo.png" width="204" height="76" loading="lazy" alt="Edge Biogene" />
            <p>Laboratory equipment, hospital supplies and medical &amp; diagnostic products. B2B wholesale supply, multi-brand sourcing and customised procurement from Dehradun.</p>
          </div>
          <div><h4>Quick Links</h4><ul>{quick.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></div>
          <div>
            <h4>Product Categories</h4>
            <ul>
              {CATS.map(([s, n]) => <li key={s}><Link href={'/' + s + '/'}>{n}</Link></li>)}
              <li><Link href="/blood-collection-tubes/">Blood Collection Tubes</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul className="fc">
              <li>👤 Himanshu Sharma</li>
              <li>📞 <a href={'tel:' + TEL}>{PHONE}</a></li>
              <li>✉️ <a href={'mailto:' + EMAIL}>{EMAIL}</a></li>
              <li>📍 {ADDR}</li>
            </ul>
            <Link className="btn" style={{ marginTop: 10, padding: '10px 22px', fontSize: '.9rem' }} href="/contact/">Request a Quote</Link>
          </div>
        </div>
        <div className="fb">
          <span>© 2026 Edge Biogene. All rights reserved.</span>
          <span className="fl2"><Link href="/privacy-policy/">Privacy Policy</Link> · <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link> · <Link href="/delivery-returns/">Delivery &amp; Returns</Link></span>
          <a href="#main">↑ Back to top</a>
        </div>
      </div>
    </footer>
  );
}
