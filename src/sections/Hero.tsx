/* ============================================================
   Hero Section v2 — Full-screen editorial cover
   ============================================================ */
import { useEffect, useRef } from 'react'
import './Hero.css'
import '../App.css'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const t = setTimeout(() => el.classList.add('hero--in'), 80)
    return () => clearTimeout(t)
  }, [])

  const scrollDown = () =>
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" ref={ref} aria-label="Doceletta — Cardápio de Páscoa">

      {/* Background full-bleed image */}
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src="/images/ovo_browling_brigadeiro.jpg"
          alt=""
          className="hero__bg-img"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero__bg-gradient" />
      </div>

      {/* Top bar */}
      <header className="hero__topbar container">
        <img
          src="/images/logo_doce_letta.webp"
          alt="Doceletta Confeitaria"
          className="hero__topbar-logo"
          width="120"
          height="60"
          loading="eager"
        />
        <nav className="hero__topbar-nav" aria-label="Navegação principal">
          <a href="#produtos" className="hero__nav-link">Cardápio</a>
          <a href="#informacoes" className="hero__nav-link">Informações</a>
          <a
            href="https://wa.me/18981087097"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__nav-link hero__nav-link--cta"
          >
            Pedidos
          </a>
        </nav>
      </header>

      {/* Main editorial content */}
      <div className="hero__main container">
        <div className="hero__copy">
          <span className="eyebrow hero__eyebrow">Cardápio · Páscoa 2026</span>
          <h1 className="hero__title">
            <em>Ovos</em> de<br />
            Páscoa<br />
            <span className="hero__title-accent">Artesanais</span>
          </h1>
          <p className="hero__desc">
            Chocolate nobre. Recheios gourmet.<br />
            Feitos com atenção a cada detalhe.
          </p>
          <div className="hero__actions">
            <button onClick={scrollDown} className="btn-wa hero__cta">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 12h18M13 6l6 6-6 6"/>
              </svg>
              Ver Cardápio
            </button>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="hero__strip" aria-hidden="true">
          <div className="hero__strip-item">
            <img src="/images/ovo_brigadeiro_morango.jpg" alt="" loading="eager" />
          </div>
          <div className="hero__strip-item">
            <img src="/images/ovo_chocolate_branco.webp" alt="" loading="eager" />
          </div>
          <div className="hero__strip-item">
            <img src="/images/ovo_brigadeiro_outro.webp" alt="" loading="eager" />
          </div>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="hero__bar container" aria-hidden="true">
        <span className="hero__bar-item">Encomendas até 31/03</span>
        <span className="hero__bar-sep">·</span>
        <span className="hero__bar-item">300g por unidade</span>
        <span className="hero__bar-sep">·</span>
        <span className="hero__bar-item">R$ 95 – R$ 105</span>
        <span className="hero__bar-sep">·</span>
        <span className="hero__bar-item">Pix · Dinheiro</span>
      </div>

    </section>
  )
}
