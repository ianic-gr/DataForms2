import vuetify from "eslint-config-vuetify";

// Formatting is owned by Prettier (.prettierrc), so the preset's stylistic,
// import-sorting and template-layout rules are turned off to avoid conflicting with it.
export default vuetify(
  {
    ts: true,
    stylistic: false,
    perfectionist: false,
    antfu: false,
  },
  {
    rules: {
      "vue/script-indent": "off",
      "vue/html-indent": "off",
      "vue/max-attributes-per-line": "off",
      "vue/padding-line-between-tags": "off",
    },
  }
);
