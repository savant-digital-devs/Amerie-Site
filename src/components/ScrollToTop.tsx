import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * O React Router não reseta o scroll ao trocar de rota: ao abrir um case a
 * partir do meio da listagem, a página nova abria no meio. Aqui voltamos ao
 * topo a cada mudança de rota — exceto quando há hash (/#contato), que é
 * tratado pela própria página (Home) com rolagem até a seção.
 *
 * behavior 'instant' porque o html tem scroll-behavior: smooth; sem isso a
 * troca de página faria uma animação de rolagem até o topo.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
