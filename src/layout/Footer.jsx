import { Icon } from '../components/Icon.jsx';
import { Logo } from './Logo.jsx';

const footerH = { fontSize: 13, color: 'var(--fg-inv)', margin: '0 0 18px', fontWeight: 600, opacity: 0.85 };
const footerUL = { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 };
const footerLink = { background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', textAlign: 'left', padding: 0, cursor: 'pointer', fontSize: 14 };
const socialBtn = { width: 36, height: 36, border: '1px solid rgba(255,255,255,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-inv)', cursor: 'pointer' };

export function Footer({ nav }) {
  return (
    <footer style={{ background: 'var(--surface-inv)', color: 'var(--fg-inv)', padding: '72px 32px 32px', marginTop: 80 }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <Logo />
            Rayane<span style={{ color: 'var(--accent)' }}>/</span>
          </div>
          <p style={{ marginTop: 18, color: 'rgba(255,255,255,0.6)', maxWidth: 340, lineHeight: 1.65, fontSize: 14 }}>
            La référence en périphériques tech en Algérie. Claviers, souris, audio, écrans — sélectionnés pour les pros, les gamers, et les créatifs.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 10 }}>
            <a style={socialBtn}><Icon name="instagram" size={16} /></a>
            <a style={socialBtn}><Icon name="facebook" size={16} /></a>
            <a style={socialBtn}><Icon name="youtube" size={16} /></a>
          </div>
        </div>

        <div>
          <h5 style={footerH}>Boutique</h5>
          <ul style={footerUL}>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'all' })} style={footerLink}>Tous les produits</button></li>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'keyboards' })} style={footerLink}>Claviers</button></li>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'mice' })} style={footerLink}>Souris</button></li>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'audio' })} style={footerLink}>Casques & Audio</button></li>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'monitors' })} style={footerLink}>Écrans</button></li>
            <li><button onClick={() => nav.go({ page: 'category', slug: 'all', filter: 'sale' })} style={footerLink}>Soldes</button></li>
          </ul>
        </div>

        <div>
          <h5 style={footerH}>Aide & Infos</h5>
          <ul style={footerUL}>
            <li><button onClick={() => nav.go({ page: 'about' })} style={footerLink}>À propos</button></li>
            <li><button style={footerLink}>Suivre ma commande</button></li>
            <li><button style={footerLink}>Livraison & retours</button></li>
            <li><button style={footerLink}>Garantie 24 mois</button></li>
            <li><button style={footerLink}>Support technique</button></li>
            <li><button style={footerLink}>Conditions générales</button></li>
            <li><button onClick={() => nav.go({ page: 'admin-login' })} style={{ ...footerLink, color: 'var(--accent)' }}>Espace admin</button></li>
          </ul>
        </div>

        <div>
          <h5 style={footerH}>Newsletter</h5>
          <p style={{ margin: '0 0 12px', fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
            Nouveaux drops, deals exclusifs. Pas de spam.
          </p>
          <div style={{ display: 'flex', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 6, overflow: 'hidden' }}>
            <input
              placeholder="votre email"
              style={{ flex: 1, background: 'transparent', color: 'inherit', border: 'none', padding: '10px 12px', outline: 'none', fontSize: 13 }}
            />
            <button style={{ background: 'var(--accent)', color: 'var(--accent-fg)', border: 'none', padding: '0 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              S'inscrire
            </button>
          </div>
          <div style={{ marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>+213 555 00 00 00</div>
          <div style={{ marginTop: 2, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>support@rayane.dz</div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1400,
          margin: '48px auto 0',
          paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: 12,
          color: 'rgba(255,255,255,0.45)',
        }}
      >
        <div>© 2026 Rayane — Tous droits réservés</div>
        <div style={{ display: 'flex', gap: 18 }}>
          <span>CIB · Edahabia · Paiement à la livraison</span>
          <span>Conçu en Algérie</span>
        </div>
      </div>
    </footer>
  );
}
