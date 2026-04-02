import { useState } from 'react'
import { Home, Mic, UserCheck, QrCode, Settings } from 'lucide-react'
import HomeScreen from './components/HomeScreen'
import VoiceRecordScreen from './components/VoiceRecordScreen'
import FaceAuthScreen from './components/FaceAuthScreen'
import PaymentScreen from './components/PaymentScreen'
import { gerarOSMock, mockServicos } from './data/mockData'

type Screen = 'home' | 'record' | 'auth' | 'payment'

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home')
  const [activeOS, setActiveOS] = useState<any>(null)

  const handleStartOS = () => {
    setCurrentScreen('record')
  }

  const handleVoiceComplete = (transcription: string) => {
    // Usar dados mock para criar O.S.
    const newOS = gerarOSMock()
    newOS.transcricaoOriginal = transcription
    setActiveOS(newOS)
    setCurrentScreen('auth')
  }

  const handleAuthComplete = () => {
    // Adicionar serviços mock aleatórios
    const servicosSelecionados = mockServicos
      .sort(() => Math.random() - 0.5)
      .slice(0, 2 + Math.floor(Math.random() * 2)) // 2-3 serviços
    
    const total = servicosSelecionados.reduce((sum, svc) => sum + svc.valor, 0)
    
    const updatedOS = {
      ...activeOS,
      servicos: servicosSelecionados,
      total: total,
      status: 'aguardando-pagamento' as const
    }
    setActiveOS(updatedOS)
    setCurrentScreen('payment')
  }

  const handlePaymentComplete = () => {
    alert('Pagamento confirmado! O.S. será impressa automaticamente.')
    setActiveOS(null)
    setCurrentScreen('home')
  }

  const navItems = [
    { id: 'home', icon: Home, label: 'Início', active: currentScreen === 'home' },
    { id: 'record', icon: Mic, label: 'Gravar', active: currentScreen === 'record' },
    { id: 'auth', icon: UserCheck, label: 'Autenticar', active: currentScreen === 'auth' },
    { id: 'payment', icon: QrCode, label: 'Pagar', active: currentScreen === 'payment' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pitstop-dark to-gray-900">
      {/* Header */}
      <header className="glass-effect p-4 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-pitstop-blue to-blue-400 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">PS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PitStopAI Totem</h1>
              <p className="text-sm text-gray-400">Modo Oficina Pro</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-pitstop-green rounded-full animate-pulse"></div>
              <span className="text-gray-300">Online</span>
            </div>
            <button className="btn-secondary flex items-center space-x-2">
              <Settings size={18} />
              <span>Config</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 md:p-6">
        {currentScreen === 'home' && (
          <HomeScreen onStartOS={handleStartOS} activeOS={activeOS} />
        )}
        
        {currentScreen === 'record' && (
          <VoiceRecordScreen 
            onComplete={handleVoiceComplete}
            onBack={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'auth' && (
          <FaceAuthScreen 
            onComplete={handleAuthComplete}
            onBack={() => setCurrentScreen('record')}
          />
        )}
        
        {currentScreen === 'payment' && (
          <PaymentScreen 
            os={activeOS}
            onComplete={handlePaymentComplete}
            onBack={() => setCurrentScreen('auth')}
          />
        )}
      </main>

      {/* Bottom Navigation - Tablet Optimized */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-gray-800 p-3">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-around">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id as Screen)}
                className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 touch-target ${
                  item.active 
                    ? 'bg-pitstop-blue/20 text-pitstop-blue' 
                    : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                }`}
              >
                <item.icon size={24} />
                <span className="text-xs mt-1 font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Status Bar */}
      <div className="fixed top-4 right-4 hidden md:block">
        <div className="flex items-center space-x-3 text-sm">
          {activeOS && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-pitstop-yellow rounded-full animate-pulse"></div>
                <span className="text-gray-300">OS: {activeOS.id}</span>
                <span className="text-pitstop-yellow font-semibold">
                  R$ {activeOS.total?.toFixed(2) || '0.00'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
