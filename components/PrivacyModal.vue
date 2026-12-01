<script setup lang="ts">
// Finestra con l'informativa privacy, una sola per tutto il sito.
// Si apre da newsletter e modulo di contatto con usePrivacyModal().show().
// Sta sopra a tutto, anche alla finestra newsletter del footer.
const { open, hide } = usePrivacyModal();

const card = ref<HTMLElement | null>(null);
let opener: HTMLElement | null = null; // per ridare il focus alla chiusura
let previousOverflow = ""; // la finestra newsletter può aver già bloccato lo scroll

watch(open, async (isOpen) => {
  if (isOpen) {
    opener = document.activeElement as HTMLElement | null;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    await nextTick();
    card.value?.focus();
  } else {
    document.body.style.overflow = previousOverflow;
    opener?.focus();
  }
});

const onKey = (event: KeyboardEvent) => {
  if (open.value && event.key === "Escape") {
    // non chiude anche la finestra newsletter sotto
    event.stopImmediatePropagation();
    hide();
  }
};

onMounted(() => window.addEventListener("keydown", onKey, true));
onUnmounted(() => {
  window.removeEventListener("keydown", onKey, true);
  if (open.value) document.body.style.overflow = previousOverflow;
});
</script>

<template>
  <Transition name="privacy-modal">
    <div v-if="open" class="privacy-modal" @click="hide">
      <div
        ref="card"
        class="privacy-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-modal-title"
        tabindex="-1"
        @click.stop
      >
        <button class="privacy-modal__close" aria-label="Chiudi" @click="hide">
          <span aria-hidden="true">&times;</span>
        </button>
        <h2 id="privacy-modal-title">{{ PRIVACY_TITLE }}</h2>
        <PrivacyText />
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.privacy-modal {
  position: fixed;
  inset: 0;
  z-index: 10000; // sopra banner cookie (9999) e finestre del footer
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: rgba(0, 0, 0, 0.75);

  &__card {
    position: relative;
    width: 100%;
    max-width: 760px;
    max-height: 85vh;
    overflow-y: auto;
    padding: 3rem 2.5rem 2.5rem;
    border: 2px solid #333;
    border-radius: 0.75rem;
    background-color: #233162;
    color: #ddd;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    outline: none;

    h2 {
      margin-bottom: 1.5rem;
      font-size: 1.8rem;
      color: bisque;
      text-align: center;
    }

    .privacy-text :deep(h2),
    .privacy-text :deep(h3) {
      color: bisque;
    }
  }

  &__close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    font-size: 2.5rem;
    line-height: 1;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      color: bisque;
      transform: rotate(90deg);
    }
  }
}

.privacy-modal-enter-active,
.privacy-modal-leave-active {
  transition: opacity 0.3s ease;
}

.privacy-modal-enter-from,
.privacy-modal-leave-to {
  opacity: 0;
}

@media (max-width: 576px) {
  .privacy-modal {
    padding: 0.5rem;

    &__card {
      max-height: 90vh;
      padding: 2.5rem 1.25rem 1.5rem;
      font-size: 0.95rem;

      h2 {
        font-size: 1.5rem;
      }
    }

    &__close {
      width: 2rem;
      height: 2rem;
      font-size: 2rem;
    }
  }
}
</style>
