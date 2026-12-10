# Project memory

## Product intent & audience

- Projeto: **PetClin** — site institucional de clínica veterinária com múltiplas unidades (3 filiais), React + Vite + Tailwind.
- Funcionalidades-chave: seções institucionais, formulário de contato, links de WhatsApp/telefone, localização de unidades com mapa e cálculo de "unidade mais próxima", painel administrativo (`/admin`) com autenticação Supabase.
- Público: clientes finais da clínica; painel admin para a equipe interna.

## Brand personality & voice

- Identidade visual existente não deve ser alterada (constraint recorrente do usuário).
- Tom funcional e acolhedor típico de serviços veterinários (inferido; sem guia de marca explícito).

## Visual design & UX direction

- Stack visual: Tailwind + lucide-react; animações de revelação no scroll; layout responsivo com menu mobile (trava de rolagem) e botão flutuante de WhatsApp.
- Mapa atual é decorativo (fundo desenhado, sem pinos reais) — melhorias visuais de mapa devem manter o estilo existente.

## Decisions, constraints & rationale

- Fluxo de trabalho imposto pelo usuário: **auditar antes de alterar**; entregar relatório (arquivo, causa, impacto, prioridade) e aguardar autorização explícita antes de modificar qualquer arquivo.
- Regras rígidas: não reconstruir, não mudar identidade visual, não remover funcionalidades, não inventar dados/integrações, alterações mínimas e seguras; verificar funcionamento real (não apenas presença da UI).
- Estado verificado na auditoria (sem código alterado):
  - Build e type-check passam; sem chaves secretas expostas (apenas anon key no cliente); sem XSS/injeção identificados; SEO básico ok; bundle ~110 KB.
  - Bugs confirmados: coordenadas das 3 unidades `null` em `src/components/location/locationData.ts` (quebra botão "unidade mais próxima", mapa sem pinos, "Ver no mapa" sem efeito); favicon 404 (`/vite.svg` sem `public/`); OG image genérica do Bolt em `index.html`; duplicação `FloatingWhatsApp.tsx` / `WhatsAppButton.tsx`.
  - Supabase conectado mas **sem tabelas** (persistência inexistente); auth integrada (`AuthContext`, `ProtectedRoute`) mas sem usuário cadastrado e sem controle de papel (qualquer conta logada entraria no admin).
- Ordem de correção acordada/sugerida: 1) coordenadas das unidades (resolve 3 problemas), 2) favicon, 3) usuário admin + restrição por papel, 4) OG image. Autorização pendente do usuário.

## Open questions & assumptions

- Pendente autorização do usuário para aplicar as correções do relatório.
- Como implementar controle de papel no admin (tabela de administradores vs. verificação alternativa) — a decidir com o usuário.
- Coordenadas reais das unidades: devem vir dos endereços/links do Google Maps já cadastrados (não inventar).
- Schema do Supabase ainda por definir quando houver necessidade de persistência.