import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "完全数判断";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "is_perfect",
    description: "判断 n 是否为完全数（因子和 = n）。",
    parameters: {"n":{"type":"number","required":true,"description":"n"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const n = a.n | 0; let s = 1; for (let i = 2; i * i <= n; i++) if (n % i === 0) { s += i; if (i !== n / i) s += n / i; } return { output: n > 1 && s === n }; })(args),
  }));
}

export { apply, inject, name };
