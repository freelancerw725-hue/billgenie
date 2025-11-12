import '../styles/globals.css'
import '../lib/i18n'
import { QueryClient, QueryClientProvider } from 'react-query'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import i18n from '../lib/i18n'
import { AuthProvider } from '../hooks/useAuth'

export default function App({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        cacheTime: 1000 * 60 * 10, // 10 minutes
      },
    },
  }))

  const router = useRouter()

  // Prevent hydration mismatch by ensuring i18n is ready
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    // Ensure i18n is initialized before rendering
    const handleLanguageChange = (lng) => {
      // Force re-render when language changes
      setMounted(false)
      setTimeout(() => setMounted(true), 0)
    }

    i18n.on('languageChanged', handleLanguageChange)

    // Initialize mounted state
    setMounted(true)

    return () => {
      i18n.off('languageChanged', handleLanguageChange)
    }
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </QueryClientProvider>
  )
}
