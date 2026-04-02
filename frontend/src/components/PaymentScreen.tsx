import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QrCode, Copy, Check, Clock, Printer, Download, X, Smartphone, CreditCard, Shield } from 'lucide-react'
import { mockPIXData } from '../data/mockData'

interface PaymentScreenProps {
  os: any
  onComplete: () => void
  onBack: () => void
}

export default function PaymentScreen({ os, onComplete, onBack }: PaymentScreenProps) {
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'completed'>('pending')
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutos em segundos
  const [copied, setCopied] = useState(false)
  const [showPaymentOptions, setShowPaymentOptions] = useState(false)

  const pixCode = mockPIXData.codigo
  const pixKey = mockPIXData.chave
  const transactionId = `PIX-${Date.now()}`

  const simulatePayment = () => {
    setPaymentStatus('processing')
    
    // Simular processamento do pagamento
    setTimeout(() => {
      setPaymentStatus('completed')
      
      // Simular impressão automática após pagamento
      setTimeout(() => {
        onComplete()
      }, 3000)
    }, 3000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    if (timeLeft > 0 && paymentStatus === 'pending') {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && paymentStatus === 'pending') {
      alert('Tempo esgotado! O QR Code PIX expirou.')
      onBack()
    }
  }, [timeLeft, paymentStatus])

  if (!os) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">Nenhuma O.S. selecionada</h2>
        <button onClick={onBack} className="btn-primary">
          Voltar
        </button>
      </div>
    )
  }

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
          <h1 className="text-2xl font-bold text-white">Pagamento PIX</h1>
          <p className="text-gray-400">Finalize sua ordem de serviço</p>
        </div>
        
        <div className="w-24"></div>
      </div>

      {/* Order Summary */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="card-elegant"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Resumo da O.S.</h2>
            <p className="text-gray-400">{os.id}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-pitstop-green">
              R$ {os.total?.toFixed(2) || '0.00'}
            </div>
            <div className="text-sm text-gray-400">Valor total</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-400">Cliente</p>
              <p className="font-medium text-white">{os.cliente || 'Cliente Demo'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Veículo</p>
              <p className="font-medium text-white">{os.veiculo || 'ABC-1234'}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">Serviços</p>
            <div className="space-y-2">
              {os.servicos?.map((servico: any) => (
                <div key={servico.id} className="flex justify-between">
                  <span className="text-white">{servico.nome}</span>
                  <span className="text-pitstop-green">R$ {servico.valor.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Payment Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Code Section */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="card-elegant"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <QrCode size={24} />
              <span>QR Code PIX</span>
            </h3>
            <div className="flex items-center space-x-2 text-pitstop-yellow">
              <Clock size={16} />
              <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-6">
            {/* QR Code Display */}
            <div className="relative p-8 bg-white rounded-2xl">
              {/* Simulação de QR Code */}
              <div className="w-64 h-64 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <QrCode size={128} className="text-gray-700 mx-auto mb-4" />
                  <div className="text-gray-600 text-sm">QR Code PIX</div>
                  <div className="text-gray-500 text-xs">Escaneie com seu app bancário</div>
                </div>
              </div>
              
              {/* Logo overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                <div className="text-pitstop-blue font-bold text-xl">PS</div>
              </div>
            </div>

            {/* PIX Code */}
            <div className="w-full">
              <p className="text-sm text-gray-400 mb-2">Código PIX Copia e Cola</p>
              <div className="relative">
                <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-gray-300 overflow-x-auto">
                  {pixCode.substring(0, 50)}...
                </div>
                <button
                  onClick={() => copyToClipboard(pixCode)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 btn-secondary py-2 px-3"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* PIX Key */}
            <div className="w-full">
              <p className="text-sm text-gray-400 mb-2">Chave PIX (E-mail)</p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-900 rounded-xl p-4 text-white">
                  {pixKey}
                </div>
                <button
                  onClick={() => copyToClipboard(pixKey)}
                  className="btn-secondary py-4 px-4"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Info & Actions */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Payment Status */}
          <div className="card-elegant">
            <h3 className="text-xl font-bold text-white mb-6">Status do Pagamento</h3>
            
            <div className="space-y-6">
              {/* Status Steps */}
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-800"></div>
                
                {[
                  { status: 'pending', label: 'Aguardando pagamento', icon: Clock, color: 'yellow' },
                  { status: 'processing', label: 'Processando', icon: Shield, color: 'blue' },
                  { status: 'completed', label: 'Pagamento confirmado', icon: Check, color: 'green' },
                ].map((step, index) => (
                  <div key={step.status} className="flex items-start space-x-4 mb-8 last:mb-0">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center z-10 ${
                      paymentStatus === step.status
                        ? `bg-${step.color}-500 text-white`
                        : paymentStatus === 'completed' || index < (paymentStatus === 'processing' ? 1 : 0)
                        ? `bg-${step.color}-500/20 text-${step.color}-500`
                        : 'bg-gray-800 text-gray-500'
                    }`}>
                      <step.icon size={24} />
                    </div>
                    <div>
                      <p className={`font-medium ${
                        paymentStatus === step.status ? 'text-white' : 'text-gray-400'
                      }`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {step.status === 'pending' && 'Aguardando leitura do QR Code'}
                        {step.status === 'processing' && 'Verificando transação no banco'}
                        {step.status === 'completed' && 'Pagamento confirmado e aprovado'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Simulate Payment Button */}
              {paymentStatus === 'pending' && (
                <div className="pt-6 border-t border-gray-800">
                  <button
                    onClick={simulatePayment}
                    className="w-full btn-primary py-4 text-lg font-semibold"
                  >
                    SIMULAR PAGAMENTO BEM-SUCEDIDO
                  </button>
                  <p className="text-gray-500 text-sm text-center mt-2">
                    (Para demonstração do fluxo completo)
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Payment Options */}
          <div className="card-elegant">
            <h3 className="text-xl font-bold text-white mb-4">Outras Opções</h3>
            
            <div className="space-y-3">
              <button
                onClick={() => setShowPaymentOptions(!showPaymentOptions)}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Smartphone size={20} className="text-pitstop-blue" />
                  <span className="text-white">Mais formas de pagamento</span>
                </div>
                <div className="text-gray-400">▼</div>
              </button>

              <AnimatePresence>
                {showPaymentOptions && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 pt-3">
                      {[
                        { icon: CreditCard, label: 'Cartão de Crédito', color: 'purple' },
                        { icon: CreditCard, label: 'Cartão de Débito', color: 'blue' },
                        { icon: Smartphone, label: 'Carteira Digital', color: 'green' },
                      ].map((option) => (
                        <button
                          key={option.label}
                          className="w-full flex items-center space-x-3 p-3 rounded-xl bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
                        >
                          <div className={`w-10 h-10 rounded-lg bg-${option.color}-500/20 flex items-center justify-center`}>
                            <option.icon size={20} className={`text-${option.color}-500`} />
                          </div>
                          <span className="text-white">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Transaction Info */}
          <div className="card-elegant">
            <h3 className="text-xl font-bold text-white mb-4">Informações da Transação</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">ID da Transação</span>
                <span className="text-white font-mono text-sm">{transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Data/Hora</span>
                <span className="text-white">{new Date().toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Destinatário</span>
                <span className="text-white">PitStopAI Oficina</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">CNPJ</span>
                <span className="text-white">12.345.678/0001-90</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <div className="flex space-x-4">
          <button className="btn-secondary flex items-center space-x-2">
            <Printer size={20} />
            <span>Imprimir O.S.</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Download size={20} />
            <span>Baixar PDF</span>
          </button>
        </div>
        
        <div className="text-sm text-gray-500">
          Suporte: (11) 99999-9999 • suporte@pitstopai.com
        </div>
      </div>

      {/* Payment Success Modal */}
      <AnimatePresence>
        {paymentStatus === 'completed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="card-elegant p-12 text-center max-w-md"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 mx-auto rounded-full bg-pitstop-green/20 flex items-center justify-center mb-6"
              >
                <Check size={48} className="text-pitstop-green" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Pagamento Confirmado!</h3>
              <p className="text-gray-400 mb-6">
                O pagamento foi processado com sucesso. A ordem de serviço está sendo impressa automaticamente.
              </p>
              
              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="text-sm text-gray-400">Valor pago</div>
                  <div className="text-3xl font-bold text-pitstop-green">R$ {os.total?.toFixed(2)}</div>
                </div>
                
                <div className="text-sm text-gray-500">
                  <p>Retire sua O.S. na recepção</p>
                  <p className="mt-1">Obrigado pela preferência!</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}