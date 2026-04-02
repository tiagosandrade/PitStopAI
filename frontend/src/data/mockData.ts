// Dados mock centralizados para o PitStopAI Totem

export const mockMecanicos = [
  { id: 'mec-001', nome: 'Carlos Silva', role: 'Mecânico Sênior', pin: '1234' },
  { id: 'mec-002', nome: 'Ana Oliveira', role: 'Mecânica', pin: '5678' },
  { id: 'mec-003', nome: 'Roberto Santos', role: 'Auxiliar', pin: '9012' },
  { id: 'mec-004', nome: 'Fernanda Costa', role: 'Mecânica', pin: '3456' },
]

export const mockClientes = [
  { id: 'cli-001', nome: 'João Silva', telefone: '+5511999999999', veiculos: ['ABC-1234', 'XYZ-9876'] },
  { id: 'cli-002', nome: 'Maria Santos', telefone: '+5511988888888', veiculos: ['XYZ-5678'] },
  { id: 'cli-003', nome: 'Carlos Oliveira', telefone: '+5511977777777', veiculos: ['DEF-9012'] },
  { id: 'cli-004', nome: 'Ana Paula', telefone: '+5511966666666', veiculos: ['GHI-3456'] },
]

export const mockServicos = [
  { id: 'svc-001', nome: 'Troca de óleo', valor: 120.00, categoria: 'preventiva' },
  { id: 'svc-002', nome: 'Alinhamento', valor: 80.00, categoria: 'suspensao' },
  { id: 'svc-003', nome: 'Balanceamento', valor: 60.00, categoria: 'suspensao' },
  { id: 'svc-004', nome: 'Pastilhas de freio', valor: 180.00, categoria: 'freios' },
  { id: 'svc-005', nome: 'Filtro de ar', valor: 45.00, categoria: 'preventiva' },
  { id: 'svc-006', nome: 'Correia dentada', valor: 320.00, categoria: 'motor' },
]

export const mockPecas = [
  { id: 'pec-001', nome: 'Filtro de óleo', valor: 25.00, estoque: 15 },
  { id: 'pec-002', nome: 'Pastilha de freio', valor: 89.90, estoque: 8 },
  { id: 'pec-003', nome: 'Disco de freio', valor: 150.00, estoque: 5 },
  { id: 'pec-004', nome: 'Amortecedor', valor: 280.00, estoque: 4 },
  { id: 'pec-005', nome: 'Bateria 60Ah', valor: 350.00, estoque: 6 },
]

export const mockOrdensServico = [
  {
    id: 'OS-001',
    clienteId: 'cli-001',
    cliente: 'João Silva',
    veiculo: 'ABC-1234',
    problema: 'Barulho no motor',
    status: 'ativa',
    total: 350.00,
    servicos: [
      { id: 'svc-001', nome: 'Troca de óleo', valor: 120.00 },
      { id: 'svc-006', nome: 'Correia dentada', valor: 320.00 },
    ],
    criadoEm: '2024-01-15T10:30:00Z',
    transcricaoOriginal: 'Cliente João, carro Gol ABC-1234, barulho no motor'
  },
  {
    id: 'OS-002',
    clienteId: 'cli-002',
    cliente: 'Maria Santos',
    veiculo: 'XYZ-5678',
    problema: 'Problema nos freios',
    status: 'paga',
    total: 420.00,
    servicos: [
      { id: 'svc-004', nome: 'Pastilhas de freio', valor: 180.00 },
      { id: 'svc-003', nome: 'Balanceamento', valor: 60.00 },
      { id: 'svc-002', nome: 'Alinhamento', valor: 80.00 },
    ],
    criadoEm: '2024-01-14T14:20:00Z',
    transcricaoOriginal: 'Cliente Maria, Honda Civic XYZ-5678, freio rangendo'
  },
  {
    id: 'OS-003',
    clienteId: 'cli-003',
    cliente: 'Carlos Oliveira',
    veiculo: 'DEF-9012',
    problema: 'Ar condicionado não funciona',
    status: 'finalizada',
    total: 280.00,
    servicos: [
      { id: 'svc-005', nome: 'Filtro de ar', valor: 45.00 },
    ],
    criadoEm: '2024-01-13T09:15:00Z',
    transcricaoOriginal: 'Cliente Carlos, Fiat Uno DEF-9012, ar quente não sai frio'
  },
]

export const mockTranscricoesVoz = [
  "Cliente João, carro Gol ABC-1234, barulho no motor",
  "Maria Santos, Honda Civic XYZ-5678, troca de pastilhas de freio",
  "Carlos Oliveira, Fiat Uno DEF-9012, problema no ar condicionado",
  "Ana Paula, Volkswagen Polo GHI-3456, alinhamento e balanceamento",
  "Roberto Alves, Ford Ka JKL-7890, bateria descarregando rápido",
  "Fernanda Lima, Chevrolet Onix MNO-1234, pneu furado e estepe vazio",
]

export const mockPIXData = {
  chave: 'pitstopai@oficina.com.br',
  nomeRecebedor: 'PitStopAI Oficina Automotiva',
  cidade: 'São Paulo',
  cnpj: '12.345.678/0001-90',
  codigo: '00020126360014BR.GOV.BCB.PIX0114+5511999999999520400005303986540520.005802BR5908PitStopAI6009SAO PAULO62070503***6304E2CA'
}

// Funções utilitárias
export function gerarOSMock() {
  const cliente = mockClientes[Math.floor(Math.random() * mockClientes.length)]
  const veiculo = cliente.veiculos[0]
  const transcricao = mockTranscricoesVoz[Math.floor(Math.random() * mockTranscricoesVoz.length)]
  
  return {
    id: `OS-${Date.now()}`,
    clienteId: cliente.id,
    cliente: cliente.nome,
    veiculo,
    problema: transcricao.split(', ')[2] || 'Problema não especificado',
    status: 'ativa' as const,
    total: 0,
    servicos: [],
    criadoEm: new Date().toISOString(),
    transcricaoOriginal: transcricao
  }
}

export function calcularTotalOS(servicos: any[]) {
  return servicos.reduce((total, servico) => total + servico.valor, 0)
}