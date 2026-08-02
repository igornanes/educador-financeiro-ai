import type { AIAnalysis, FinancialData, FinancialMetrics } from '../types'
import { formatarMoeda, formatarPercentual } from '../utils/financialCalculations'

const MODELO = 'gemini-2.0-flash'
const ENDPOINT_BASE = `https://generativelanguage.googleapis.com/v1beta/models/${MODELO}:generateContent`

export class GeminiServiceError extends Error {}

function montarPrompt(dados: FinancialData, metricas: FinancialMetrics): string {
  const { pessoal, objetivo, dividasReservas } = dados

  return `
Você é um educador financeiro experiente, empático e direto, que atende pessoas no Brasil.
Analise a simulação financeira abaixo e devolva SOMENTE um JSON válido (sem markdown, sem
comentários, sem texto fora do JSON), seguindo exatamente este formato:

{
  "pontuacaoSaude": number (0 a 100),
  "resumoDiagnostico": string (2 a 4 frases, tom acolhedor e direto, em português do Brasil),
  "pontosFortes": string[] (2 a 4 itens curtos),
  "pontosDeAtencao": string[] (2 a 4 itens curtos),
  "recomendacoes": [
    { "titulo": string, "descricao": string (1 a 2 frases, prática e específica), "severidade": "positivo" | "atencao" | "critico" }
  ] (3 a 5 itens),
  "proximosPassos": string[] (3 a 5 ações concretas e sequenciais para os próximos 30 dias)
}

Dados da pessoa:
- Nome: ${pessoal.nome || 'não informado'}
- Idade: ${pessoal.idade || 'não informada'}
- Ocupação: ${pessoal.ocupacao || 'não informada'}

Situação financeira mensal:
- Renda total: ${formatarMoeda(metricas.rendaTotal)}
- Despesas + dívidas totais: ${formatarMoeda(metricas.despesaTotal)}
- Saldo mensal (renda - despesas - dívidas): ${formatarMoeda(metricas.saldoMensal)}
- Taxa de poupança sobre a renda: ${formatarPercentual(metricas.taxaPoupanca)}
- Comprometimento da renda com dívidas: ${formatarPercentual(metricas.comprometimentoDividas)}
- Possui dívidas ativas: ${dividasReservas.temDividas ? 'sim' : 'não'}
- Reserva de emergência atual cobre aproximadamente ${metricas.mesesDeReserva.toFixed(1)} meses de gastos

Objetivo financeiro informado:
- Tipo: ${objetivo.tipoObjetivo}
- Descrição: ${objetivo.descricaoObjetivo || 'não informada'}
- Valor alvo: ${objetivo.valorAlvo ? formatarMoeda(Number(objetivo.valorAlvo.replace(',', '.')) || 0) : 'não informado'}
- Prazo desejado: ${objetivo.prazoMeses || 'não informado'} meses
${
  metricas.mesesParaObjetivo !== undefined
    ? `- No ritmo de poupança atual, o objetivo seria atingido em aproximadamente ${metricas.mesesParaObjetivo.toFixed(1)} meses`
    : ''
}

Regras importantes:
- Baseie a pontuação de saúde financeira nos números reais acima (saldo mensal, taxa de poupança,
  comprometimento com dívidas e meses de reserva), não invente dados que não foram fornecidos.
- Seja específico e evite clichês genéricos ("faça um orçamento") sem contexto prático.
- Use linguagem simples, acolhedora e sem jargão técnico desnecessário.
- Responda em português do Brasil.
`.trim()
}

/** Remove possíveis blocos de código markdown (```json ... ```) que o modelo às vezes adiciona. */
function limparRespostaJson(texto: string): string {
  return texto
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/```\s*$/, '')
    .trim()
}

function validarAnalise(objeto: unknown): objeto is AIAnalysis {
  if (!objeto || typeof objeto !== 'object') return false
  const a = objeto as Partial<AIAnalysis>
  return (
    typeof a.pontuacaoSaude === 'number' &&
    typeof a.resumoDiagnostico === 'string' &&
    Array.isArray(a.pontosFortes) &&
    Array.isArray(a.pontosDeAtencao) &&
    Array.isArray(a.recomendacoes) &&
    Array.isArray(a.proximosPassos)
  )
}

/**
 * Envia os dados da simulação para o modelo Gemini e retorna um diagnóstico
 * financeiro estruturado. Lança GeminiServiceError com mensagens amigáveis
 * em caso de falha (chave inválida, limite de uso, resposta mal formatada etc).
 */
export async function analisarComGemini(
  dados: FinancialData,
  metricas: FinancialMetrics,
  apiKey: string
): Promise<AIAnalysis> {
  if (!apiKey) {
    throw new GeminiServiceError('Informe sua chave de API do Google Gemini para gerar a análise.')
  }

  const prompt = montarPrompt(dados, metricas)

  let resposta: Response
  try {
    resposta = await fetch(`${ENDPOINT_BASE}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.6,
          responseMimeType: 'application/json',
        },
      }),
    })
  } catch (erro) {
    throw new GeminiServiceError(
      'Não foi possível conectar à API do Gemini. Verifique sua conexão com a internet e tente novamente.'
    )
  }

  if (!resposta.ok) {
    if (resposta.status === 400 || resposta.status === 403) {
      throw new GeminiServiceError(
        'Chave de API inválida ou sem permissão. Confira a chave informada e tente novamente.'
      )
    }
    if (resposta.status === 429) {
      throw new GeminiServiceError(
        'Limite de uso da API do Gemini atingido no momento. Aguarde alguns instantes e tente novamente.'
      )
    }
    throw new GeminiServiceError(`A API do Gemini retornou um erro inesperado (código ${resposta.status}).`)
  }

  const corpo = await resposta.json()
  const textoResposta: string | undefined = corpo?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!textoResposta) {
    throw new GeminiServiceError('A IA não retornou nenhum conteúdo. Tente gerar a análise novamente.')
  }

  let analiseBruta: unknown
  try {
    analiseBruta = JSON.parse(limparRespostaJson(textoResposta))
  } catch (erro) {
    throw new GeminiServiceError('Não foi possível interpretar a resposta da IA. Tente novamente.')
  }

  if (!validarAnalise(analiseBruta)) {
    throw new GeminiServiceError('A resposta da IA veio em um formato inesperado. Tente novamente.')
  }

  const analise = analiseBruta as AIAnalysis
  return {
    ...analise,
    pontuacaoSaude: Math.max(0, Math.min(100, Math.round(analise.pontuacaoSaude))),
  }
}
