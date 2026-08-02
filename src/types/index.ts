// Tema visual da aplicação
export type Theme = 'light' | 'dark'

// Etapas do formulário de simulação
export type StepId = 'pessoal' | 'renda' | 'despesas' | 'dividasReservas' | 'objetivo'

export interface PersonalInfo {
  nome: string
  idade: string
  ocupacao: string
}

export interface IncomeInfo {
  rendaMensal: string
  rendaExtra: string
}

export interface ExpensesInfo {
  moradia: string
  alimentacao: string
  transporte: string
  saude: string
  educacao: string
  lazer: string
  outras: string
}

export interface DebtsAndSavingsInfo {
  temDividas: boolean
  totalDividas: string
  parcelaMensalDividas: string
  reservaAtual: string
  poupancaMensal: string
}

export type GoalType =
  | 'reserva_emergencia'
  | 'quitar_dividas'
  | 'comprar_bem'
  | 'aposentadoria'
  | 'viagem'
  | 'outro'

export interface GoalInfo {
  tipoObjetivo: GoalType
  descricaoObjetivo: string
  valorAlvo: string
  prazoMeses: string
}

// Estrutura completa dos dados coletados na simulação
export interface FinancialData {
  pessoal: PersonalInfo
  renda: IncomeInfo
  despesas: ExpensesInfo
  dividasReservas: DebtsAndSavingsInfo
  objetivo: GoalInfo
}

// Métricas calculadas localmente a partir dos dados informados
export interface FinancialMetrics {
  rendaTotal: number
  despesaTotal: number
  saldoMensal: number
  taxaPoupanca: number // percentual da renda que sobra/é poupado
  comprometimentoDividas: number // percentual da renda comprometido com dívidas
  mesesDeReserva: number // quantos meses de despesas a reserva atual cobre
  mesesParaObjetivo?: number
}

// Nível de severidade usado para colorir cartões de recomendação/risco
export type Severity = 'positivo' | 'atencao' | 'critico'

export interface Recommendation {
  titulo: string
  descricao: string
  severidade: Severity
}

// Resposta estruturada esperada da IA generativa
export interface AIAnalysis {
  pontuacaoSaude: number // 0 a 100
  resumoDiagnostico: string
  pontosFortes: string[]
  pontosDeAtencao: string[]
  recomendacoes: Recommendation[]
  proximosPassos: string[]
}

export type AppScreen = 'formulario' | 'carregando' | 'resultados'
