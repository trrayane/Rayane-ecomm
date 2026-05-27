export function TopBanner() {
  return (
    <div
      style={{
        background: 'var(--surface-inv)',
        color: 'var(--fg-inv)',
        padding: '9px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
        fontSize: 12,
      }}
    >
      <div style={{ display: 'flex', gap: 18, opacity: 0.7 }}>
        <span>FR — DA</span>
        <span style={{ opacity: 0.7 }}>Suivre ma commande</span>
      </div>
      <div style={{ flex: 1, textAlign: 'center', opacity: 0.85 }}>
        Livraison offerte dès 15 000 DA — paiement à la livraison — 58 wilayas
      </div>
      <div style={{ display: 'flex', gap: 18, opacity: 0.7 }}>
        <span>Support 7j/7</span>
        <span>+213 555 00 00</span>
      </div>
    </div>
  );
}
