import { useTheme } from '../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const escuro = theme === 'dark'

  return (
    <button
      type="button"
      className="tema-botao"
      onClick={toggleTheme}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      <span aria-hidden="true">{escuro ? '☾' : '☀'}</span>
      {escuro ? 'Escuro' : 'Claro'}
    </button>
  )
}
