import { defineConfig } from "tsdown";

export default defineConfig({
    entry: ["./src/index.ts"],
    platform: "neutral",
    unbundle: true,
    deps: {
        neverBundle: ["next", "react", "react/jsx-runtime"],
    },
    checks: {
        moduleLevelDirective: false,
    },
});
