import { Plugin } from "file:///C:/Users/Mr_AI/.config/openchamber/plugins/research-by-design/index.js"
console.log("IMPORT OK", typeof Plugin)
const mockDollar = (strings, ...vals) => {
  const cmd = String.raw(strings, ...vals)
  const fake = Promise.resolve({ stdout: "2\n", stderr: "", exitCode: 0 })
  fake.quiet = () => fake
  fake.nothrow = () => fake
  return fake
}
;(async () => {
try {
  const p = await Plugin({ $: mockDollar })
  console.log("Plugin keys", Object.keys(p))
  console.log("has tool", !!p.tool?.research_by_design)
  if (p.tool?.research_by_design) {
    console.log("tool description", p.tool.research_by_design.description.slice(0,120))
    console.log("tool args keys", Object.keys(p.tool.research_by_design.args || {}))
    console.log("=== calling execute with demo goal (1 iter) ===")
    const result = await p.tool.research_by_design.execute({
      goal: "test Etsy wedding taxonomy_id 475 demo - 100% Research by Design",
      depth: 1,
      maxIterations: 1
    }, { metadata: () => {} })
    console.log("execute result length", result.length)
    console.log(result.slice(0,800))
    console.log("=== HAS refine compare loop-back? ===")
    console.log("has websearch", result.includes("websearch"))
    console.log("has refine", result.includes("[refine]"))
    console.log("has compare", result.includes("[compare]"))
    console.log("has loop-back", result.includes("loop-back"))
    console.log("has 100% coverage", result.includes("100% coverage"))
  }
} catch(e) {
  console.error("FAIL", e.message)
  console.error(e.stack)
}
})()
