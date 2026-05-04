import { createClient } from "@hey-api/openapi-ts";
import { document } from "#/api/openapi/openapi.ts";

async function run(cmd: string, args: string[]) {
  const command = new Deno.Command(cmd, { args, stdin: "null" });
  const { code } = await command.spawn().status;
  if (code !== 0) throw new Error(`Command failed: ${cmd} ${args.join(" ")}`);
}

await createClient([
  {
    input: document,
    output: {
      path: "./src/api/openapi/generated",
      entryFile: false,
    },
    plugins: [
      { name: "@hey-api/typescript" },
      { name: "zod" },
    ],
  },
]);

// Keep the repo consistently clean after generation.
await run("deno", ["fmt"]);
await run("deno", ["lint"]);
await run("deno", ["check", "./src/**/*.ts"]);
