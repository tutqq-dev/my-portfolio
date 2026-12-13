export default {
  "*.{ts,tsx}": [
    "eslint --max-warnings=0",
    "prettier --check",
    "vitest related --run --passWithNoTests",
    () => "tsc --noEmit",
  ],
  "*.{js,mjs,cjs,json,css,md,html,yml,yaml}": "prettier --check",
};
