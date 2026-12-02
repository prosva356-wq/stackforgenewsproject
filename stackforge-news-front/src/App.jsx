import { AudioPlayerProvider } from './context/AudioPlayerContext'
import { AuthProvider } from './context/AuthContext'
import { EditionProvider } from './context/EditionContext'
import { ToastProvider } from './context/ToastContext'
import AppRouter from './routes/AppRouter'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <EditionProvider>
          <AudioPlayerProvider>
            <AppRouter />
          </AudioPlayerProvider>
        </EditionProvider>
      </ToastProvider>
    </AuthProvider>
  )
}
