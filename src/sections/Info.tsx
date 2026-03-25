/* ============================================================
   Info Section v2 — No emojis, refined minimal
   ============================================================ */
import { useEffect, useRef } from 'react'
import './Info.css'
import '../App.css'

const INFO = [
  {
    label: '01',
    title: 'Prazo de Encomenda',
    text: 'Pedidos aceitos até 31 de março. Após essa data não será possível garantir disponibilidade.',
  },
  {
    label: '02',
    title: 'Confirmação',
    text: 'É necessário 50% de sinal para confirmar o pedido. Sem sinal, o pedido não é reservado.',
  },
  {
    label: '03',
    title: 'Retirada ou Entrega',
    text: 'Retire no local sem custo adicional. Entrega disponível com taxa de acordo com a região.',
  },
  {
    label: '04',
    title: 'Formas de Pagamento',
    text: 'Pix ou dinheiro. Facilidade para você fechar seu pedido sem complicações.',
  },
]

export default function Info() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('info--in')
          el.querySelectorAll<HTMLElement>('.info-item').forEach((item, i) => {
            item.style.transitionDelay = `${i * 0.1}s`
          })
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="info" id="informacoes" ref={ref} aria-label="Informações Importantes">
      <div className="info__inner container">

        {/* Header */}
        <div className="info__head">
          <span className="eyebrow">Antes de Pedir</span>
          <h2 className="section-title">
            Informações<br />
            <em>Importantes</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="info__grid" role="list">
          {INFO.map((item) => (
            <div key={item.label} className="info-item" role="listitem">
              <span className="info-item__num">{item.label}</span>
              <hr className="info-item__rule" />
              <h3 className="info-item__title">{item.title}</h3>
              <p className="info-item__text">{item.text}</p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="info__cta">
          <p className="info__cta-label">Pronto para garantir o seu?</p>
          <a
            href="https://wa.me/18981087097?text=Olá!%20Quero%20fazer%20um%20pedido%20de%20ovo%20de%20Páscoa!"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa info__btn"
            aria-label="Fazer pedido pelo WhatsApp"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.524 5.849L0 24l6.335-1.502A11.946 11.946 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.015-1.374l-.36-.214-3.728.884.936-3.618-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
            </svg>
            Fazer Pedido
          </a>
        </div>

      </div>
    </section>
  )
}
