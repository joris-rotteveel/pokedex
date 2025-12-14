This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

This project uses [pnpm](https://pnpm.io) as the package manager and [nvm](https://github.com/nvm-sh/nvm) for Node.js version management.

### Prerequisites

- Install [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager)
- Install the required Node.js version using nvm (check `.nvmrc` if present)
- Install [pnpm](https://pnpm.io/installation)

### Load correct Node version

```bash
nvm use
```

### Running the Development Server

First, install dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Code Structure

### State Management with React Context

The application uses a dual-context pattern for efficient state management:

- **`PokemonStateContext`**: Provides read-only access to the Pokemon state. Components that only need to read state can subscribe to this context.
- **`PokemonDispatchContext`**: Provides the dispatch function for updating state. Components that only need to dispatch actions can subscribe to this context without re-rendering when state changes.

This separation prevents unnecessary re-renders and improves performance. The contexts are defined in `context/PokemonContext.tsx` and wrapped around the entire application in `app/layout.tsx`.

### Client-Side State for Responsive Filtering

All Pokemon data is maintained in client-side state (`allPokemon` array) to enable instant, responsive filtering and sorting:

- **Accumulative Loading**: Pokemon are accumulated in the `allPokemon` state array as users load more pages. This means once a Pokemon is loaded, it stays in memory.
- **Client-Side Filtering**: When users search or filter, the application filters through the already-loaded Pokemon instantly without making API calls (unless the Pokemon isn't found locally).
- **Memoized Computations**: Filtering and sorting are memoized using `useMemo`, ensuring they only recompute when dependencies change.
- **Incremental Updates**: The "Load More" functionality appends new Pokemon to the existing state, building up a comprehensive collection over time.

### Architecture Patterns

- **Server-Side Rendering (SSR)**: Initial Pokemon data is fetched server-side in `app/page.tsx` for fast initial page loads and SEO benefits.
- **Client-Side Hydration**: The `PokemonClientPage` component receives initial data as props and hydrates the React context on the client side.
- **Reducer Pattern**: State updates are managed through a `useReducer` hook with well-defined action types, making state changes predictable and debuggable.
- **Custom Hooks**: The `usePokemonActions` hook provides convenient methods (`loadMore`, `searchPokemon`, `setSorting`, `clearSearch`) that encapsulate complex logic and API calls.

### Key Directories

- `app/`: Next.js App Router pages and API routes
- `components/`: Reusable React components (client-side)
- `context/`: React Context providers and state management
- `lib/`: Utility functions for data fetching and sorting
- `types/`: TypeScript type definitions

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
