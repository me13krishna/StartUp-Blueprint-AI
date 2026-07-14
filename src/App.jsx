import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { LandingPage } from './pages/LandingPage'
import { GeneratePage } from './pages/GeneratePage'
import { useDarkMode } from './hooks/useDarkMode'

export default function App() {
  const { isDark, toggle } = useDarkMode()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar isDark={isDark} onToggleDark={toggle} />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/generate" element={<GeneratePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
