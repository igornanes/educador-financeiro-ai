import type { DebtsAndSavingsInfo } from '../../types'

interface Props {
  valor: DebtsAndSavingsInfo
  aoAlterar: (valor: DebtsAndSavingsInfo) => void
}

export function StepDebtsSavings({ valor, aoAlterar }: Props) {
  const atualizar = <K extends keyof DebtsAndSavingsInfo>(campo: K, novoValor: DebtsAndSavingsInfo[K]) => {
    aoAlterar({ ...valor, [campo]: novoValor })
  }

  return (
    <div className="form-etapa">
      <h2>Dívidas e reservas</h2>
      <p className="form-etapa__descricao">
        Esses números pesam bastante no diagnóstico: mostram sua margem de segurança e o quanto do
        seu orçamento já está comprometido.
      </p>

      <div className="campo-grupo">
        <div className="campo">
          <label>Você tem dívidas ativas hoje?</label>
          <div className="radio-grupo" role="radiogroup" aria-label="Possui dívidas ativas">
            {[
              { rotulo: 'Sim', valor: true },
              { rotulo: 'Não', valor: false },
            ].map((opcao) => (
              <label
                key={String(opcao.valor)}
                className={`radio-opcao ${
                  valor.temDividas === opcao.valor ? 'radio-opcao--selecionada' : ''
                }`}
              >
                <input
                  type="radio"
                  name="temDividas"
                  checked={valor.temDividas === opcao.valor}
                  onChange={() => atualizar('temDividas', opcao.valor)}
                />
                {opcao.rotulo}
              </label>
            ))}
          </div>
        </div>

        {valor.temDividas && (
          <div className="campo-grupo campo-grupo--duas-colunas">
            <div className="campo">
              <label htmlFor="totalDividas">Total de dívidas em aberto</label>
              <input
                id="totalDividas"
                type="text"
                inputMode="decimal"
                value={valor.totalDividas}
                onChange={(e) => atualizar('totalDividas', e.target.value)}
                placeholder="Ex: 8000"
              />
            </div>
            <div className="campo">
              <label htmlFor="parcelaMensalDividas">Parcela mensal total das dívidas</label>
              <input
                id="parcelaMensalDividas"
                type="text"
                inputMode="decimal"
                value={valor.parcelaMensalDividas}
                onChange={(e) => atualizar('parcelaMensalDividas', e.target.value)}
                placeholder="Ex: 450"
              />
            </div>
          </div>
        )}

        <div className="campo-grupo campo-grupo--duas-colunas">
          <div className="campo">
            <label htmlFor="reservaAtual">Reserva de emergência atual</label>
            <input
              id="reservaAtual"
              type="text"
              inputMode="decimal"
              value={valor.reservaAtual}
              onChange={(e) => atualizar('reservaAtual', e.target.value)}
              placeholder="Ex: 3000"
            />
          </div>
          <div className="campo">
            <label htmlFor="poupancaMensal">Quanto consegue poupar por mês</label>
            <input
              id="poupancaMensal"
              type="text"
              inputMode="decimal"
              value={valor.poupancaMensal}
              onChange={(e) => atualizar('poupancaMensal', e.target.value)}
              placeholder="Ex: 300"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
