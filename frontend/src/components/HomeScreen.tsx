import { motion } from 'framer-motion'
import { Mic, Car, User, Clock, CheckCircle } from 'lucide-react'
import { mockOrdensServico } from '../data/mockData'

interface HomeScreenProps {
  onStartOS: () => void
  activeOS: any
}

export default function HomeScreen({ onStartOS, activeOS }: HomeScreenProps) {
  const demoOS = mockOrdensServico

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-pitstop-blue/20 to-blue-400/20 mb-4">
            <Car size={48} className="text-pitstop-blue" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            PitStopAI <span className="text-pitstop-blue">Totem</span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Sistema inteligente para oficinas automotivas
          </p>
        </motion.div>

        {/* Main Action Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="pt-8"
        >
          <button
            onClick={onStartOS}
            className="relative group btn-primary text-2xl font-bold py-8 px-16 rounded-3xl animate-glow"
          >
            <div className="flex items-center justify-center space-x-4">
              <Mic size={32} />
              <span>INICIAR O.S.</span>
            </div>
            
            {/* Pulse effect */}
            <div className="absolute inset-0 rounded-3xl bg-pitstop-blue/20 animate-pulse-slow -z-10"></div>
            
            {/* Hover effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pitstop-blue/0 via-pitstop-blue/10 to-pitstop-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          </button>
          
          <p className="text-gray-500 mt-4 text-sm">
            Toque para abrir uma nova Ordem de Serviço por voz
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card-elegant"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-pitstop-blue/20 flex items-center justify-center">
              <Clock className="text-pitstop-blue" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">OS Ativas</p>
              <p className="text-2xl font-bold text-white">3</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="card-elegant"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-pitstop-green/20 flex items-center justify-center">
              <CheckCircle className="text-pitstop-green" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Finalizadas Hoje</p>
              <p className="text-2xl font-bold text-white">8</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="card-elegant"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-pitstop-yellow/20 flex items-center justify-center">
              <User className="text-pitstop-yellow" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Mecânicos</p>
              <p className="text-2xl font-bold text-white">4</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent OS */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="card-elegant"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Ordens Recentes</h2>
          <span className="text-sm text-gray-400">Atualizado agora</span>
        </div>

        <div className="space-y-4">
          {demoOS.map((os) => (
            <div
              key={os.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  os.status === 'ativa' ? 'bg-pitstop-yellow animate-pulse' :
                  os.status === 'paga' ? 'bg-pitstop-green' :
                  'bg-gray-500'
                }`}></div>
                <div>
                  <p className="font-semibold text-white">{os.cliente}</p>
                  <p className="text-sm text-gray-400">{os.veiculo} • {os.id}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-bold text-white">R$ {os.total.toFixed(2)}</p>
                <p className="text-sm text-gray-400 capitalize">{os.status}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Car, label: 'Veículos', color: 'blue' },
          { icon: User, label: 'Clientes', color: 'green' },
          { icon: Clock, label: 'Agenda', color: 'yellow' },
          { icon: CheckCircle, label: 'Relatórios', color: 'purple' },
        ].map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="card-elegant flex flex-col items-center justify-center p-6 hover:bg-gray-800/50 transition-colors"
          >
            <div className={`w-16 h-16 rounded-2xl bg-${action.color}-500/20 flex items-center justify-center mb-4`}>
              <action.icon size={28} className={`text-${action.color}-500`} />
            </div>
            <span className="font-medium text-white">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}