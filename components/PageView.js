import RfqForm from '@/components/RfqForm';

// Page content lives in /content/html/<slug>.html (edit text there). The contact page has a
// <!--RFQ--> marker where the interactive quotation form (components/RfqForm.js) is inserted.
export default function PageView({ page }) {
  const parts = page.html.split('<!--RFQ-->');
  return (
    <>
      {page.ld.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: parts[0] }} />
        {parts.length > 1 && <RfqForm />}
        {parts.length > 1 && <div dangerouslySetInnerHTML={{ __html: parts[1] }} />}
      </main>
    </>
  );
}
