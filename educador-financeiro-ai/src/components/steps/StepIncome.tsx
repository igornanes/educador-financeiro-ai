import type { IncomeInfo } from '../../types'

interface Props {
  valor: IncomeInfo
  aoAlterar: (valor: IncomeInfo) => void
}

export function StepIncome({ valor, aoAlterar }: Props) {
  const atualizar = (campo: keyof IncomeInfo, novoValor: string) => {
    aoAlterar({ ...valor, [campo]: novoValor })
  }

  return (
    <div className="form-etapa">
      <h2>Sua renda</h2>
      <p className="form-etapa__descricao">
        Informe valores mensais aproximados, em reais. Pode usar vírgula para os centavos.
      </p>

      <div className="campo-grupo">
        <div className="campo">
          <label htmlFor="rendaMensal">Renda mensal fixa (salário líquido)</label>
          <input
            id="rendaMensal"
            type="text"
            inputMode="decimal"
            value={valor.rendaMensal}
            onChange={(e) => atualizar('rendaMensal', e.target.value)}
            placeholder="Ex: 4500"
          />
        </div>

        <div className="campo">
          <label htmlFor="rendaExtra">Renda extra mensal (freelas, aluguel, etc.)</label>
          <input
            id="rendaExtra"
            type="text"
            inputMode="decimal"
            value={valor.rendaExtra}
            onChange={(e) => atualizar('rendaExtra', e.target.value)}
            placeholder="Ex: 600 (ou deixe em branco)"
          />
          <span className="campo__ajuda">Some tudo o que entra além do salário fixo.</span>
        </div>
      </div>
    </div>
  )
}
