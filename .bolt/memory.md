# Project memory

## Product intent & audience

- **PetClin** — site institucional de clínica veterinária com 3 filiais, React + Vite + Tailwind, painel admin (`/admin`) com Supabase.
- Público: clientes finais da clínica; painel admin para a equipe interna.

## Brand personality & voice

- Identidade visual existente não deve ser alterada (constraint recorrente).

## Visual design & UX direction

- Tailwind + lucide-react; animações de revelação no scroll; menu mobile com trava de rolagem; botão flutuante de WhatsApp.
- Favicon próprio criado (ícone de pata nas cores da marca); OG image substituída por foto real da clínica.
- Mapa usa coordenadas geográficas reais com pinos selecionáveis; cards de unidades ordenáveis por distância com selo "Mais próxima de você".

## Decisions, constraints & rationale

- Fluxo: **auditar antes de alterar**; relatório (arquivo, causa, impacto, prioridade) e autorização explícita antes de modificar. Não reconstruir, não mudar identidade visual, não remover funcionalidades, não inventar dados; alterações mínimas; verificar funcionamento real.
- Correções do relatório de auditoria foram **aplicadas e autorizadas** (build e type-check passam):
  1. Coordenadas reais das 3 unidades em `src/components/location/locationData.ts` — "unidade mais próxima", pinos no mapa e "Ver no mapa" funcionam. Jardim Europa (Alameda Grécia) usa coordenada aproximada ao centro da via (não existe fonte pública do número exato; registrado como tal).
  2. Favicon criado (fim do 404 do `/vite.svg`).
  3. Controle de acesso admin: tabela de administradores criada no Supabase; `AuthContext` verifica vínculo de admin (com estado de verificação para evitar flash de "não autorizado"); login rejeita contas sem permissão desfazendo a sessão; `ProtectedRoute` exige vínculo.
  4. OG image real em `index.html`.
- Privilégios padrão do Supabase foram restringidos (tabela de admins somente leitura pelo app).

## Open questions & assumptions

- **Usuário deve criar a conta de admin no Supabase (Authentication > Users) e informar o e-mail** para inclusão na tabela de administradores — até lá ninguém acessa o painel.
- Coordenada exata da filial Jardim Europa é aproximada; refinar se o usuário fornecer dado preciso.
- Schema do Supabase ainda por definir quando houver necessidade de persistência além da tabela de admins.