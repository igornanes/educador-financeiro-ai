interface StepIndicatorProps {
  rotulos: string[]
  etapaAtual: number // índice baseado em 0
}

export function StepIndicator({ rotulos, etapaAtual }: StepIndicatorProps) {
  return (
    <div className="step-indicador" role="list" aria-label="Progresso do formulário">
      {rotulos.map((rotulo, indice) => {
        const concluida = indice < etapaAtual
        const ativa = indice === etapaAtual
        const preenchimento = concluida ? '100%' : ativa ? '55%' : '0%'

        return (
          <div
            key={rotulo}
            role="listitem"
            className={`step-indicador__item ${ativa ? 'step-indicador__item--ativo' : ''}`}
          >
            <span className="step-indicador__rotulo">
              {String(indice + 1).padStart(2, '0')} · {rotulo}
            </span>
            <div className="step-indicador__barra">
              <span style={{ width: preenchimento }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
