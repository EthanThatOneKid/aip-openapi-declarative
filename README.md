## aip-openapi-declarative

Declarative OpenAPI 3.1 in TypeScript (Deno) that generates:

- `src/api/openapi/generated/types.gen.ts` — request/response TypeScript types
- `src/api/openapi/generated/zod.gen.ts` — runtime Zod validators

The example API is **resource-oriented** (Google AIP-inspired) using a minimal
Books domain:

- Publishers: `publishers/{publisherId}`
- Books: `publishers/{publisherId}/books/{bookId}`

### Quickstart

Generate types + validators:

```bash
deno task generate
```

Run the sample server:

```bash
deno task dev
```

### Where the “declarative” part lives

- **OpenAPI document**: `src/api/openapi/openapi.ts`
- **Schemas**: `src/api/openapi/components/schemas/**/*.schema.ts`
- **Paths**: `src/api/openapi/components/paths/**/*.paths.ts`
- **Generated output**: `src/api/openapi/generated/`
