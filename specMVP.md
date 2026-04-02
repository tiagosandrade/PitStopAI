# ESPECIFICAÇÃO DE MVP: MODO TOTEM (OFICINA PRO)

## 1. ESCOPO DO MVP

O MVP consistirá em uma aplicação web otimizada para tablets (Modo Totem) que permita:

- Abertura de ordens de serviço por voz
- Identificação de mecânicos
- Fechamento de conta via PIX

## 2. JORNADA DO USUÁRIO (FLUXO PRINCIPAL)

### 🟢 Fase 1: Abertura Express (Mecânico)

**Tela de Repouso:**
- Botão central gigante escrito **"INICIAR O.S."**

**Gravação:**
- O mecânico toca no botão, dita os dados (Cliente, Carro, Problema) e toca em **"CONCLUIR"**

**Processamento:**
- O áudio é enviado para a API de Transcrição
- A O.S. aparece na lista de "Ativas" no tablet

### 🟡 Fase 2: Edição e Segurança (Mecânico)

1. O mecânico seleciona uma O.S. aberta para adicionar um serviço ou peça
2. O sistema solicita **Identificação**:
   - **Face ID:** Ativa a câmera frontal. Se reconhecer o mecânico, libera a edição
   - **PIN:** Teclado numérico caso o Face ID falhe
3. Após autenticado, o mecânico insere os dados e salva

### 🔴 Fase 3: Checkout e Saída (Cliente)

1. O cliente chega ao totem, localiza sua placa
2. Toca em **"PAGAR"**. O sistema mostra o valor total
3. **QR Code PIX:** Gerado na tela
4. Após o pagamento, o sistema mostra: **"PAGAMENTO CONFIRMADO! Retire sua O.S. na recepção"**
5. O sistema envia o PDF automaticamente para a impressora padrão da oficina

## 3. REQUISITOS FUNCIONAIS (MVP)

### RF01: OS Express via Voz
- **Input:** Captura de áudio via microfone do tablet
- **Processamento:** Integração com API (ex: OpenAI Whisper) para converter áudio em texto estruturado
- **Regra:** O texto bruto deve ser salvo junto com a O.S. para conferência posterior

### RF02: Autenticação de Pátio
- **Reconhecimento Facial:** Comparação da face capturada com a foto do cadastro do mecânico (utilizando biblioteca local como face-api.js)
- **PIN de Contingência:** Código de 4 dígitos para cada mecânico

### RF03: Pagamento Digital (PIX)
- **Integração:** Geração de QR Code estático ou dinâmico (dependendo da facilidade da API bancária escolhida para o MVP)
- **Confirmação:** Webhook ou Pooling para detectar a liquidação e liberar a mensagem de agradecimento

### RF04: Impressão Remota
- **Comando:** Envio de documento PDF para o serviço de impressão da rede (ex: Print Node ou servidor local de impressão)

## 4. ESPECIFICAÇÃO TÉCNICA SIMPLIFICADA

### Stack Sugerida
- **Frontend:** React.js (PWA - para permitir instalação como app no tablet)
- **Backend:** Node.js (Fastify ou Express)
- **IA de Voz:** OpenAI Whisper API (Alta precisão para termos técnicos de mecânica)
- **Biometria:** face-api.js (Processamento no próprio tablet para maior velocidade)
- **Banco de Dados:** PostgreSQL (Relacional para garantir consistência das O.S.)

## 5. INTERFACE DO TOTEM (UI/UX)

### **DEFINIÇÃO DE INTERFACE ELEGANTE**

**A interface do Totem deve ser extremamente elegante e atraente, onde o mecânico se sinta impelido a usar o totem. Deve transmitir sofisticação, modernidade e eficiência, criando uma experiência que inspire confiança e motivação para o uso diário.**

**Princípios de Design Elegante:**
1. **Estética Premium:** Cores sofisticadas (tons escuros com acentos vibrantes), tipografia moderna e espaçamento generoso
2. **Interações Fluidas:** Animações suaves e transições que criam uma sensação de qualidade
3. **Simplicidade Inteligente:** Interface limpa que esconde complexidade, mostrando apenas o necessário em cada momento
4. **Feedback Visual Rico:** Respostas visuais imediatas e satisfatórias para cada ação do usuário
5. **Consistência Visual:** Design coeso em todas as telas que reforça a identidade premium da marca

### Elementos da Interface

| Elemento | Comportamento no MVP | Características Elegantes |
|----------|---------------------|---------------------------|
| **Botão REC** | Cor Verde, pulsa enquanto grava | Animação de pulso suave, efeito de profundidade, sombreamento sutil |
| **Lista de O.S.** | Cards grandes com Placa e Nome do Cliente | Cards com cantos arredondados, sombras suaves, transição suave ao selecionar |
| **Modal de PIN** | Botões numéricos grandes (fácil de tocar com luvas ou mãos sujas) | Botões com feedback tátil visual, animação de toque, cores contrastantes elegantes |
| **Tela de Sucesso** | Fundo Branco, texto Verde, Ícone de "Check" animado | Animação de confirmação premium, efeitos de partículas sutis, tipografia elegante |

### **Características Específicas de Elegância:**

1. **Tela de Repouso:**
   - Fundo escuro elegante (preto ou azul marinho escuro)
   - Botão "INICIAR O.S." com gradiente sutil e efeito de brilho suave
   - Logo da marca com animação sutil de respiração
   - Indicador de status discreto

2. **Tela de Gravação:**
   - Visualizador de onda de áudio elegante
   - Indicador de tempo com tipografia premium
   - Botões com ícones minimalistas e bem definidos

3. **Tela de Autenticação:**
   - Overlay de câmera com moldura elegante
   - Feedback visual suave durante reconhecimento facial
   - Teclado numérico com design premium e animações de toque

4. **Tela de Pagamento:**
   - QR Code apresentado em moldura elegante
   - Animação de carregamento premium
   - Mensagens de confirmação com tipografia sofisticada

## 6. CRITÉRIOS DE SUCESSO (MVP)

1. **Tempo de Abertura de O.S.:** ≤ 30 segundos (do toque inicial ao aparecimento na lista)
2. **Taxa de Reconhecimento Facial:** ≥ 95% de acerto em condições normais de iluminação
3. **Tempo de Geração de PIX:** ≤ 3 segundos
4. **Usabilidade:** Mecânicos conseguem usar sem treinamento extensivo após demonstração de 5 minutos
5. **Confiabilidade:** Sistema disponível 99% do tempo durante horário comercial

## 7. PRÓXIMOS PASSOS (PÓS-MVP)

1. Integração com sistemas de gestão de oficina existentes
2. Dashboard web para gestão administrativa
3. Relatórios analíticos de produtividade
4. Integração com múltiplas formas de pagamento
5. Sistema de fidelidade para clientes
6. Notificações push para status de serviço