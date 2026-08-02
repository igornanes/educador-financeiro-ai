import type { ExpensesInfo } from '../../types'

interface Props {
  valor: ExpensesInfo
  aoAlterar: (valor: ExpensesInfo) => void
}

const CAMPOS: Array<{ chave: keyof ExpensesInfo; rotulo: string; exemplo: string }> = [
  { chave: 'moradia', rotulo: 'Moradia (aluguel, financiamento, contas)', exemplo: 'Ex: 1200' },
  { chave: 'alimentacao', rotulo: 'Alimentação', exemplo: 'Ex: 800' },
  { chave: 'transporte', rotulo: 'Transporte', exemplo: 'Ex: 350' },
  { chave: 'saude', rotulo: 'Saúde', exemplo: 'Ex: 250' },
  { chave: 'educacao', rotulo: 'Educação', exemplo: 'Ex: 200' },
  { chave: 'lazer', rotulo: 'Lazer', exemplo: 'Ex: 300' },
  { chave: 'outras', rotulo: 'Outras despesas', exemplo: 'Ex: 150' },
]

export function StepExpenses({ valor, aoAlterar }: Props) {
  const atualizar = (campo: keyof ExpensesInfo, novoValor: string) => {
    aoAlterar({ ...valor, [campo]: novoValor })
  }

  return (
    <div className="form-etapa">
      <h2>Suas despesas mensais</h2>
      <p className="form-etapa__descricao">
        Vale a pena olhar o extrato do último mês para preencher com mais precisão. Pode deixar 0 ou
        em branco o que não se aplica.
      </p>

      <div className="campo-grupo campo-grupo--duas-colunas">
        {CAMPOS.map(({ chave, rotulo, exemplo }) => (
          <div className="campo" key={chave}>
            <label htmlFor={chave}>{rotulo}</label>
            <input
              id={chave}
              type="text"
              inputMode="decimal"
              value={valor[chave]}
              onChange={(e) => atualizar(chave, e.target.value)}
              placeholder={exemplo}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
