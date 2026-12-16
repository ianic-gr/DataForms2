<script setup lang="ts">
  const messages = `import { en, el, de, pt } from "@ianicdev/dataforms2/locale";

const i18n = createI18n({
  legacy: false,
  messages: {
    en: { $dataforms: en },
    el: { $dataforms: el },
    // override or add a language
    fr: { $dataforms: { ...en, global: { submit: "Envoyer", cancel: "Annuler" } } },
  },
});`;
</script>

<template>
  <DocsPage
    title="Internationalisation"
    description="Two independent sets of strings: the UI strings from your app's vue-i18n, and the validation messages that follow each form's `locale` prop."
    :tags="['en', 'el', 'de', 'pt']"
  >
    <DocsHeading>UI strings</DocsHeading>
    <p>
      Buttons, “Select All”, the file upload texts and the messages of the custom rules come from
      <strong>your app's vue-i18n</strong>, under the <code>$dataforms</code> key, and follow the app's locale.
    </p>
    <DocsCode :code="messages" lang="ts" />

    <DocsAlert type="tip">
      Change the UI language of these docs in the <strong>settings</strong> drawer (<v-icon icon="mdi-cog-outline" size="small" />),
      then look at the “Select All” item on the <router-link to="/fields/selects">Selects</router-link> page.
    </DocsAlert>

    <DocsHeading>Validation messages</DocsHeading>
    <p>
      Validation messages come from <code>@vee-validate/i18n</code> in the form's <code>locale</code> prop:
      <code>en</code>, <code>el</code>, <code>de</code> or <code>pt</code>. Changing the prop switches them in place:
      errors already showing are regenerated.
    </p>

    <DocsExample file="features/i18n/locale">
      <p>Pick a language and submit the empty form.</p>
    </DocsExample>
  </DocsPage>
</template>
