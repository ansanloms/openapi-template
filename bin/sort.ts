import { readFile, writeFile } from "node:fs/promises";
import * as path from "node:path";
import { parseArgs } from "node:util";
import * as yaml from "yaml";
import type { OpenAPIV3_1 } from "openapi-types";
import { schemaOrder } from "./schema-order.ts";

const { values } = parseArgs({
  options: { target: { type: "string", default: path.join(import.meta.dirname, "../api.yaml") } },
});

const SCHEMA_PREFIXES = ["Enum", "Request", "Response"];

const sortKeys = <T>(source: Record<string, T>, compare?: (a: string, b: string) => number) =>
  Object.fromEntries(
    Object.keys(source)
      .sort(compare)
      .map((key) => [key, source[key]]),
  );

const apiDoc = yaml.parse(await readFile(values.target, "utf8")) as OpenAPIV3_1.Document;
const { components } = apiDoc;

if (apiDoc.paths) {
  apiDoc.paths = sortKeys(apiDoc.paths);
}
if (components?.schemas) {
  components.schemas = sortKeys(components.schemas, schemaOrder(SCHEMA_PREFIXES));
}
if (components?.securitySchemes) {
  components.securitySchemes = sortKeys(components.securitySchemes);
}

await writeFile(values.target, yaml.stringify(apiDoc, { lineWidth: -1 }));
