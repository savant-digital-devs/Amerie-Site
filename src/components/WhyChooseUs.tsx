import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { FEATURES } from '../data/content'

export default function WhyChooseUs() {
  return (
    <section id="diferenciais" className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <span className="text-xs font-medium text-muted-foreground tracking-[0.2em] uppercase">
            Por que nos escolher
          </span>
          <h2 className="text-3xl lg:text-4xl font-heading font-black mt-3 text-foreground leading-tight max-w-xl mx-auto">
            O que nos torna <span className="gradient-text">diferentes</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.05}>
              <div className="group bg-background p-8 hover:bg-secondary/40 transition-colors duration-300 cursor-pointer h-full">
                {/* gradiente só no fundo do ícone, numa camada com fade de opacidade
                    (background-image não anima direto); o resto do card não muda */}
                <div className="relative w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-6 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 gradient-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <feature.icon className="relative w-5 h-5 text-muted-foreground group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.text}</p>
                <div className="flex items-center gap-1 mt-5 text-xs font-semibold text-foreground/50 group-hover:text-foreground transition-colors duration-300">
                  Saiba mais
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
