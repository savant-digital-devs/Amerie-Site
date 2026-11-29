import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react'
import Reveal from '../components/Reveal'
import { CASES } from '../data/cases'

export default function CaseDetailPage() {
  const { slug } = useParams()
  const index = CASES.findIndex((c) => c.slug === slug)

  if (index === -1) return <Navigate to="/cases" replace />

  const item = CASES[index]
  const next = CASES[(index + 1) % CASES.length]
  const hasIllustrative = item.resultados.some((r) => r.ilustrativo)
  const [destaque, ...demaisImagens] = item.galeria

  return (
    <div className="bg-background">
      {/* hero com a capa do case */}
      <section
        className="relative flex items-end min-h-[70vh] lg:min-h-[80vh] pt-32 pb-14 lg:pb-20 px-6 lg:px-8 overflow-hidden"
        style={{ background: item.placeholderBg }}
      >
        <img src={item.capa} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para cases
          </Link>
          <span className="block text-xs font-medium uppercase tracking-[0.2em] text-white/70">
            {item.segmento}
          </span>
          <h1 className="mt-3 text-4xl lg:text-7xl font-heading font-black text-white leading-[1.05] max-w-4xl">
            {item.nome}
          </h1>
          <p className="mt-5 text-lg lg:text-2xl text-white/85 font-light max-w-2xl">
            {item.complementoTitulo}
          </p>
        </div>
      </section>

      {/* ficha técnica */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Cliente', value: item.nome },
            { label: 'Segmento', value: item.segmento },
            { label: 'Serviços', value: item.servicos.join(' · ') },
            { label: 'Período', value: item.periodo },
          ].map((f) => (
            <div key={f.label}>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {f.label}
              </span>
              <p className="mt-2 text-sm lg:text-base font-semibold text-foreground">{f.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* sobre + desafio */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <Reveal direction="left">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">O projeto</span>
          <p className="mt-4 text-lg lg:text-xl text-foreground leading-relaxed">{item.complementoTexto}</p>
        </Reveal>
        <Reveal direction="right">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">O desafio</span>
          <p className="mt-4 text-lg lg:text-xl text-muted-foreground leading-relaxed">{item.desafio}</p>
        </Reveal>
      </section>

      {/* imagem de destaque */}
      {destaque && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal scale>
            <img
              src={destaque.src}
              alt={destaque.alt}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover rounded-3xl bg-secondary"
            />
          </Reveal>
        </section>
      )}

      {/* estratégia */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <Reveal className="text-center mb-12">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Estratégia</span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-heading font-black text-foreground">
            Como a <span className="gradient-text">Amerie</span> fez acontecer
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {item.estrategia.map((step, i) => (
            <Reveal key={step.titulo} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border p-7">
                <span className="gradient-text font-heading font-black text-3xl">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-heading font-bold text-foreground">{step.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* resultados */}
      <section className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <Reveal className="text-center mb-12">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">Resultados</span>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-10 text-center">
            {item.resultados.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.08}>
                <p className="text-5xl lg:text-6xl font-heading font-black">
                  {r.valor}
                  {r.ilustrativo && <span className="text-2xl align-top">*</span>}
                </p>
                <p className="mt-2 text-sm lg:text-base text-white/85">{r.label}</p>
              </Reveal>
            ))}
          </div>
          {hasIllustrative && (
            <p className="mt-10 text-center text-xs text-white/70">* Números ilustrativos, em validação.</p>
          )}
        </div>
      </section>

      {/* galeria */}
      {demaisImagens.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid md:grid-cols-2 gap-6">
          {demaisImagens.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.08}>
              <img src={g.src} alt={g.alt} loading="lazy" className="w-full aspect-square object-cover rounded-3xl bg-secondary" />
            </Reveal>
          ))}
        </section>
      )}

      {/* depoimento — só aparece se houver um real cadastrado */}
      {item.depoimento && (
        <section className="max-w-3xl mx-auto px-6 lg:px-8 pb-16 lg:pb-24 text-center">
          <Reveal>
            <Quote className="w-10 h-10 mx-auto text-muted-foreground" strokeWidth={1.5} />
            <p className="mt-6 text-xl lg:text-2xl font-heading font-semibold text-foreground leading-snug">
              “{item.depoimento.texto}”
            </p>
            <p className="mt-6 text-sm font-semibold text-foreground">{item.depoimento.autor}</p>
            <p className="text-sm text-muted-foreground">{item.depoimento.cargo}</p>
          </Reveal>
        </section>
      )}

      {/* CTA + próximo case */}
      <section className="bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <h2 className="text-3xl lg:text-4xl font-heading font-black text-foreground leading-tight">
              Sua marca pode ser o <span className="gradient-text">próximo case</span>
            </h2>
            <Link
              to="/contato"
              className="mt-8 inline-flex items-center gap-2 gradient-bg text-white font-medium px-8 py-4 rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              Quero um case assim para minha marca
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>

          {next.slug !== item.slug && (
            <Reveal direction="right">
              <Link
                to={`/cases/${next.slug}`}
                className="group relative flex items-end h-56 lg:h-64 rounded-3xl overflow-hidden p-7 cursor-pointer"
                style={{ background: next.placeholderBg }}
              >
                <img
                  src={next.capa}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/10" />
                <div className="relative z-10 text-white">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">Próximo case</span>
                  <p className="mt-1 text-2xl font-heading font-extrabold inline-flex items-center gap-2">
                    {next.nome}
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  )
}
