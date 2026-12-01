<script setup>
// Immagine di sfondo e testi della finestra Trasparenza modificabili dal
// pannello (Testi delle pagine → Tutto il sito)
const { bg, c } = await usePageContent("sito");

// ─── Trasparenza sui contributi pubblici (Legge 124/2017) ───────
// Titolo e testo: pannello → Testi delle pagine → Tutto il sito.
// Documenti per anno: pannello → Trasparenza contributi. Si leggono solo
// quando la finestra viene aperta (non servono al resto della pagina).
const TRANSPARENCY_TEXT =
  "<p>Entro il 30 giugno di ogni anno, l'associazione è tenuta a pubblicare sul proprio sito l'elenco dei vantaggi economici (sovvenzioni, contributi, incarichi retribuiti) ricevuti da pubbliche amministrazioni se l'importo totale annuo è pari o superiore a <strong>10.000 euro</strong>.</p>";

const contributions = ref([]);
let contributionsLoaded = false;

const loadContributions = async () => {
  if (contributionsLoaded) return;
  try {
    contributions.value = (await apiFetch("/trasparenza")) ?? [];
    contributionsLoaded = true;
  } catch {
    // Backend non raggiungibile: la finestra mostra solo il testo
    contributions.value = [];
  }
};

const showZoomedCard = ref(false);
const showNewsletter = ref(false);

// Modal controls
const openZoomedCard = () => {
  showZoomedCard.value = true;
  loadContributions();
};

const closeZoomedCard = () => {
  showZoomedCard.value = false;
};

// Modale della newsletter: il link del footer la apre, il form è dentro
const newsletterCard = ref(null);
let newsletterOpener = null; // per ridare il focus al link alla chiusura

const openNewsletter = (event) => {
  newsletterOpener = event.currentTarget;
  showNewsletter.value = true;
};

const closeNewsletter = () => {
  showNewsletter.value = false;
  newsletterOpener?.focus();
};

// Con una modale aperta la pagina sotto non scorre
watch([showZoomedCard, showNewsletter], ([card, newsletter]) => {
  document.body.style.overflow = card || newsletter ? "hidden" : "";
});

// All'apertura il cursore va subito nel campo email
watch(showNewsletter, async (open) => {
  if (!open) return;
  await nextTick();
  newsletterCard.value?.querySelector('input[type="email"]')?.focus();
});

// Gestione tasto ESC per chiudere la modal
const handleEscKey = (event) => {
  if (event.key !== "Escape") return;
  if (showNewsletter.value) closeNewsletter();
  else if (showZoomedCard.value) closeZoomedCard();
};

// Lifecycle hooks
onMounted(() => {
  window.addEventListener("keydown", handleEscKey);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleEscKey);
  // Assicura che lo scroll sia ripristinato se il componente viene smontato
  document.body.style.overflow = "";
});
</script>

<template>
  <footer>
    <div class="container">
      <div class="row">
        <div class="col" :style="bg('footer_image')">
          <div class="main-container">
            <!-- Details section -->
            <div class="details-container">
              <!-- Copyright container -->
              <div class="copyright-container">
                <p>Gruppo Insubrico di Ornitologia</p>
                <p class="address">
                  c/o Civico Museo Insubrico di Storia Naturale
                </p>
                <p class="address">
                  Via Alessandro Manzoni 21 - 21050 Clivio (VA)
                </p>
                <p>&copy; 2014</p>
              </div>

              <!-- Footer details columns -->
              <div class="footer-details">
                <!-- First column -->
                <div class="details-column">
                  <h3 class="uppercase">contatti</h3>
                  <p>
                    <NuxtLink to="/form">Scrivici una mail</NuxtLink>
                  </p>
                  <p>
                    <!-- Apre la modale con il form della newsletter -->
                    <a
                      href="#"
                      role="button"
                      aria-haspopup="dialog"
                      @click.prevent="openNewsletter"
                      >Iscriviti alla newsletter</a
                    >
                  </p>
                  <p>
                    <a
                      href="https://maps.app.goo.gl/G423vvUeF7CLoAFDA"
                      target="_blank"
                      >Dove siamo</a
                    >
                  </p>
                  <p class="fiscal-code">Codice Fiscale 95067870121</p>
                  <a
                    href="https://servizi.lavoro.gov.it/runts/it-it/Ricerca-enti"
                    target="_blank"
                    >ODV - RUNTS 89826 del 07.11.2022</a
                  >
                </div>

                <!-- Second column -->
                <div class="details-column">
                  <h3 class="uppercase">il gruppo</h3>
                  <p>
                    <a href="/documents/atto-costitutivo.pdf" target="_blank"
                      >Atto Costitutivo</a
                    >
                  </p>
                  <p>
                    <a href="/documents/statuto.pdf" target="_blank">Statuto</a>
                  </p>
                  <p>
                    <a
                      href="/documents/iscrizione-registro-volontariato.pdf"
                      target="_blank"
                    >
                      Iscrizione Registro Volontariato
                    </a>
                  </p>
                  <p>
                    <a href="#" @click.prevent="openZoomedCard">
                      Trasparenza sui Contributi Pubblici
                    </a>
                  </p>
                  <p>
                    <NuxtLink to="/privacy">Informativa Privacy</NuxtLink>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Overlay -->
    <Transition name="modal">
      <div v-if="showZoomedCard" class="modal-overlay" @click="closeZoomedCard">
        <div class="zoomed-card" @click.stop>
          <button class="close-button" @click="closeZoomedCard">
            <span>&times;</span>
          </button>
          <div class="card-content">
            <h2>{{ c("transparency_title", "Obbligo Legge 124/2017") }}</h2>
            <div
              class="transparency-text"
              v-html="c('transparency_text', TRANSPARENCY_TEXT)"
            ></div>

            <!-- Documenti per anno (solo se ce n'è almeno uno) -->
            <template v-if="contributions.length">
              <h3 class="transparency-title">Documenti pubblicati</h3>
              <ul class="transparency-list">
                <li v-for="item in contributions" :key="item.year">
                  <a :href="item.file_url" target="_blank" rel="noopener">
                    <span class="transparency-list__year">{{ item.year }}</span>
                    <span class="transparency-list__note">
                      {{ item.note || "Contributi pubblici ricevuti" }}
                    </span>
                    <span class="transparency-list__file">PDF</span>
                  </a>
                </li>
              </ul>
            </template>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Modale della newsletter -->
    <Transition name="modal">
      <div v-if="showNewsletter" class="modal-overlay" @click="closeNewsletter">
        <div
          ref="newsletterCard"
          class="zoomed-card zoomed-card--newsletter"
          role="dialog"
          aria-modal="true"
          aria-labelledby="newsletter-modal-title"
          @click.stop
        >
          <button
            class="close-button"
            aria-label="Chiudi"
            @click="closeNewsletter"
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <div class="card-content">
            <h2 id="newsletter-modal-title">Newsletter</h2>
            <p>
              Ricevi via email le novità sulle attività, i corsi e le
              pubblicazioni del G.I.O.
            </p>
            <NewsletterForm variant="modal" />
          </div>
        </div>
      </div>
    </Transition>
  </footer>
</template>

<style scoped lang="scss">
footer {
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 1px;
    left: 0;
    width: 100%;
    height: 150px;
    background: #8c8882;
    clip-path: polygon(0 100%, 100% 0, 100% 100%);
    transform: translateY(-100%);

    @media (max-width: 576px) {
      height: 90px;
    }
  }
}

.col {
  width: 100%;
  background-size: cover;
  background-image: url(/images/footer/footer-image.webp);

  .main-container {
    padding-top: 3rem;
    background-color: rgba(128, 128, 128, 0.9);

    .logo-box {
      display: flex;
      width: 100%;
      padding: 2rem;

      .logo-container {
        width: 100%;
        justify-content: center;

        img {
          width: 35%;
        }
      }
    }

    .details-container {
      display: flex;
      width: 95%;
      margin: 0 auto;
      padding-bottom: 3rem;
      border-radius: 0.5rem;

      .copyright-container {
        width: 30%;
        margin-top: 3rem;
        font-size: 1.1rem;
        padding-top: 3rem;
        padding-left: 2.5rem;
        border-top: 1px solid black;

        .address {
          font-size: 0.85rem;
          padding-top: 0.5rem;
        }

        & p:last-child {
          font-size: 2rem;
          padding-top: 1rem;
        }
      }

      .footer-details {
        display: flex;
        width: 70%;
      }

      .details-column {
        margin-top: 3rem;
        text-align: center;
        width: 50%;
        color: black;
        border-top: 1px solid black;

        h3 {
          letter-spacing: 0.4rem;
          font-size: 1.5rem;
          padding-top: 3rem;
          margin-bottom: 4rem;
        }

        p {
          margin-bottom: 1.5rem;
        }

        a,
        .fiscal-code {
          transition:
            color 0.3s ease-in-out,
            text-decoration 0.6s ease-in-out;

          &:hover {
            color: bisque;
            text-underline-offset: 0.4rem;
            text-decoration: underline 2px solid bisque;
          }
        }
      }
    }
  }
}

// MEDIA QUERIES - TABLET
@media (max-width: 992px) {
  .col .main-container {
    .logo-box {
      .logo-container img {
        width: 64%;
      }
    }

    .details-container {
      flex-direction: column;
      align-items: center;

      .copyright-container {
        order: 1;
        width: 100%;
        padding: 2rem 0 0 0;
        margin-top: 2rem;
        text-align: center;
        border-top: 1px solid black;
      }

      .footer-details {
        flex-direction: row;
        justify-content: space-around;
        width: 100%;
      }

      .details-column {
        width: 45%;
      }
    }
  }
}

// MEDIA QUERIES - MOBILE
@media (max-width: 576px) {
  .logo-container,
  .copyright-container {
    margin: 0 auto;
  }

  .logo-box .logo-container img,
  .copyright-container {
    width: 60%;
  }

  .col .main-container {
    .logo-box {
      .logo-container {
        display: none;
      }
    }

    .details-container {
      width: 90%;
      display: flex;
      flex-direction: column;

      .copyright-container {
        width: 100%;
        order: 3;
        margin-top: 3rem;
        padding-top: 3rem;
        padding-left: 0;
        text-align: center;
        border-top: 1px solid black;
      }

      .footer-details {
        flex-direction: column;
        width: 100%;
      }

      .details-column {
        width: 100%;
        text-align: end;
        padding-left: 1rem;

        h3 {
          text-align: start;
          margin-bottom: 2rem;
        }

        p {
          padding-right: 1rem;
        }
      }
    }
  }
}

// MODAL STYLES
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 1rem;

  .zoomed-card {
    position: relative;
    background-color: #233162;

    // Newsletter: più stretta, il form non ha bisogno di spazio
    &--newsletter {
      max-width: 480px;
    }

    border: 2px solid #333;
    border-radius: 0.75rem;
    max-width: 600px;
    width: 100%;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);

    .close-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: transparent;
      border: none;
      color: #fff;
      font-size: 2.5rem;
      line-height: 1;
      cursor: pointer;
      padding: 0;
      width: 2.5rem;
      height: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      z-index: 10;

      &:hover {
        color: bisque;
        transform: rotate(90deg);
      }
    }

    .card-content {
      padding: 3rem 2.5rem 2.5rem 2.5rem;
      color: #fff;

      h2 {
        margin-bottom: 1.5rem;
        font-size: 1.8rem;
        color: bisque;
        text-align: center;
      }

      p,
      .transparency-text :deep(p) {
        margin-bottom: 1rem;
        line-height: 1.6;
        font-size: 1rem;
        color: #ddd;
      }

      // Trasparenza: elenco dei documenti per anno
      .transparency-title {
        margin: 2rem 0 1rem;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
        font-size: 1.1rem;
        font-weight: 500;
        color: bisque;
      }

      .transparency-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        text-align: left;

        li {
          width: 100%;
        }

        a {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          text-decoration: none;
          transition: background 0.3s ease;

          &:hover,
          &:focus-visible {
            background: rgba(255, 255, 255, 0.16);
          }
        }

        &__year {
          font-weight: 600;
          color: bisque;
          min-width: 3rem;
        }

        &__note {
          flex: 1;
          color: #ddd;
        }

        &__file {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          padding: 0.2rem 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 0.25rem;
        }
      }
    }
  }
}

// MODAL TRANSITIONS
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;

  .zoomed-card {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .zoomed-card {
    transform: scale(0.8);
  }
}

// RESPONSIVE - MODAL
@media (max-width: 576px) {
  .modal-overlay {
    padding: 0.5rem;

    .zoomed-card {
      max-width: 100%;
      max-height: 90vh;

      .close-button {
        font-size: 2rem;
        width: 2rem;
        height: 2rem;
      }

      .card-content {
        padding: 2.5rem 1.5rem 1.5rem 1.5rem;

        h2 {
          font-size: 1.5rem;
        }

        p,
        .transparency-text :deep(p) {
          font-size: 0.95rem;
        }

        .transparency-list a {
          gap: 0.75rem;
          padding: 0.6rem 0.75rem;
        }
      }
    }
  }
}
</style>
