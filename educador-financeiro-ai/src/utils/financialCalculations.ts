import type { FinancialData, FinancialMetrics } from '../types'

/** Converte strings de input (aceitando vírgula decimal) em número seguro. */
export function paraNumero(valor: string | undefined): number {
  if (!valor) return 0
  const normalizado = valor.replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, '')
  const numero = parseFloat(normalizado)
  return Number.isFinite(numero) ? numero : 0
}

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function formatarPercentual(valor: number): string {
  return `${valor.toFixed(1).replace('.', ',')}%`
}

/**
 * Calcula, de forma 100% local (sem IA), os indicadores financeiros essenciais.
 * Esses números formam a base objetiva que depois é enviada para a IA generativa
 * interpretar e transformar em diagnóstico e recomendações.
 */
export function calcularMetricas(dados: FinancialData): FinancialMetrics {
  const rendaTotal = paraNumero(dados.renda.rendaMensal) + paraNumero(dados.renda.rendaExtra)

  const despesaTotal =
    paraNumero(dados.despesas.moradia) +
    paraNumero(dados.despesas.alimentacao) +
    paraNumero(dados.despesas.transporte) +
    paraNumero(dados.despesas.saude) +
    paraNumero(dados.despesas.educacao) +
    paraNumero(dados.despesas.lazer) +
    paraNumero(dados.despesas.outras)

  const parcelaDividas = dados.dividasReservas.temDividas
    ? paraNumero(dados.dividasReservas.parcelaMensalDividas)
    : 0

  const poupancaMensal = paraNumero(dados.dividasReservas.poupancaMensal)
  const reservaAtual = paraNumero(dados.dividasReservas.reservaAtual)

  const saldoMensal = rendaTotal - despesaTotal - parcelaDividas

  const taxaPoupanca = rendaTotal > 0 ? (poupancaMensal / rendaTotal) * 100 : 0
  const comprometimentoDividas = rendaTotal > 0 ? (parcelaDividas / rendaTotal) * 100 : 0
  const gastosMensaisTotais = despesaTotal + parcelaDividas
  const mesesDeReserva = gastosMensaisTotais > 0 ? reservaAtual / gastosMensaisTotais : 0

  const valorAlvo = paraNumero(dados.objetivo.valorAlvo)
  const faltaParaObjetivo = Math.max(valorAlvo - reservaAtual, 0)
  const mesesParaObjetivo =
    poupancaMensal > 0 && valorAlvo > 0 ? faltaParaObjetivo / poupancaMensal : undefined

  return {
    rendaTotal,
    despesaTotal: gastosMensaisTotais,
    saldoMensal,
    taxaPoupanca,
    comprometimentoDividas,
    mesesDeReserva,
    mesesParaObjetivo,
  }
}
