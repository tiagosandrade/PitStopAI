import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, UserCheck, Key, X, Check, Shield, AlertCircle } from 'lucide-react'
import { mockMecanicos } from '../data/mockData'

interface FaceAuthScreenProps {
  onComplete: () => void
  onBack: () => void
}

export default function FaceAuthScreen({ onComplete, onBack }: FaceAuthScreenProps) {
  const [authMode, setAuthMode] = useState<'face' | 'pin'>('face')
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [pin, setPin] = useState('')
  const [authStatus, setAuthStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle')
  const [showCamera, setShowCamera] = useState(false)

  const mechanics = mockMecanicos

  const startFaceScan = () => {
    setAuthStatus('scanning')
    setIsScanning(true)
    setScanProgress(0)
    setShowCamera(true)

    // Simular progresso do scan
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          
          // Simular resultado (80% de chance de sucesso)
          setTimeout(() => {
            const success = Math.random() > 0.2
            setAuthStatus(success ? 'success' : 'failed')
            setIsScanning(false)
            
            if (success) {
              setTimeout(() => {
                onComplete()
              }, 1500)
            }
          }, 500)
          
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handlePinInput = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit
      setPin(newPin)
      
      if (newPin.length === 4) {
        // Verificar PIN
        const mechanic = mechanics.find(m => m.pin === newPin)
        if (mechanic) {
          setAuthStatus('success')
          setTimeout(() => {
            onComplete()
          }, 1500)
        } else {
          setAuthStatus('failed')
          setTimeout(() => {
            setPin('')
            setAuthStatus('idle')
          }, 2000)
        }
      }
    }
  }

  const clearPin = () => {
    setPin('')
    setAuthStatus('idle')
  }

  useEffect(() => {
    if (authMode === 'face' && !showCamera) {
      const timer = setTimeout(() => {
        setShowCamera(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [authMode, showCamera])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="btn-secondary flex items-center space-x-2"
        >
          <X size={20} />
          <span>Voltar</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">Autenticação de Segurança</h1>
          <p className="text-gray-400">Identifique-se para editar a O.S.</p>
        </div>
        
        <div className="w-24"></div>
      </div>

      {/* Auth Mode Selector */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={() => {
            setAuthMode('face')
            setAuthStatus('idle')
            setPin('')
          }}
          className={`flex items-center space-x-3 px-6 py-3 rounded-xl transition-all ${
            authMode === 'face'
              ? 'bg-pitstop-blue/20 text-pitstop-blue border border-pitstop-blue/30'
              : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
          }`}
        >
          <Camera size={20} />
          <span>Reconhecimento Facial</span>
        </button>
        
        <button
          onClick={() => {
            setAuthMode('pin')
            setAuthStatus('idle')
            setShowCamera(false)
          }}
          className={`flex items-center space-x-3 px-6 py-3 rounded-xl transition-all ${
            authMode === 'pin'
              ? 'bg-pitstop-blue/20 text-pitstop-blue border border-pitstop-blue/30'
              : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
          }`}
        >
          <Key size={20} />
          <span>Código PIN</span>
        </button>
      </div>

      {/* Main Auth Area */}
      <div className="card-elegant p-8">
        {authMode === 'face' ? (
          <div className="space-y-8">
            {/* Camera Preview */}
            <div className="relative">
              <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden border-2 border-gray-800">
                {showCamera ? (
                  <div className="relative h-full">
                    {/* Simulação de câmera */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800">
                      {/* Face overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          {/* Face outline */}
                          <motion.div
                            animate={{
                              scale: isScanning ? [1, 1.05, 1] : 1,
                              borderColor: isScanning 
                                ? ['rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0.8)', 'rgba(59, 130, 246, 0.5)'] 
                                : 'rgba(59, 130, 246, 0.3)'
                            }}
                            transition={{ duration: 2, repeat: isScanning ? Infinity : 0 }}
                            className="w-64 h-64 rounded-full border-4"
                          />
                          
                          {/* Scanning dots */}
                          {isScanning && (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0"
                              >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-pitstop-blue rounded-full"></div>
                              </motion.div>
                              
                              <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0"
                              >
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-pitstop-blue rounded-full"></div>
                              </motion.div>
                            </>
                          )}
                        </div>
                      </div>
                      
                      {/* Status overlay */}
                      <div className="absolute bottom-6 left-0 right-0 text-center">
                        <AnimatePresence>
                          {authStatus === 'scanning' && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-pitstop-blue font-medium"
                            >
                              Analisando rosto... {scanProgress}%
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gray-800 flex items-center justify-center">
                        <Camera size={32} className="text-gray-600" />
                      </div>
                      <p className="text-gray-400">Câmera pronta para reconhecimento</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Progress bar */}
              {isScanning && (
                <div className="mt-4">
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${scanProgress}%` }}
                      className="h-full bg-gradient-to-r from-pitstop-blue to-blue-400"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex justify-center">
              {authStatus === 'idle' ? (
                <button
                  onClick={startFaceScan}
                  className="btn-primary flex items-center space-x-3 px-8"
                >
                  <Camera size={24} />
                  <span>INICIAR RECONHECIMENTO FACIAL</span>
                </button>
              ) : authStatus === 'scanning' ? (
                <div className="text-center">
                  <p className="text-pitstop-yellow font-medium animate-pulse">
                    Mantenha o rosto dentro do círculo...
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          /* PIN Auth */
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-gray-800 flex items-center justify-center mb-4">
                <Key size={32} className="text-pitstop-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Digite seu PIN de 4 dígitos</h3>
              <p className="text-gray-400">Código pessoal de segurança</p>
            </div>

            {/* PIN Display */}
            <div className="flex justify-center space-x-6 mb-8">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold ${
                    index < pin.length
                      ? 'bg-pitstop-blue text-white'
                      : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {index < pin.length ? '•' : '＿'}
                </div>
              ))}
            </div>

            {/* Status Message */}
            <AnimatePresence>
              {authStatus === 'failed' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center"
                >
                  <div className="flex items-center justify-center space-x-2 text-red-400">
                    <AlertCircle size={20} />
                    <span className="font-medium">PIN incorreto. Tente novamente.</span>
                  </div>
                </motion.div>
              )}
              
              {authStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-pitstop-green/10 border border-pitstop-green/30 rounded-xl p-4 text-center"
                >
                  <div className="flex items-center justify-center space-x-2 text-pitstop-green">
                    <Check size={20} />
                    <span className="font-medium">Autenticação bem-sucedida!</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* PIN Pad */}
            <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((value, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (value === '⌫') {
                      setPin(prev => prev.slice(0, -1))
                      setAuthStatus('idle')
                    } else if (typeof value === 'number') {
                      handlePinInput(value.toString())
                    }
                  }}
                  disabled={value === '' || authStatus === 'success'}
                  className={`h-16 rounded-xl flex items-center justify-center text-xl font-bold transition-all ${
                    value === ''
                      ? 'opacity-0 cursor-default'
                      : value === '⌫'
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 active:scale-95'
                      : 'bg-gray-800 text-white hover:bg-gray-700 active:scale-95'
                  }`}
                >
                  {value === '⌫' ? '⌫' : value}
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={clearPin}
                className="text-gray-400 hover:text-gray-300 text-sm"
              >
                Limpar PIN
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Security Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-elegant p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-pitstop-blue/20 flex items-center justify-center flex-shrink-0">
              <Shield className="text-pitstop-blue" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white mb-2">Segurança de Pátio</h4>
              <p className="text-sm text-gray-400">
                A autenticação é necessária para editar ordens de serviço, garantindo 
                responsabilidade e rastreabilidade.
              </p>
            </div>
          </div>
        </div>

        <div className="card-elegant p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-pitstop-green/20 flex items-center justify-center flex-shrink-0">
              <UserCheck className="text-pitstop-green" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white mb-2">Mecânicos Cadastrados</h4>
              <div className="space-y-2">
                {mechanics.map(mechanic => (
                  <div key={mechanic.id} className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">{mechanic.name}</span>
                    <span className="text-xs text-gray-500">{mechanic.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Status Display */}
      <AnimatePresence>
        {authStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
          >
            <div className="card-elegant p-12 text-center max-w-md">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 mx-auto rounded-full bg-pitstop-green/20 flex items-center justify-center mb-6"
              >
                <Check size={48} className="text-pitstop-green" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Autenticado com Sucesso!</h3>
              <p className="text-gray-400 mb-6">
                {authMode === 'face' 
                  ? 'Reconhecimento facial confirmado. Você pode agora editar a O.S.'
                  : 'PIN verificado. Acesso liberado para edição.'
                }
              </p>
              
              <div className="text-sm text-gray-500">
                Redirecionando para edição da O.S...
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}