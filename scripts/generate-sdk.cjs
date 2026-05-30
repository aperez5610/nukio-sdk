const fs = require("fs");
const path = require("path");

const openapiPath = path.join(process.cwd(), "openapi.json");
const outputPath = path.join(process.cwd(), "src", "generated.ts");

const spec = JSON.parse(fs.readFileSync(openapiPath, "utf8"));

function toCamelCase(value) {
  return String(value)
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "")
    .replace(/^./, (chr) => chr.toLowerCase());
}

function sanitizeName(name) {
  const cleaned = toCamelCase(name || "request");
  return /^[0-9]/.test(cleaned) ? `operation${cleaned}` : cleaned;
}

function uniqueName(base, used) {
  let name = base;
  let i = 2;
  while (used.has(name)) {
    name = `${base}${i}`;
    i++;
  }
  used.add(name);
  return name;
}

function getPathParams(pathTemplate) {
  return [...pathTemplate.matchAll(/{([^}]+)}/g)].map((m) => m[1]);
}

const groups = {};
const usedByGroup = {};

for (const [route, pathItem] of Object.entries(spec.paths || {})) {
  for (const method of ["get", "post", "put", "patch", "delete"]) {
    const operation = pathItem[method];
    if (!operation) continue;

    const tag = operation.tags?.[0] || "Default";
    const groupName = sanitizeName(tag);

    if (!groups[groupName]) groups[groupName] = [];
    if (!usedByGroup[groupName]) usedByGroup[groupName] = new Set();

    const summary = operation.summary || `${method} ${route}`;
    const baseName = sanitizeName(summary);
    const name = uniqueName(baseName, usedByGroup[groupName]);

    const pathParams = [
      ...(pathItem.parameters || []),
      ...(operation.parameters || [])
    ].filter((p) => p.in === "path");

    const paramNames = pathParams.map((p) => p.name);
    const requestBody = operation.requestBody;

    groups[groupName].push({
      name,
      method: method.toUpperCase(),
      route,
      summary,
      paramNames,
      hasBody: Boolean(requestBody)
    });
  }
}

let code = `/* AUTO-GENERATED FILE. DO NOT EDIT MANUALLY.
 * Generated from openapi.json
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type GeneratedRequest = <T = any>(
  method: HttpMethod,
  path: string,
  data?: any
) => Promise<T>;

function buildPath(template: string, params: Record<string, string | number | boolean | undefined>) {
  let path = template;

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      throw new Error(\`Missing required path parameter: \${key}\`);
    }

    path = path.replace(\`{\${key}}\`, encodeURIComponent(String(value)));
  }

  return path;
}

`;

for (const [groupName, operations] of Object.entries(groups)) {
  code += `export function create${groupName[0].toUpperCase() + groupName.slice(1)}Api(request: GeneratedRequest) {
  return {
`;

  for (const op of operations) {
    const args = [];

    for (const p of op.paramNames) {
      args.push(`${p}: string | number`);
    }

    if (op.hasBody) {
      args.push(`data?: any`);
    }

    const dataArg = op.hasBody ? ", data" : "";

    code += `    /** ${op.summary} */
    ${op.name}: async <T = any>(${args.join(", ")}): Promise<T> => {
      const path = buildPath(${JSON.stringify(op.route)}, { ${op.paramNames.join(", ")} });
      return request<T>(${JSON.stringify(op.method)}, path${dataArg});
    },

`;
  }

  code += `  };
}

`;
}

code += `export function createGeneratedApis(request: GeneratedRequest) {
  return {
`;

for (const groupName of Object.keys(groups)) {
  code += `    ${groupName}: create${groupName[0].toUpperCase() + groupName.slice(1)}Api(request),
`;
}

code += `  };
}

`;

fs.writeFileSync(outputPath, code);
console.log(`Generated ${outputPath}`);
console.log(`Groups: ${Object.keys(groups).join(", ")}`);
