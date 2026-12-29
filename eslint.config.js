// ESLint flat config (read by ESLint 8.57+ and 9/10).
module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
    },
    rules: {
      "no-unused-vars": "error",
    },
  },
];
