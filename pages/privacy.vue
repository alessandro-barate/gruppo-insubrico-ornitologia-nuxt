<script setup>
// Pagina con l'informativa privacy completa (link nel footer).
// Il testo è lo stesso del banner cookie e dei moduli: composables/usePrivacy.ts
useSeoMeta({
  title: "Informativa Privacy | Gruppo Insubrico di Ornitologia",
  description:
    "Informativa sul trattamento dei dati personali e sui cookie del sito del Gruppo Insubrico di Ornitologia ODV.",
  ogTitle: "Informativa Privacy | Gruppo Insubrico di Ornitologia",
});

useHead({
  link: [{ rel: "canonical", href: "https://gruppoinsubrico.com/privacy" }],
});
</script>

<template>
  <div class="container">
    <div class="row">
      <div class="col">
        <article class="privacy-page">
          <h1>{{ PRIVACY_TITLE }}</h1>
          <PrivacyText />
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  width: 100%;
  padding-bottom: 10rem;
}

.privacy-page {
  width: min(800px, 90%);
  margin: 4rem auto 0;

  h1 {
    margin-bottom: 2.5rem;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .container {
    padding-bottom: 6rem;
  }

  .privacy-page {
    margin-top: 2.5rem;
    font-size: 0.95rem;

    h1 {
      margin-bottom: 1.5rem;
    }
  }
}
</style>
