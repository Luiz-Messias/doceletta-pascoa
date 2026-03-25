/* ============================================================
   Products Section v2 — Editorial list
   ============================================================ */
import ProductCard from '../components/ProductCard'
import './Products.css'

const PRODUCTS = [
  {
    name: 'Ovo Ninho com Nutella',
    tagline: 'Creme · Avelã',
    description:
      'Casca de chocolate nobre, recheio de brigadeiro de Ninho bem cremoso, Nutella generosa e finalizado com Kinder Bueno.',
    price: 'R$ 105,00',
    weight: '300g',
    image: '/images/ovo_chocolate_branco.webp',
    imageAlt: 'Ovo Ninho com Nutella e Kinder Bueno',
  },
  {
    name: 'Ovo Brigadeiro',
    tagline: 'Clássico · Gourmet',
    description:
      'Casca de chocolate nobre, brigadeiro gourmet equilibrado e super saboroso, finalizado com granulado nobre.',
    price: 'R$ 95,00',
    weight: '300g',
    image: '/images/ovo_brigadeiro_outro.webp',
    imageAlt: 'Ovo de Páscoa de Brigadeiro Gourmet',
  },
  {
    name: 'Ovo Ferrero',
    tagline: 'Avelã · Amendoim',
    description:
      'Casca de chocolate nobre, brigadeiro gourmet, camada de Nutella e amendoim, finalizado com Ferrero Rocher.',
    price: 'R$ 105,00',
    weight: '300g',
    image: '/images/ovo_browling_brigadeiro.jpg',
    imageAlt: 'Ovo Ferrero Rocher com Nutella',
  },
  {
    name: 'Ovo Dois Amores',
    tagline: 'Brigadeiro · Ninho',
    description:
      'Para quem ama os dois! Brigadeiro gourmet e brigadeiro de Ninho formando uma combinação irresistível. Finalizado com morangos frescos.',
    price: 'R$ 95,00',
    weight: '300g',
    image: '/images/ovo_brigadeiro_morango.jpg',
    imageAlt: 'Ovo Dois Amores com Morangos Frescos',
  },
  // {
  //   name: 'Ovo Kids',
  //   tagline: 'Kinder · Fini · M&Ms',
  //   description:
  //     'Casca de chocolate nobre, brigadeiro gourmet e finalizado com as guloseimas que as crianças mais amam.',
  //   price: 'R$ 105,00',
  //   weight: '300g',
  //   image: '/images/ovo_brigadeiro.jpg',
  //   imageAlt: 'Ovo Kids com Kinder e MMs',
  // },
  // {
  //   name: 'Ovo Maracujá',
  //   tagline: 'Tropical · Azedinho',
  //   description:
  //     'Para os amantes de um toque cítrico. Mousse de maracujá cremosa, finalizada com brigadeiro gourmet na medida certa.',
  //   price: 'R$ 95,00',
  //   weight: '300g',
  //   image: '/images/ovo_morango_brigadeiro.jpg',
  //   imageAlt: 'Ovo de Maracujá com Mousse',
  // },
]

export default function Products() {
  return (
    <section className="products" id="produtos" aria-label="Cardápio de Ovos de Páscoa">

      {/* Section header */}
      <div className="products__head container">
        <div className="products__head-left">
          <span className="eyebrow">Páscoa 2026</span>
          <h2 className="section-title">Nosso<br /><em>Cardápio</em></h2>
        </div>
        <div className="products__head-right">
          <p className="section-sub">
            Cada ovo é montado individualmente,<br />
            com ingredientes selecionados<br />
            e muito cuidado artesanal.
          </p>
        </div>
      </div>

      <hr className="rule rule--gold" />

      {/* Product cards */}
      <div className="products__list">
        {PRODUCTS.map((p, i) => (
          <ProductCard key={p.name} index={i} {...p} />
        ))}
      </div>

    </section>
  )
}
