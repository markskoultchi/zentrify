import { Helmet } from 'react-helmet-async';

export default function SEOHead({ title, description }) {
  const fullTitle = title
    ? `${title} — Zentrify`
    : 'Zentrify — Find Your Center. Live with Intention.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}
