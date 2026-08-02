# Livro-Razão · Educador Financeiro IA

Aplicação web em **React + TypeScript** que coleta uma simulação financeira em um
formulário de múltiplas etapas e usa a **API do Google Gemini** para gerar um
diagnóstico personalizado: pontuação de saúde financeira, pontos fortes, pontos de
atenção, recomendações práticas e próximos passos.

## Funcionalidades

- Formulário em 5 etapas (dados pessoais, renda, despesas, dívidas/reservas, objetivo)
  com indicador de progresso e validação básica.
- Cálculo local (sem IA) de métricas objetivas: saldo mensal, taxa de poupança,
  comprometimento com dívidas e meses de reserva de emergência.
- Envio dessas métricas para o **Google Gemini**, que devolve um diagnóstico
  estruturado em JSON (pontuação, diagnóstico, recomendações e próximos passos).
- Tema **claro/escuro** com persistência da preferência no navegador.
- **Persistência automática** do progresso do formulário e do último resultado em
  `localStorage` — é possível fechar a aba e continuar depois.
- Identidade visual própria ("Livro-Razão"): tipografia de documento bancário,
  paleta em tons de papel + verde, e um "carimbo" circular que resume a pontuação
  de saúde financeira.

## Como rodar localmente

Pré-requisitos: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

## Configurando a IA (Google Gemini)

A aplicação pede, na primeira geração de diagnóstico, que você cole sua própria
chave de API do Gemini. Ela é salva **apenas no `localStorage` do seu navegador**
e as chamadas são feitas diretamente do navegador para a Google — nada passa por
um servidor intermediário deste projeto.

1. Acesse o [Google AI Studio](https://aistudio.google.com/app/apikey) e crie uma
   chave gratuita.
2. Cole a chave quando o app solicitar.

> **Importante para produção:** expor uma chave de API diretamente no front-end é
> aceitável para prototipagem e uso pessoal, mas não é recomendado para uma
> aplicação pública, pois qualquer pessoa pode inspecionar o tráfego do navegador
> e reutilizar a chave. Para um ambiente de produção, crie um backend simples
> (ex.: uma função serverless) que guarde a chave em uma variável de ambiente e
> repasse as requisições para a API do Gemini.

## Estrutura do projeto

```
src/
├── components/
│   ├── steps/              # As 5 etapas do formulário
│   ├── ApiKeyModal.tsx
│   ├── LoadingAnalysis.tsx
│   ├── ResultsDashboard.tsx
│   ├── SimulationForm.tsx
│   ├── StepIndicator.tsx
│   └── ThemeToggle.tsx
├── context/
│   └── ThemeContext.tsx    # Tema claro/escuro com persistência
├── hooks/
│   └── useLocalStorage.ts  # Hook genérico de persistência
├── services/
│   └── geminiService.ts    # Integração com a API do Google Gemini
├── types/
│   └── index.ts            # Tipos compartilhados
├── utils/
│   └── financialCalculations.ts  # Métricas financeiras calculadas localmente
├── App.tsx
├── index.css                # Sistema de design (tema Livro-Razão)
└── main.tsx
```

## Build para produção

```bash
npm run build
npm run preview
```

## Aviso

Os diagnósticos são gerados por um modelo de IA e têm caráter educativo. Eles não
substituem a orientação de um profissional de finanças certificado.
