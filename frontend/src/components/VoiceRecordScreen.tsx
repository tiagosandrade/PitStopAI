import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Play, Square, Check, X, Volume2, Waves } from 'lucide-react'
import { mockTranscricoesVoz } from '../data/mockData'

interface VoiceRecordScreenProps {
  onComplete: (transcription: string) => void
  onBack: () => void
}

export default function VoiceRecordScreen({ onComplete, onBack }: VoiceRecordScreenProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioLevels, setAudioLevels] = useState<number[]>([])
  const [transcription, setTranscription] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const timerRef = useRef<NodeJS.Timeout>()
  const audioLevelRef = useRef<NodeJS.Timeout>()

  const demoTranscriptions = mockTranscricoesVoz

  const startRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    setAudioLevels([])
    setTranscription('')
    
    // Simular gravação
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1)
    }, 1000)

    // Simular níveis de áudio
    audioLevelRef.current = setInterval(() => {
      setAudioLevels(prev => {
        const newLevel = Math.random() * 100
        const newLevels = [...prev, newLevel]
        return newLevels.slice(-20) // Manter apenas últimos 20 valores
      })
    }, 100)
  }

  const stopRecording = () => {
    setIsRecording(false)
    if (timerRef.current) clearInterval(timerRef.current)
    if (audioLevelRef.current) clearInterval(audioLevelRef.current)
    
    // Simular processamento
    setIsProcessing(true)
    setTimeout(() => {
      const randomTranscription = demoTranscriptions[Math.floor(Math.random() * demoTranscriptions.length)]
      setTranscription(randomTranscription)
      setIsProcessing(false)
    }, 1500)
  }

  const handleSubmit = () => {
    if (transcription) {
      onComplete(transcription)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (audioLevelRef.current) clearInterval(audioLevelRef.current)
    }
  }, [])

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
          <h1 className="text-2xl font-bold text-white">Gravação de Voz</h1>
          <p className="text-gray-400">Descreva o serviço do cliente</p>
        </div>
        
        <div className="w-24"></div> {/* Spacer */}
      </div>

      {/* Main Recording Area */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="card-elegant p-8"
      >
        {/* Audio Visualization */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Volume2 className="text-pitstop-blue" size={20} />
              <span className="text-gray-400">Visualização de Áudio</span>
            </div>
            <div className="text-2xl font-mono font-bold text-white">
              {formatTime(recordingTime)}
            </div>
          </div>

          <div className="h-32 bg-gray-900/50 rounded-xl p-4">
            <div className="flex items-end h-full space-x-1">
              {audioLevels.map((level, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${level}%` }}
                  transition={{ duration: 0.1 }}
                  className="flex-1 bg-gradient-to-t from-pitstop-blue to-blue-400 rounded-t"
                  style={{ height: `${level}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Recording Controls */}
        <div className="flex flex-col items-center space-y-6">
          <motion.div
            animate={{
              scale: isRecording ? [1, 1.1, 1] : 1,
            }}
            transition={{
              duration: 2,
              repeat: isRecording ? Infinity : 0,
              ease: "easeInOut"
            }}
            className={`w-40 h-40 rounded-full flex items-center justify-center ${
              isRecording 
                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 border-4 border-red-500/50' 
                : 'bg-gradient-to-r from-pitstop-blue/20 to-blue-400/20 border-4 border-pitstop-blue/30'
            }`}
          >
            {isRecording ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <MicOff size={64} className="text-red-500" />
              </motion.div>
            ) : (
              <Mic size={64} className="text-pitstop-blue" />
            )}
          </motion.div>

          <div className="flex items-center space-x-6">
            {!isRecording && !transcription ? (
              <button
                onClick={startRecording}
                className="btn-primary flex items-center space-x-3 px-8 py-4 text-lg"
              >
                <Mic size={24} />
                <span>INICIAR GRAVAÇÃO</span>
              </button>
            ) : isRecording ? (
              <button
                onClick={stopRecording}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-4 px-8 rounded-2xl flex items-center space-x-3 hover:from-red-600 hover:to-red-700 active:scale-95 transition-all"
              >
                <Square size={24} />
                <span>PARAR GRAVAÇÃO</span>
              </button>
            ) : null}
          </div>

          {isRecording && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-pitstop-yellow font-medium animate-pulse">
                Gravando... Fale claramente próximo ao microfone
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Transcription Result */}
      <AnimatePresence>
        {transcription && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="card-elegant"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Check className="text-pitstop-green" size={24} />
                <span>Transcrição Gerada</span>
              </h3>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Waves size={16} />
                <span>Precisão: 94%</span>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-xl p-6 mb-6">
              <p className="text-lg text-white leading-relaxed">{transcription}</p>
              <div className="mt-4 pt-4 border-t border-gray-800">
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-pitstop-yellow">Cliente detectado:</span> João Silva
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-pitstop-yellow">Veículo:</span> Volkswagen Gol 1.0 2020
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-pitstop-yellow">Placa:</span> ABC-1234
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setTranscription('')}
                className="btn-secondary flex items-center space-x-2"
              >
                <X size={20} />
                <span>Regravar</span>
              </button>
              
              <button
                onClick={handleSubmit}
                className="btn-primary flex items-center space-x-2"
              >
                <Check size={20} />
                <span>Confirmar e Continuar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Processing State */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="card-elegant text-center p-8"
          >
            <div className="flex flex-col items-center space-y-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full border-4 border-pitstop-blue border-t-transparent"
              />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Processando Áudio</h3>
                <p className="text-gray-400">
                  Convertendo áudio em texto com IA...
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Fale claramente",
            description: "Pronuncie bem as palavras, especialmente termos técnicos",
            icon: Volume2,
            color: "blue"
          },
          {
            title: "Mencione dados importantes",
            description: "Cliente, veículo, placa e problema",
            icon: Mic,
            color: "green"
          },
          {
            title: "Seja objetivo",
            description: "Descreva apenas o necessário para o serviço",
            icon: Check,
            color: "yellow"
          }
        ].map((tip, index) => (
          <motion.div
            key={tip.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="card-elegant p-4"
          >
            <div className="flex items-start space-x-3">
              <div className={`w-12 h-12 rounded-xl bg-${tip.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                <tip.icon className={`text-${tip.color}-500`} size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{tip.title}</h4>
                <p className="text-sm text-gray-400">{tip.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}