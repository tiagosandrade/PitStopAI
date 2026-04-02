// Tipos para o aplicativo PitStopAI Totem

export interface OS {
  id: string
  cliente: string
  veiculo: string
  problema: string
  status: 'ativa' | 'paga' | 'finalizada' | 'aguardando-pagamento'
  total: number
  servicos: Servico[]
  criadoEm: string
}

export interface Servico {
  id: string
  nome: string
  valor: number
}

export interface Mecanico {
  id: string
  nome: string
  role: string
  pin: string
}

export interface TransacaoPIX {
  id: string
  valor: number
  status: 'pending' | 'processing' | 'completed'
  data: string
  chavePix: string
}