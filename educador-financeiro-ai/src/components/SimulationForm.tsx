import { useState } from 'react'
import type { FinancialData } from '../types'
import { StepIndicator } from './StepIndicator'
import { StepPersonalInfo } from './steps/StepPersonalInfo'
import { StepIncome } from './steps/StepIncome'
import { StepExpenses } from './steps/StepExpenses'
import { StepDebtsSavings } from './steps/StepDebtsSavings'
import { StepGoal } from './steps/StepGoal'

const ROTULOS_ETAPAS = ['Pessoal', 'Renda', 'Despesas', 'Dívidas', 'Objetivo']

interface Props {
  dados: FinancialData
  aoAlterarDados: (dados: FinancialData) => void
  aoFinalizar: () => void
}

export function SimulationForm({ dados, aoAlterarDados, aoFinalizar }: Props) {
  const [etapa, setEtapa] = useState(0)
  const ultimaEtapa = etapa === ROTULOS_ETAPAS.length - 1

  const validarEtapaAtual = (): boolean => {
    if (etapa === 1) {
      return dados.renda.rendaMensal.trim() !== ''
    }
    return true
  }

  const avancar = () => {
    if (!validarEtapaAtual()) return
    if (ultimaEtapa) {
      aoFinalizar()
    } else {
      setEtapa((atual) => Math.min(atual + 1, ROTULOS_ETAPAS.length - 1))
    }
  }

  const voltar = () => setEtapa((atual) => Math.max(atual - 1, 0))

  return (
    <div className="ledger-card">
      <StepIndicator rotulos={ROTULOS_ETAPAS} etapaAtual={etapa} />

      {etapa === 0 && (
        <StepPersonalInfo
          valor={dados.pessoal}
          aoAlterar={(pessoal) => aoAlterarDados({ ...dados, pessoal })}
        />
      )}
      {etapa === 1 && (
        <StepIncome valor={dados.renda} aoAlterar={(renda) => aoAlterarDados({ ...dados, renda })} />
      )}
      {etapa === 2 && (
        <StepExpenses
          valor={dados.despesas}
          aoAlterar={(despesas) => aoAlterarDados({ ...dados, despesas })}
        />
      )}
      {etapa === 3 && (
        <StepDebtsSavings
          valor={dados.dividasReservas}
          aoAlterar={(dividasReservas) => aoAlterarDados({ ...dados, dividasReservas })}
        />
      )}
      {etapa === 4 && (
        <StepGoal
          valor={dados.objetivo}
          aoAlterar={(objetivo) => aoAlterarDados({ ...dados, objetivo })}
        />
      )}

      {etapa === 1 && dados.renda.rendaMensal.trim() === '' && (
        <p className="campo__ajuda" style={{ marginTop: -6 }}>
          Informe ao menos a renda mensal fixa para continuar.
        </p>
      )}

      <div className="botoes-navegacao">
        <button type="button" className="botao botao--secundario" onClick={voltar} disabled={etapa === 0}>
          Voltar
        </button>
        <button
          type="button"
          className="botao botao--primario"
          onClick={avancar}
          disabled={!validarEtapaAtual()}
        >
          {ultimaEtapa ? 'Gerar diagnóstico com IA' : 'Continuar'}
        </button>
      </div>
    </div>
  )
}
