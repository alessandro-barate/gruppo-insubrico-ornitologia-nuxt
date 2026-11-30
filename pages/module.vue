<script setup></script>
<template>
  <div class="container gradient-color-header">
    <div class="row">
      <div class="col">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSctRawpZspYI6KSO29AAsf707kIMmNacMvMJFt0nbDFe-eayw/viewform?embedded=true"
          frameborder="0"
          marginheight="0"
          marginwidth="0"
          >Caricamento…</iframe
        >
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.row {
  margin: 0 auto;
}

iframe {
  width: 100%;
  height: 3100px;
  margin-top: 8rem;

  @media (max-width: 768px) {
    height: 3500px;
    margin-top: 5rem;
    margin-bottom: 5rem;
  }
}
</style>
