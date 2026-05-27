export function About({ nav }) {
  return (
    <div className="page-enter">
      <section style={{ padding: '80px 32px 56px', borderBottom: '1px solid var(--line)', background: 'var(--bg-soft)' }}>
        <div style={{ maxWidth: 920 }}>
          <div style={{ fontSize: 13, color: 'var(--accent)', marginBottom: 14, fontWeight: 600 }}>Rayane — depuis 2024</div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px, 7vw, 96px)', lineHeight: 0.96, letterSpacing: '-0.035em' }}>
            Le matériel<br />qui mérite votre temps.
          </h1>
          <p style={{ marginTop: 28, fontSize: 18, lineHeight: 1.7, color: 'var(--fg-mute)', maxWidth: 680 }}>
            Rayane n'est pas un revendeur de plus. C'est une sélection. Nous testons chaque produit dans nos ateliers avant de le proposer.
            Latence, durabilité, ergonomie, finitions. Si ça passe, vous le verrez sur le site. Sinon, il n'existe pas.
          </p>
        </div>
      </section>

      <section style={{ padding: '56px 32px', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[
            ['58',     'Wilayas couvertes'],
            ['24-48h', 'Livraison Alger'],
            ['24',     'Mois de garantie'],
            ['< 1h',   'Temps de réponse'],
          ].map(([n, l], i) => (
            <div key={i}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1, color: 'var(--accent)', letterSpacing: '-0.03em' }}>{n}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginTop: 8 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '56px 32px', borderBottom: '1px solid var(--line)' }}>
        <h2 style={{ margin: '0 0 40px', fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4.5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em' }}>
          Comment on bosse.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {[
            { n: '01', t: 'Tests en atelier',  d: "Chaque produit passe par notre banc de test. Latence, polling, temps de réponse, durabilité des switches. Mesurés." },
            { n: '02', t: 'Prix transparents', d: "Pas de marketing gonflé. Vous payez le matos, la garantie, et le service. Rien d'autre." },
            { n: '03', t: 'Service local',     d: "SAV en Algérie. Pas d'envoi à l'étranger. Réparation ou échange traité par notre équipe en 5 jours max." },
          ].map((c, i) => (
            <div key={i}>
              <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>— {c.n}</div>
              <h3 style={{ margin: '14px 0 12px', fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em' }}>{c.t}</h3>
              <p style={{ margin: 0, color: 'var(--fg-mute)', lineHeight: 1.7, fontSize: 14 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '72px 32px', textAlign: 'center', background: 'var(--surface-inv)', color: 'var(--fg-inv)' }}>
        <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>Notre promesse</div>
        <h2 style={{ margin: '18px auto 0', maxWidth: 920, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(32px, 5vw, 64px)', lineHeight: 1.05, letterSpacing: '-0.035em' }}>
          Du matériel qui dure.<br />Un service qui répond.
        </h2>
        <button
          onClick={() => nav.go({ page: 'category', slug: 'all' })}
          style={{
            marginTop: 36,
            background: 'var(--accent)',
            color: 'var(--accent-fg)',
            border: 'none',
            padding: '15px 28px',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: 8,
          }}
        >
          Explorer la boutique →
        </button>
      </section>
    </div>
  );
}
