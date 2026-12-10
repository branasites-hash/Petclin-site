# Project memory

## Product intent & audience

- **PetClin** — site institucional de clínica veterinária com 3 filiais em Rio Branco, AC; React + Vite + Tailwind, painel admin (`/admin`) com Supabase.
- Público: clientes finais da clínica; painel admin para a equipe interna.
- Objetivo de negócio: aumentar conversão — conhecer serviços, gerar confiança, encontrar unidade mais próxima, contato via WhatsApp — com foco no diferencial real do atendimento 24 horas.

## Brand personality & voice

- Identidade visual e textos existentes não devem ser alterados (constraint recorrente).
- Tom das animações: leves, modernas, profissionais, com acabamento "premium"; evitar excesso e aparência de template genérico.

## Visual design & UX direction

- Tailwind + lucide-react; sem bibliotecas de animação novas — tudo em CSS + hooks existentes; bundle ~111 KB após animações.
- Sistema de scroll reveal unificado em utilitário reutilizável com variantes de direção.
- Padrões de animação implementados (todos respeitam `prefers-reduced-motion`, apenas transform/opacity acelerados por GPU):
  - Hero: título entra palavra por palavra subindo de dentro de máscara; "em Rio Branco, AC" surge em seguida; foto principal revelada por máscara (topo→baixo) com leve zoom de assentamento; parallax sutil no fundo; formas decorativas flutuando; botões em cascata; botão "Como chegar" eleva no hover.
  - Faixa de confiança do Hero: 5 estrelas com saltos individuais em sequência → "4.8 no Google" fade-in subindo → telefone; toca uma única vez.
  - Cards de serviços, diferenciais e unidades: entrada escalonada (stagger) via `BranchCard` recebendo delay; hover com elevação, zoom de imagem (`scale-105`; `scale-108` não existe no Tailwind), ícones com zoom/rotação delicada.
  - Imagem do "Sobre" usa a mesma revelação por máscara do Hero (consistência).
  - Links (rodapé, "Ver no mapa"): sublinhado animado que cresce no hover (`link-underline`).
  - Botão flutuante de WhatsApp entra após ~1,8s; pulso sutil apenas no CTA principal de WhatsApp.
  - Elementos com `-translate-x-1/2` herdado precisam cuidado ao animar transform.

## Decisions, constraints & rationale

- Fluxo: **auditar antes de alterar**; relatório e autorização antes de modificar. Não reconstruir, não mudar identidade visual, não remover funcionalidades, não inventar dados; alterações mínimas; verificar com build + type-check (ambos passam na última rodada).
- Correções de auditoria aplicadas e autorizadas: coordenadas reais das 3 unidades em `src/components/location/locationData.ts` (Jardim Europa aproximada ao centro da via, registrada como tal); favicon próprio (pata nas cores da marca); OG image real; mapa com pinos selecionáveis; cards de unidades ordenáveis por distância com selo "Mais próxima de você".
- Controle de acesso admin no Supabase (`AuthContext` com estado de verificação; login rejeita não-admins desfazendo sessão; `ProtectedRoute` exige vínculo); privilégios padrão do Supabase restritos (tabela de admins somente leitura pelo app).
- Elevação premium de animações implementada por autorização (segunda rodada), sem bibliotecas novas, sem alterar textos, números ou identidade visual; menu mobile com trava de rolagem mantido.

## Open questions & assumptions

- **Usuário deve criar a conta de admin no Supabase (Authentication > Users) e informar o e-mail** para inclusão na tabela de administradores — até lá ninguém acessa o painel.
- Coordenada exata da filial Jardim Europa é aproximada; refinar se o usuário fornecer dado preciso.
- Schema do Supabase ainda por definir quando houver necessidade de persistência além da tabela de admins.