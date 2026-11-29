import { useState } from 'react'
import { BRAND_ASSETS } from '../data/content'

interface BrandLogoProps {
  /** classes da <img> (altura). A largura acompanha a proporção do arquivo. */
  className?: string
}

/**
 * Logo oficial da Amerie. Se o arquivo ainda não estiver em /public/brand
 * (ou falhar ao carregar), mostra a marca em texto com o gradiente, que era o
 * comportamento anterior — assim o header nunca fica com uma imagem quebrada.
 */
export default function BrandLogo({ className = 'h-8 lg:h-9 w-auto' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className="text-xl font-heading font-bold tracking-tight">
        <span className="gradient-text">Amerie</span>
      </span>
    )
  }

  return (
    <img
      src={BRAND_ASSETS.logo}
      alt="Amerie"
      className={className}
      onError={() => setFailed(true)}
      draggable={false}
    />
  )
}
