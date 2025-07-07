module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  extends: ["eslint:recommended"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    // Error prevention
    "no-unused-vars": ["error", { argsIgnorePattern: "next|req|res" }],
    "no-undef": "error",
    "no-var": "error",

    // Code quality
    "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
    "prefer-const": "warn",

    // Style consistency (minimal set)
    semi: ["error", "always"],
    quotes: ["error", "single"],
    indent: ["error", 2],
  },
};
