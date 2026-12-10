# Project memory

## Product intent & audience

- **PetClin** — site institucional de clínica veterinária com 3 filiais, React + Vite + Tailwind, painel admin (`/admin`) com Supabase.
- Público: clientes finais da clínica; painel admin para a equipe interna.
- Objetivo recente de negócio: aumentar conversão — conhecer serviços, gerar confiança, encontrar unidade mais próxima, contato via WhatsApp — com foco no diferencial real do atendimento 24 horas.

## Brand personality & voice

- Identidade visual e textos existentes não devem ser alterados (constraint recorrente, reforçada no pedido de animações).
- Tom das animações: leves, modernas, profissionais; evitar efeitos exagerados e aparência de template genérico.

## Visual design & UX direction

- Tailwind + lucide-react; scroll reveal já existente; menu mobile com trava de rolagem; botão flutuante de WhatsApp.
- Favicon próprio (pata nas cores da marca); OG image com foto real da clínica; mapa com coordenadas reais e pinos selecionáveis; cards de unidades ordenáveis por distância com selo "Mais próxima de você".
- Padrão de animações implementado (todas respeitando `prefers-reduced-motion`):
  - Hero: entrada em cascata (selo 24h, título, descrição, botões) + foto deslizando de leve.
  - Faixa de confiança do Hero (não a seção de avaliações): 5 estrelas com saltos individuais em sequência → "4.8 no Google" com fade-in subindo → telefone; toca uma única vez, sem loop.
  - Botão flutuante de WhatsApp entra após ~1,8s para não competir com o conteúdo inicial.
  - Cards de serviço: hover com elevação maior, zoom suave na imagem (`scale-105`, `scale-108` não existe no Tailwind padrão), ícone em destaque; seta do "Saber mais" desliza no hover.
  - Card principal de contato: entrada em cascata; botão principal de WhatsApp com pulso sutil (ativado apenas nesse CTA).
  - Hover leve e consistente em cards de unidade e diferenciais.

## Decisions, constraints & rationale

- Fluxo: **auditar antes de alterar**; relatório e autorização antes de modificar. Não reconstruir, não mudar identidade visual, não remover funcionalidades, não inventar dados (avaliações, números, depoimentos); alterações mínimas; verificar funcionamento real (build + type-check).
- Correções de auditoria aplicadas e autorizadas (build/type-check OK): coordenadas reais das 3 unidades em `src/components/location/locationData.ts` (Jardim Europa com coordenada aproximada ao centro da via, registrada como tal); favicon criado; controle de acesso admin no Supabase (`AuthContext` verifica vínculo com estado de verificação; login rejeita não-admins desfazendo sessão; `ProtectedRoute` exige vínculo); OG image real.
- Privilégios padrão do Supabase restritos (tabela de admins somente leitura pelo app).
- Animações de entrada implementadas por autorização do usuário (2024), reutilizando estrutura/componentes existentes; nenhuma alteração de textos, números ou identidade visual.
- Aprendizados técnicos: `scale-108` não existe no Tailwind — usar `scale-105`; elementos com `-translate-x-1/2` herdado precisam cuidado ao animar transform (selo centralizado pode deslocar durante a entrada).

## Open questions & assumptions

- **Usuário deve criar a conta de admin no Supabase (Authentication > Users) e informar o e-mail** para inclusão na tabela de administradores — até lá ninguém acessa o painel.
- Coordenada exata da filial Jardim Europa é aproximada; refinar se o usuário fornecer dado preciso.
- Schema do Supabase ainda por definir quando houver necessidade de persistência além da tabela de admins.