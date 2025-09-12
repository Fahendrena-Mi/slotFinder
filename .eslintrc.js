// .eslintrc.js
module.exports = {
    parser: "@typescript-eslint/parser", // Specifies the ESLint parser
    extends: [
      "eslint:recommended", // Use recommended ESLint rules
      "plugin:@typescript-eslint/recommended", // Use recommended rules from @typescript-eslint/eslint-plugin
      "prettier", // Uses eslint-config-prettier to disable ESLint rules that would conflict with prettier
      "plugin:prettier/recommended" // Enables eslint-plugin-prettier and eslint-config-prettier. This will display prettier errors as ESLint errors. Make sure this is always the last configuration in the extends array.
    ],
    parserOptions: {
      ecmaVersion: 2020, // Allows for the parsing of modern ECMAScript features
      sourceType: "module" // Allows for the use of imports
    },
    rules: {
      // Place to add your custom ESLint rules here
      // E.g., "@typescript-eslint/explicit-module-boundary-types": "off",
      // Or to override rules from the extended configurations
      "prettier/prettier": "error"
    }
  };