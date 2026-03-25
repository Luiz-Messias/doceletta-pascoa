/* ============================================================
   Footer v2 — Minimal luxury
   ============================================================ */
import './Footer.css'
import '../App.css'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">

        {/* Top: brand + nav */}
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src="/images/logo_doce_letta.webp"
              alt="Doceletta Confeitaria"
              className="footer__logo"
              width="90"
              height="45"
              loading="lazy"
            />
            <p className="footer__tagline">Confeitaria Artesanal</p>
          </div>

          <nav className="footer__nav" aria-label="Links do rodapé">
            <a href="#produtos" className="footer__link">Cardápio</a>
            <a href="#informacoes" className="footer__link">Informações</a>
            <a
              href="https://wa.me/18981087097"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link footer__link--gold"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <hr className="rule" />

        {/* Bottom: copy */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Doceletta Confeitaria
          </p>
          <p className="footer__copy footer__copy--dim">
            Encomendas até 31 de março · Pix ou Dinheiro
          </p>
        </div>

      </div>
    </footer>
  )
}
