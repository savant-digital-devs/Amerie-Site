import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { CASES, renderBold } from '../data/cases'

const headline = 'Comunicando com propósito'

export default function CasesPage() {
  return (
    <div className="bg-background">
      {/* hero */}
      <section className="pt-40 pb-14 lg:pt-48 lg:pb-20 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium text-muted-foreground tracking-[0.2em] uppercase"
        >
          Cases
        </motion.span>

        <h1 className="mt-4 text-4xl lg:text-6xl font-heading font-black text-foreground leading-tight max-w-3xl mx-auto">
          {headline.split(' ').map((word, i) => (
            <motion.span
              key={word + i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block mx-1.5 ${i === 1 ? 'gradient-text' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>
      </section>

      {/* cases — cards verticais; a descrição aparece no hover.
          Em touch (sem hover) a descrição fica sempre visível. */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 lg:pb-32">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASES.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.08}>
              <Link
                to={`/cases/${item.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                style={{ background: item.placeholderBg }}
              >
                <img
                  src={item.capa}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* escurece a base pra garantir leitura do texto, mais forte no hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />

                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                    {item.segmento}
                  </span>
                  <h2 className="mt-1.5 text-xl lg:text-2xl font-heading font-extrabold">{item.nome}</h2>

                  {/* grid-rows 0fr → 1fr anima a altura sem precisar medir o conteúdo */}
                  <div className="grid grid-rows-[1fr] pointer-fine:grid-rows-[0fr] pointer-fine:group-hover:grid-rows-[1fr] pointer-fine:group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                    <div className="overflow-hidden">
                      <p className="pt-3 text-sm leading-relaxed text-white/85">
                        {renderBold(item.cardContent)}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                        Visualizar projeto
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
