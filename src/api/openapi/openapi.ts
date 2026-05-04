import type { OpenAPIV3_1 } from "openapi-types";
import { collectPathItems, collectSchemas, importGlob } from "./utils.ts";

const schemasGlob = new URL(
  "./components/schemas/**/*.schema.ts",
  import.meta.url,
);
const pathsGlob = new URL("./components/paths/**/*.paths.ts", import.meta.url);

const [schemas, paths] = await Promise.all([
  importGlob(schemasGlob).then((modules) => collectSchemas(modules)),
  importGlob(pathsGlob).then((modules) => collectPathItems(modules)),
]);

export const document: OpenAPIV3_1.Document = {
  openapi: "3.1.0",
  info: {
    title: "Books API (AIP-style)",
    version: "0.0.0",
    description:
      "A minimal resource-oriented API that demonstrates a declarative OpenAPI-in-TS pattern " +
      "with generated TypeScript + Zod validators.",
  },
  servers: [{ url: "http://localhost:8787" }],
  components: { schemas },
  paths,
};
