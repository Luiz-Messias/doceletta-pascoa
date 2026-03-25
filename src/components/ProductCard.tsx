/* ============================================================
   ProductCard v2 — Magazine editorial layout
   Each card: full-width, image-dominant, with text overlay
   ============================================================ */
import { useEffect, useRef } from 'react'
import '../App.css'
import './ProductCard.css'

interface ProductCardProps {
  index: number
  name: string
  tagline: string
  description: string
  price: string
  weight: string
  image: string
  imageAlt: string
}

const WA = '18981087097'

function WaIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.524 5.849L0 24l6.335-1.502A11.946 11.946 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.015-1.374l-.36-.214-3.728.884.936-3.618-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
    </svg>
  )
}

export default function ProductCard({
  index,
  name,
  tagline,
  description,
  price,
  weight,
  image,
  imageAlt,
}: ProductCardProps) {
  const ref = useRef<HTMLElement>(null)
  const waLink = `https://wa.me/${WA}?text=${encodeURIComponent(`Olá! Tenho interesse no ${name}`)}`
  const num = String(index + 1).padStart(2, '0')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('pc--in'); io.disconnect() } },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className="pc"
      style={{ '--delay': `${index * 0.06}s` } as React.CSSProperties}
      aria-label={name}
    >
      {/* Image */}
      <div className="pc__img-wrap" aria-hidden="true">
        <img
          src={image}
          alt={imageAlt}
          className="pc__img"
          loading="lazy"
          decoding="async"
        />
        <div className="pc__img-veil" />
      </div>

      {/* Content */}
      <div className="pc__body">
        {/* Index + tagline */}
        <div className="pc__meta">
          <span className="pc__num">{num}</span>
          <span className="pc__tagline">{tagline}</span>
        </div>

        {/* Name */}
        <h3 className="pc__name">{name}</h3>

        {/* Description */}
        <p className="pc__desc">{description}</p>

        {/* Footer */}
        <div className="pc__foot">
          <div className="pc__price-block">
            <span className="pc__price">{price}</span>
            <span className="pc__weight">{weight}</span>
          </div>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-wa" aria-label={`Pedir ${name} pelo WhatsApp`}>
            <WaIcon />
            Pedir
          </a>
        </div>
      </div>
    </article>
  )
}
