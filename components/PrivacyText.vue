<script setup lang="ts">
// Testo dell'informativa privacy (dal pannello, o quello di partenza in
// composables/usePrivacy.ts). Usato da banner cookie, finestra privacy e
// pagina /privacy. Il colore lo decide il contenitore.
const { privacyHtml } = usePrivacyTexts();
</script>

<template>
  <div class="privacy-text" v-html="privacyHtml" />
</template>

<style scoped lang="scss">
.privacy-text {
  text-align: left;
  line-height: 1.6;

  :deep(h2) {
    margin: 2rem 0 0.75rem;
    font-size: 1.15rem;
    font-weight: 600;
    text-transform: none;
    letter-spacing: normal;
  }

  :deep(h3) {
    margin: 1.25rem 0 0.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-transform: none;
    letter-spacing: normal;
  }

  :deep(p) {
    margin: 0 0 0.75rem;
  }

  :deep(ul) {
    margin: 0 0 0.75rem;
    padding-left: 1.25rem;
    list-style: disc;
  }

  :deep(li) {
    margin-bottom: 0.35rem;
  }

  :deep(a) {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    word-break: break-word;
  }
}
</style>
