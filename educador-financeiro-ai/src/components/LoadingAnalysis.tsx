import { useEffect, useState } from 'react'

const MENSAGENS = [
  'Somando renda e despesas...',
  'Calculando sua taxa de poupança...',
  'Avaliando o comprometimento com dívidas...',
  'Consultando o educador financeiro com IA...',
  'Preparando recomendações personalizadas...',
]

export function LoadingAnalysis() {
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((atual) => (atual + 1) % MENSAGENS.length)
    }, 1800)
    return () => clearInterval(intervalo)
  }, [])

  return (
    <div className="ledger-card carregando" role="status" aria-live="polite">
      <div className="carregando__selo" aria-hidden="true" />
      <p className="carregando__texto">{MENSAGENS[indice]}</p>
    </div>
  )
}
