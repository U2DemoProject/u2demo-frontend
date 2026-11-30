import { Component } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// Last-resort fallback so an unexpected render error shows a recoverable screen
// instead of a blank page. Rendered inside LanguageProvider so it can translate.
function Fallback() {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-brand-gray-dark">{t('Something went wrong.')}</h1>
      <p className="max-w-md text-sm text-brand-gray-medium">
        {t('An unexpected error occurred. Please reload the page.')}
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="cursor-pointer rounded-full bg-brand-purple-light px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium"
      >
        {t('Reload')}
      </button>
    </div>
  )
}

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // Surfaced in the console for diagnostics; a real deployment would also send
    // this to an error-reporting service.
    console.error('Unhandled UI error:', error, info)
  }

  render() {
    return this.state.hasError ? <Fallback /> : this.props.children
  }
}
