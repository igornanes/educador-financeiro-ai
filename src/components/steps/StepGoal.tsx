import type { GoalInfo, GoalType } from '../../types'

interface Props {
  valor: GoalInfo
  aoAlterar: (valor: GoalInfo) => void
}

const OPCOES_OBJETIVO: Array<{ valor: GoalType; rotulo: string }> = [
  { valor: 'reserva_emergencia', rotulo: 'Reserva de emergência' },
  { valor: 'quitar_dividas', rotulo: 'Quitar dívidas' },
  { valor: 'comprar_bem', rotulo: 'Comprar um bem' },
  { valor: 'aposentadoria', rotulo: 'Aposentadoria' },
  { valor: 'viagem', rotulo: 'Viagem' },
  { valor: 'outro', rotulo: 'Outro' },
]

export function StepGoal({ valor, aoAlterar }: Props) {
  const atualizar = <K extends keyof GoalInfo>(campo: K, novoValor: GoalInfo[K]) => {
    aoAlterar({ ...valor, [campo]: novoValor })
  }

  return (
    <div className="form-etapa">
      <h2>Seu objetivo financeiro</h2>
      <p className="form-etapa__descricao">
        Por último, conte qual meta você quer alcançar. A IA vai comparar sua capacidade de poupança
        atual com esse objetivo.
      </p>

      <div className="campo-grupo">
        <div className="campo">
          <label>Tipo de objetivo</label>
          <div className="radio-grupo" role="radiogroup" aria-label="Tipo de objetivo financeiro">
            {OPCOES_OBJETIVO.map((opcao) => (
              <label
                key={opcao.valor}
                className={`radio-opcao ${
                  valor.tipoObjetivo === opcao.valor ? 'radio-opcao--selecionada' : ''
                }`}
              >
                <input
                  type="radio"
                  name="tipoObjetivo"
                  checked={valor.tipoObjetivo === opcao.valor}
                  onChange={() => atualizar('tipoObjetivo', opcao.valor)}
                />
                {opcao.rotulo}
              </label>
            ))}
          </div>
        </div>

        <div className="campo">
          <label htmlFor="descricaoObjetivo">Descreva seu objetivo em poucas palavras</label>
          <textarea
            id="descricaoObjetivo"
            value={valor.descricaoObjetivo}
            onChange={(e) => atualizar('descricaoObjetivo', e.target.value)}
            placeholder="Ex: Juntar 6 meses de despesas para me sentir seguro(a)"
          />
        </div>

        <div className="campo-grupo campo-grupo--duas-colunas">
          <div className="campo">
            <label htmlFor="valorAlvo">Valor alvo (R$)</label>
            <input
              id="valorAlvo"
              type="text"
              inputMode="decimal"
              value={valor.valorAlvo}
              onChange={(e) => atualizar('valorAlvo', e.target.value)}
              placeholder="Ex: 15000"
            />
          </div>
          <div className="campo">
            <label htmlFor="prazoMeses">Prazo desejado (meses)</label>
            <input
              id="prazoMeses"
              type="number"
              min={1}
              value={valor.prazoMeses}
              onChange={(e) => atualizar('prazoMeses', e.target.value)}
              placeholder="Ex: 12"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
