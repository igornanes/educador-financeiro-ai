import type { AIAnalysis, FinancialMetrics } from '../types'
import { formatarMoeda, formatarPercentual } from '../utils/financialCalculations'

interface Props {
  metricas: FinancialMetrics
  analise: AIAnalysis
  aoReiniciar: () => void
}

function severidadeDoCarimbo(pontuacao: number): 'positivo' | 'atencao' | 'critico' {
  if (pontuacao >= 70) return 'positivo'
  if (pontuacao >= 40) return 'atencao'
  return 'critico'
}

export function ResultsDashboard({ metricas, analise, aoReiniciar }: Props) {
  const severidade = severidadeDoCarimbo(analise.pontuacaoSaude)

  return (
    <div className="ledger-card">
      <div className="resultados__topo">
        <div className={`carimbo carimbo--${severidade}`} aria-hidden="true">
          <span className="carimbo__numero">{analise.pontuacaoSaude}</span>
          <span className="carimbo__legenda">de 100</span>
        </div>
        <div className="resultados__resumo">
          <h2>Diagnóstico financeiro</h2>
          <p>{analise.resumoDiagnostico}</p>
        </div>
      </div>

      <div className="metricas-grade">
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Renda total</div>
          <div className="metrica-item__valor">{formatarMoeda(metricas.rendaTotal)}</div>
        </div>
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Despesas + dívidas</div>
          <div className="metrica-item__valor">{formatarMoeda(metricas.despesaTotal)}</div>
        </div>
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Saldo mensal</div>
          <div
            className={`metrica-item__valor ${
              metricas.saldoMensal >= 0 ? 'metrica-item__valor--positivo' : 'metrica-item__valor--negativo'
            }`}
          >
            {formatarMoeda(metricas.saldoMensal)}
          </div>
        </div>
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Taxa de poupança</div>
          <div className="metrica-item__valor">{formatarPercentual(metricas.taxaPoupanca)}</div>
        </div>
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Comprometido com dívidas</div>
          <div className="metrica-item__valor">{formatarPercentual(metricas.comprometimentoDividas)}</div>
        </div>
        <div className="metrica-item">
          <div className="metrica-item__rotulo">Reserva cobre</div>
          <div className="metrica-item__valor">{metricas.mesesDeReserva.toFixed(1)} meses</div>
        </div>
      </div>

      <div className="duas-colunas">
        <div>
          <div className="lista-titulo lista-titulo--verde">Pontos fortes</div>
          <ul className="lista-simples">
            {analise.pontosFortes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="lista-titulo lista-titulo--ambar">Pontos de atenção</div>
          <ul className="lista-simples">
            {analise.pontosDeAtencao.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="secao-titulo">Recomendações</h3>
      <div className="recomendacoes">
        {analise.recomendacoes.map((rec) => (
          <div key={rec.titulo} className={`recomendacao recomendacao--${rec.severidade}`}>
            <div className="recomendacao__titulo">{rec.titulo}</div>
            <div className="recomendacao__descricao">{rec.descricao}</div>
          </div>
        ))}
      </div>

      <h3 className="secao-titulo">Próximos passos (30 dias)</h3>
      <ol className="checklist">
        {analise.proximosPassos.map((passo) => (
          <li key={passo}>{passo}</li>
        ))}
      </ol>

      <div className="rodape-resultados">
        <button type="button" className="botao botao--fantasma" onClick={aoReiniciar}>
          Refazer simulação do zero
        </button>
      </div>
    </div>
  )
}
