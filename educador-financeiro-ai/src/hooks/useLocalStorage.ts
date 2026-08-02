import { useEffect, useState } from 'react'

/**
 * Hook genérico que sincroniza um estado do React com o localStorage do navegador.
 * Serve tanto para persistir o progresso do formulário quanto o resultado da análise,
 * permitindo que a pessoa usuária feche a aba e volte depois sem perder o que preencheu.
 */
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  const [valor, setValor] = useState<T>(() => {
    try {
      const armazenado = window.localStorage.getItem(chave)
      return armazenado ? (JSON.parse(armazenado) as T) : valorInicial
    } catch (erro) {
      console.warn(`Não foi possível ler "${chave}" do localStorage:`, erro)
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor))
    } catch (erro) {
      console.warn(`Não foi possível salvar "${chave}" no localStorage:`, erro)
    }
  }, [chave, valor])

  const limpar = () => {
    window.localStorage.removeItem(chave)
    setValor(valorInicial)
  }

  return [valor, setValor, limpar] as const
}
