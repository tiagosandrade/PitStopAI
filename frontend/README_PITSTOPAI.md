# PitStopAI Totem - MVP Elegante

Aplicação web PWA para tablets com interface premium que demonstra o fluxo completo de uma oficina automotiva moderna.

## 🚀 Funcionalidades Implementadas

### 1. **Tela de Repouso Elegante**
- Botão gigante "INICIAR O.S." com animação de pulso
- Estatísticas em tempo real (OS ativas, finalizadas, mecânicos)
- Lista de ordens de serviço recentes
- Design tablet-first com touch targets otimizados

### 2. **Gravação de Voz Inteligente**
- Simulação de gravação com visualização de waveform
- Processamento mock com IA (transcrições realistas)
- Feedback visual durante gravação
- Transcrição automática com detecção de dados

### 3. **Autenticação de Segurança**
- **Reconhecimento Facial Mock**: Simulação com câmera e progresso
- **PIN de Contingência**: Teclado numérico elegante
- Mecânicos cadastrados com dados mock
- Feedback visual rico durante autenticação

### 4. **Pagamento PIX Completo**
- QR Code PIX elegante com timer
- Código copia e cola
- Simulação de processamento de pagamento
- Status em tempo real (pendente → processando → confirmado)
- Impressão automática mock após pagamento

## 🎨 Design e Experiência

### Interface Premium
- **Tema escuro elegante** (#0F172A) com acentos azuis (#3B82F6)
- **Animações fluidas** com Framer Motion
- **Componentes grandes** para touch (48px mínimo)
- **Feedback visual rico** em todas as interações
- **Micro-interações** que transmitem qualidade

### Otimização Tablet
- Layout responsivo para tablets (768px-1024px)
- Navegação inferior otimizada para touch
- Orientação landscape/portrait ready
- Performance otimizada

## 🏗️ Arquitetura

### Stack Moderna
- **Frontend**: Vite + React 18 + TypeScript
- **Estilização**: Tailwind CSS + CSS custom
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Dados**: Sistema mock centralizado

### Estrutura de Projeto
```
src/
├── components/     # Componentes React
│   ├── HomeScreen.tsx
│   ├── VoiceRecordScreen.tsx
│   ├── FaceAuthScreen.tsx
│   └── PaymentScreen.tsx
├── data/          # Dados mock centralizados
│   └── mockData.ts
├── types.ts       # Definições TypeScript
├── App.tsx        # Aplicação principal
└── index.css      # Estilos globais
```

## 📊 Dados Mock Centralizados

Sistema completo de dados mock em `src/data/mockData.ts`:
- **Mecânicos** com PINs e perfis
- **Clientes** com veículos
- **Serviços** e **Peças** com valores
- **Ordens de Serviço** com históricos
- **Transcrições de voz** realistas
- **Dados PIX** para pagamento

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Acessar no navegador
# http://localhost:5174/
```

## 🎯 Fluxo de Demonstração

1. **Tela Inicial** → Toque em "INICIAR O.S."
2. **Gravação** → Grave voz → Confirme transcrição
3. **Autenticação** → Use Face ID ou PIN (1234)
4. **Pagamento** → Simule pagamento PIX
5. **Sucesso** → Confirmação e impressão automática

## 🔧 Personalização

### Cores do Tema
Editar `tailwind.config.js`:
```js
colors: {
  'pitstop-dark': '#0F172A',
  'pitstop-blue': '#3B82F6',
  'pitstop-green': '#10B981',
  'pitstop-red': '#EF4444',
  'pitstop-yellow': '#F59E0B',
}
```

### Dados Mock
Editar `src/data/mockData.ts` para:
- Adicionar novos mecânicos
- Modificar serviços e valores
- Personalizar transcrições de voz
- Ajustar dados PIX

## 📱 PWA Ready

Aplicação configurada como PWA (Progressive Web App):
- Instalável em tablets Android/iOS
- Funciona offline (com cache básico)
- Interface nativa-like
- Ícone e splash screen configuráveis

## 🎨 Screenshots

1. **Tela de Repouso**: Interface escura elegante com botão gigante
2. **Gravação**: Visualizador de áudio com controles premium
3. **Autenticação**: Câmera facial mock ou teclado PIN
4. **Pagamento**: QR Code PIX com timer e status

## 📈 Próximos Passos (Pós-MVP)

1. Integração com API real de voz (OpenAI Whisper)
2. Reconhecimento facial real com face-api.js
3. API bancária real para PIX
4. Sistema de impressão real (Print Node)
5. Dashboard administrativo
6. Relatórios analíticos

---

**Desenvolvido para impressionar clientes** com interface elegante e fluxo completo demonstrável em menos de 5 minutos.