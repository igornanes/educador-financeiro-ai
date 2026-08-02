import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { ThemeToggle } from './components/ThemeToggle'
import { SimulationForm } from './components/SimulationForm'
import { LoadingAnalysis } from './components/LoadingAnalysis'
import { ResultsDashboard } from './components/ResultsDashboard'
import { ApiKeyModal } from './components/ApiKeyModal'
import { useLocalStorage } from './hooks/useLocalStorage'
import { calcularMetricas } from './utils/financialCalculations'
import { analisarComGemini, GeminiServiceError } from './services/geminiService'
import type { AIAnalysis, AppScreen, FinancialData } from './types'

const DADOS_INICIAIS: FinancialData = {
  pessoal: { nome: '', idade: '', ocupacao: '' },
  renda: { rendaMensal: '', rendaExtra: '' },
  despesas: {
    moradia: '',
    alimentacao: '',
    transporte: '',
    saude: '',
    educacao: '',
    lazer: '',
    outras: '',
  },
  dividasReservas: {
    temDividas: false,
    totalDividas: '',
    parcelaMensalDividas: '',
    reservaAtual: '',
    poupancaMensal: '',
  },
  objetivo: {
    tipoObjetivo: 'reserva_emergencia',
    descricaoObjetivo: '',
    valorAlvo: '',
    prazoMeses: '',
  },
}

function AppConteudo() {
  const [dadosFormulario, setDadosFormulario, limparFormulario] = useLocalStorage<FinancialData>(
    'educador-financeiro:formulario',
    DADOS_INICIAIS
  )
  const [resultado, setResultado, limparResultado] = useLocalStorage<AIAnalysis | null>(
    'educador-financeiro:resultado',
    null
  )
  const [apiKey, setApiKey] = useLocalStorage<string>('educador-financeiro:api-key', '')

  const [tela, setTela] = useState<AppScreen>(resultado ? 'resultados' : 'formulario')
  const [mostrarModalApiKey, setMostrarModalApiKey] = useState(false)
  const [erro, setErro] = useState('')

  const metricasAtuais = calcularMetricas(dadosFormulario)

  const gerarDiagnostico = async (chave: string) => {
    setErro('')
    setTela('carregando')
    try {
      const analise = await analisarComGemini(dadosFormulario, metricasAtuais, chave)
      setResultado(analise)
      setTela('resultados')
    } catch (e) {
      const mensagem =
        e instanceof GeminiServiceError ? e.message : 'Ocorreu um erro inesperado ao gerar a análise.'
      setErro(mensagem)
      setTela('formulario')
    }
  }

  const aoFinalizarFormulario = () => {
    if (!apiKey) {
      setMostrarModalApiKey(true)
      return
    }
    gerarDiagnostico(apiKey)
  }

  const aoSalvarApiKey = (chave: string) => {
    setApiKey(chave)
    setMostrarModalApiKey(false)
    gerarDiagnostico(chave)
  }

  const reiniciarTudo = () => {
    limparFormulario()
    limparResultado()
    setErro('')
    setTela('formulario')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-marca">
          <span className="app-marca__selo">IA</span>
          <h1>Livro-Razão · Educador Financeiro</h1>
        </div>
        <ThemeToggle />
      </header>

      <main className="app-main">
        <div className="pagina">
          {erro && <div className="mensagem-erro">{erro}</div>}

          {tela === 'formulario' && (
            <SimulationForm
              dados={dadosFormulario}
              aoAlterarDados={setDadosFormulario}
              aoFinalizar={aoFinalizarFormulario}
            />
          )}

          {tela === 'carregando' && <LoadingAnalysis />}

          {tela === 'resultados' && resultado && (
            <ResultsDashboard
              metricas={metricasAtuais}
              analise={resultado}
              aoReiniciar={reiniciarTudo}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        Os diagnósticos são gerados por IA e têm caráter educativo — não substituem a orientação de
        um profissional de finanças certificado.
      </footer>

      {mostrarModalApiKey && <ApiKeyModal onSalvar={aoSalvarApiKey} />}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppConteudo />
    </ThemeProvider>
  )
}
