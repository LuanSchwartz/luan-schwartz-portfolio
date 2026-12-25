# Frontend Starter

Modelo reutilizável para novos projetos web com Next.js, React, TypeScript, styled-components e Nexpy Design System. O starter mantém o Pages Router e a organização por páginas, views, componentes, serviços e tema.

## Requisitos

- Node.js 20.9 ou superior
- pnpm 12

## Começar

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Comandos

```bash
pnpm dev       # desenvolvimento
pnpm build     # build de produção
pnpm start     # inicia o build
pnpm lint      # ESLint
pnpm typecheck # TypeScript
pnpm format    # Prettier
```

## Organização

- `src/pages`: rotas do Pages Router; cada rota importa uma view.
- `src/views`: composição das telas, organizada por página.
- `src/components`: componentes reutilizáveis da interface.
- `src/services`: comunicação com APIs e integrações externas.
- `src/constants`: valores compartilhados que não são tema visual.
- `src/types`: tipos compartilhados entre módulos.
- `src/theme`: tema visual e tipos do tema.
- `icons`: arquivos SVG ou imagens importados diretamente pelos componentes.
- `public`: arquivos servidos sem import, como favicon e imagens públicas.

Mantenha as rotas em `src/pages` pequenas: importe a tela correspondente de `src/views`. Para componentes específicos de uma única tela, eles podem ficar junto da view; mova-os para `src/components` quando forem reutilizados.

## Design System e tema

O `ThemeProvider` do Nexpy Design System e o CSS base são instalados em `src/pages/_app.tsx`. As cores do Design System e os tokens usados por styled-components ficam em `src/theme/theme.ts`. O tipo `DefaultTheme` em `src/theme/styled.d.ts` é derivado desse objeto, então atualize o tema nesse arquivo para manter os estilos tipados.

Para iniciar outro projeto, ajuste os tokens de cor em `src/theme/theme.ts` e o conteúdo da tela inicial em `src/views/Home/Home.tsx`.

## API opcional

O arquivo `.env.example` mostra a variável `API_URL`. Se definida no `.env.local`, as chamadas para `/api/v1/*` são encaminhadas para essa origem pelo rewrite de `next.config.ts`. Sem ela, o starter não depende de um backend.
