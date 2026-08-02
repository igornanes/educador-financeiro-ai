import { useState } from 'react'

interface ApiKeyModalProps {
  onSalvar: (chave: string) => void
}

export function ApiKeyModal({ onSalvar }: ApiKeyModalProps) {
  const [chave, setChave] = useState('')
  const [erro, setErro] = useState('')

  const confirmar = () => {
    if (chave.trim().length < 10) {
      setErro('Cole uma chave de API válida do Google Gemini.')
      return
    }
    onSalvar(chave.trim())
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-api">
      <div className="modal-conteudo">
        <h2 id="titulo-modal-api">Conecte sua chave do Gemini</h2>
        <p>
          Para gerar o diagnóstico personalizado, o Educador Financeiro usa a API do Google Gemini.
          Sua chave fica salva apenas neste navegador e é enviada diretamente do seu dispositivo para
          a Google — nunca passa por nenhum servidor nosso.
        </p>
        <p>
          Não tem uma chave ainda?{' '}
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">
            Crie uma gratuitamente no Google AI Studio
          </a>
          .
        </p>

        <div className="campo" style={{ marginTop: 16 }}>
          <label htmlFor="campo-api-key">Chave de API do Gemini</label>
          <input
            id="campo-api-key"
            type="text"
            placeholder="AIzaSy..."
            value={chave}
            onChange={(evento) => {
              setChave(evento.target.value)
              setErro('')
            }}
          />
        </div>

        {erro && <div className="mensagem-erro">{erro}</div>}

        <div className="botoes-navegacao">
          <span />
          <button type="button" className="botao botao--primario" onClick={confirmar}>
            Salvar e continuar
          </button>
        </div>
      </div>
    </div>
  )
}
