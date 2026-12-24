import { Link, Navigate, useParams } from 'react-router-dom';
import { CorpPage, PolicyStub } from './CorpPage';
import { legalDocs } from './content';

/** §13.4 — index of every policy; published text only where counsel has approved it. */
export function LegalCentrePage() {
  return (
    <CorpPage
      def={{
        path: '/legal-centre',
        eyebrow: 'Legal & policy centre',
        title: 'Legal & policies',
        lede: 'Policies and terms governing the website, the Super App and our services.',
        image: '/images/legal-justice.jpg',
        blocks: [
          { t: 'notice', body: 'All legal documents are reviewed and approved by qualified counsel before publication. Documents marked “being finalised” will appear once approved.' },
          {
            t: 'cards',
            heading: 'Policies',
            items: legalDocs.map((d) => ({
              title: d.title,
              body: d.live ? 'Published' : 'Being finalised',
              to: d.live ?? `/legal-centre/${d.slug}`,
            })),
            cols: 3,
          },
        ],
      }}
    />
  );
}

export function LegalDocRoute() {
  const { slug } = useParams();
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) return <Navigate to="/legal-centre" replace />;
  if (doc.live) return <Navigate to={doc.live} replace />;
  return (
    <>
      <PolicyStub title={doc.title} />
      <p className="shell corp-muted" style={{ paddingBottom: 40 }}>
        <Link to="/legal-centre">← All policies</Link>
      </p>
    </>
  );
}
