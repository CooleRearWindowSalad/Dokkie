import { fileURLToPath } from "url";
import path from "path";
import globals from "globals";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default [
    // Ignores
    {
        ignores: [
            "eslint.config.mjs",
            "**/dist/"
        ],
    },
    // Defaults
    ...defaults,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
            },
            parserOptions: {
                project: "./tsconfig.json",
                tsconfigRootDir: __dirname,
            },
        },
    },
];
