import type { PersonalInfo } from '../../types'

interface Props {
  valor: PersonalInfo
  aoAlterar: (valor: PersonalInfo) => void
}

export function StepPersonalInfo({ valor, aoAlterar }: Props) {
  const atualizar = (campo: keyof PersonalInfo, novoValor: string) => {
    aoAlterar({ ...valor, [campo]: novoValor })
  }

  return (
    <div className="form-etapa">
      <h2>Sobre você</h2>
      <p className="form-etapa__descricao">
        Esses dados ajudam a personalizar o tom da análise. Nenhuma informação sai do seu navegador
        além do necessário para gerar o diagnóstico.
      </p>

      <div className="campo-grupo">
        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            value={valor.nome}
            onChange={(e) => atualizar('nome', e.target.value)}
            placeholder="Como podemos te chamar?"
          />
        </div>

        <div className="campo-grupo campo-grupo--duas-colunas">
          <div className="campo">
            <label htmlFor="idade">Idade</label>
            <input
              id="idade"
              type="number"
              min={0}
              value={valor.idade}
              onChange={(e) => atualizar('idade', e.target.value)}
              placeholder="Ex: 32"
            />
          </div>
          <div className="campo">
            <label htmlFor="ocupacao">Ocupação</label>
            <input
              id="ocupacao"
              type="text"
              value={valor.ocupacao}
              onChange={(e) => atualizar('ocupacao', e.target.value)}
              placeholder="Ex: Analista de sistemas"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
