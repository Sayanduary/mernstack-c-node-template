// @ts-check

import js from "@eslint/js";
import tseslint from "typescript-eslint";

const tsTypeCheckedConfigs = tseslint.configs.recommendedTypeChecked.map(
    (config) => ({
        ...config,
        files: ["**/*.ts"],
    }),
);

export default [
    {
        ignores: ["dist/**", "node_modules/**", "eslint.config.mjs"],
    },
    js.configs.recommended,
    ...tsTypeCheckedConfigs,
    {
        files: ["**/*.ts"],
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        rules: {
            // "no-console": "error",
            // "dot-notation": "error",
        },
    },
];
