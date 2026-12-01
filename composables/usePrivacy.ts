// ─── INFORMATIVA PRIVACY E COOKIE ────────────────────────
// Un solo testo dell'informativa, mostrato in quattro punti del sito:
//   • banner dei cookie (all'arrivo sul sito e dal bottone "Cookies")
//   • modulo newsletter e modulo di contatto (link "informativa privacy")
//   • pagina /privacy (link nel footer)
//
// I testi si modificano dal pannello: Testi delle pagine → Tutto il sito →
// «Informativa privacy» e «Banner cookie». Le costanti qui sotto sono il
// testo di partenza: valgono se il campo del pannello è vuoto o se il
// backend non risponde.
//
// Il footer (in ogni pagina) legge già i testi di "sito" dal pannello:
// usePrivacyTexts() riusa quei dati, senza una seconda chiamata.

export const PRIVACY_TITLE = "Informativa Privacy";

export const COOKIE_TEXT = `<p>Il sito del G.I.O. <strong>non installa cookie propri</strong> (né tecnici, né analitici, né di profilazione).</p><p>Solo la pagina con la domanda di ammissione a socio incorpora un modulo di Google, che usa cookie tecnici e di sicurezza necessari al suo funzionamento.</p>`;

export const PRIVACY_TEXT = `<p><strong>Informativa sul trattamento dei dati personali</strong> (art. 13 Regolamento UE 2016/679 - GDPR)</p>
<p>La presente informativa, resa ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR), descrive le modalità di trattamento dei dati personali degli utenti che consultano e interagiscono con il sito web <a href="https://gruppoinsubrico.com/">https://gruppoinsubrico.com/</a> (di seguito, il "Sito"), nonché dei soggetti che richiedono l'iscrizione come soci, effettuano donazioni o partecipano alle attività, ai corsi e agli eventi organizzati dal Gruppo Insubrico di Ornitologia ODV.</p>
<h2>1. Titolare del Trattamento</h2>
<p>Il Titolare del trattamento dei dati è:</p>
<ul>
<li><strong>Denominazione:</strong> Gruppo Insubrico di Ornitologia ODV (di seguito "G.I.O.")</li>
<li><strong>Sede legale:</strong> c/o Civico Museo Insubrico di Storia Naturale, Via Alessandro Manzoni 21 - 21050 Clivio (VA)</li>
<li><strong>Codice Fiscale:</strong> 95067870121</li>
<li><strong>Iscrizione RUNTS:</strong> Rep. n. 89826 del 07/11/2022</li>
<li><strong>Email di contatto:</strong> <a href="mailto:gruppoinsubricoornitologia@gmail.com">gruppoinsubricoornitologia@gmail.com</a></li>
</ul>
<h2>2. Tipologia di dati raccolti, finalità e base giuridica</h2>
<h3>a) Dati di navigazione</h3>
<p>I sistemi informatici e l'infrastruttura di hosting preposti al funzionamento del Sito acquisiscono, nel corso del loro normale esercizio, alcuni dati tecnici la cui trasmissione è implicita nell'uso dei protocolli di comunicazione di Internet (es. indirizzi IP, orario della richiesta, codice di risposta del server, log di sistema).</p>
<p><strong>Finalità:</strong> Consentire la corretta visualizzazione delle pagine e garantire la sicurezza informatica del Sito.</p>
<p><strong>Base giuridica:</strong> Legittimo interesse del Titolare (art. 6, par. 1, lett. f, GDPR) al corretto funzionamento e alla sicurezza della piattaforma.</p>
<h3>b) Iscrizione alla Newsletter</h3>
<p>Compilando l'apposito modulo presente sul Sito, l'utente fornisce il proprio indirizzo email.</p>
<p><strong>Finalità:</strong> Invio periodico di comunicazioni informative, aggiornamenti sui progetti di ricerca, eventi, corsi, escursioni e pubblicazioni scientifiche del G.I.O. Il servizio di invio e gestione delle liste di distribuzione è erogato tramite la piattaforma Mailchimp (Intuit Inc.).</p>
<p><strong>Base giuridica:</strong> Consenso esplicito dell'interessato (art. 6, par. 1, lett. a, GDPR). Il consenso è revocabile in qualsiasi momento tramite l'apposito link di disiscrizione presente in calce a ogni email o scrivendo al Titolare.</p>
<h3>c) Richiesta di ammissione a Socio (tramite Modulo Google incorporato)</h3>
<p>Nella sezione dedicata del Sito, l'utente può compilare il modulo di domanda di adesione all'associazione. Il servizio è erogato tramite Google Moduli (Google Forms), strumento incorporato nella pagina web. Attraverso tale modulo vengono raccolti dati anagrafici e di contatto (es. nome, cognome, luogo e data di nascita, codice fiscale, indirizzo di residenza, email, numero di telefono), nonché eventuali informazioni facoltative inserite liberamente dall'utente. Non vengono raccolti dati appartenenti a categorie particolari ai sensi dell'art. 9 GDPR.</p>
<p><strong>Finalità:</strong> Gestire la procedura di ammissione a socio secondo quanto previsto dallo Statuto associativo, tenere il Libro Soci e Volontari, adempiere agli obblighi amministrativi, fiscali e assicurativi connessi alla qualifica di socio/volontario e inviare comunicazioni istituzionali (es. convocazioni di assemblee).</p>
<p><strong>Base giuridica:</strong> Esecuzione di misure precontrattuali e del rapporto associativo (art. 6, par. 1, lett. b, GDPR) nonché adempimento di obblighi di legge gravanti sulle Organizzazioni di Volontariato (art. 6, par. 1, lett. c, GDPR).</p>
<p><strong>Trattamento dei dati di soggetti minorenni:</strong> Qualora la richiesta di ammissione a socio riguardi un soggetto minorenne, il conferimento dei dati e il relativo consenso al trattamento devono essere prestati esclusivamente da chi esercita la responsabilità genitoriale (genitore o tutore legale), i cui dati identificativi vengono raccolti unitamente a quelli del minore al fine di comprovare la legittimazione alla richiesta e gestire i rapporti istituzionali e assicurativi.</p>
<h3>d) Dati forniti volontariamente via email tramite Form di Contatto</h3>
<p>L'invio facoltativo e volontario di messaggi tramite il Form di Contatto o di posta elettronica agli indirizzi indicati sul Sito comporta l'acquisizione dell'indirizzo del mittente e degli eventuali altri dati personali inseriti nella comunicazione, al solo fine di rispondere alle richieste ricevute.</p>
<p><strong>Finalità:</strong> Rispondere a domande o richieste di informazioni.</p>
<p><strong>Base giuridica:</strong> Esecuzione di misure precontrattuali adottate su richiesta dell'interessato (art. 6, par. 1, lett. b, GDPR).</p>
<h3>e) Donazioni ed erogazioni liberali</h3>
<p>Qualora l'utente decida di sostenere l'associazione effettuando una donazione o un'erogazione liberale (tramite bonifico bancario o altri strumenti di pagamento tracciabili indicati sul Sito), il Titolare raccoglie i dati anagrafici, di contatto, il codice fiscale (ove necessario per l'emissione di ricevute o per le comunicazioni all'Agenzia delle Entrate ai fini delle detrazioni/deduzioni fiscali) e i dati relativi alla transazione economica (es. importo, data, causale).</p>
<p><strong>Finalità:</strong> Gestire e contabilizzare l'erogazione liberale, emettere le relative ricevute o attestazioni, inviare eventuali comunicazioni di ringraziamento strettamente legate alla donazione e adempiere agli obblighi contabili, amministrativi e fiscali previsti dalla normativa vigente per gli Enti del Terzo Settore (inclusa la trasmissione dei dati all'Agenzia delle Entrate per la dichiarazione dei redditi precompilata, ove applicabile).</p>
<p><strong>Base giuridica:</strong> Adempimento di obblighi legali e fiscali cui è soggetto il Titolare (art. 6, par. 1, lett. c, GDPR) nonché esecuzione delle operazioni connesse al perfezionamento della donazione richiesta dall'interessato (art. 6, par. 1, lett. b, GDPR).</p>
<h2>3. Cookie e servizi di terze parti</h2>
<p><strong>Cookie propri:</strong> Il Sito, gestito dal G.I.O., non installa cookie propri (né tecnici, né analitici, né di profilazione).</p>
<p><strong>Modulo incorporato (Google Moduli):</strong> nella pagina dedicata alla richiesta di ammissione a socio, il Sito incorpora un modulo tramite tecnologia iframe fornito da Google Ireland Limited. La visualizzazione di tale modulo comporta l'installazione da parte di Google di cookie tecnici e di sicurezza di terza parte, strettamente necessari al funzionamento del form e alla prevenzione dello spam. Trattandosi di strumenti funzionali all'erogazione di un servizio esplicitamente richiesto dall'utente, non è richiesto il consenso preventivo tramite banner. Per ogni dettaglio si rimanda alla Privacy Policy di Google.</p>
<p><strong>Link esterni:</strong> il Sito contiene collegamenti ipertestuali (link) verso siti web, piattaforme e canali esterni (quali, a titolo esemplificativo, Google Maps per visualizzare la posizione della sede, le pagine ufficiali sui social network Facebook e Instagram, nonché portali di interesse naturalistico o istituzionale). Tali collegamenti costituiscono semplici rinvii a piattaforme terze e non comportano alcuna trasmissione automatica di dati personali durante la navigazione sul Sito. Cliccando su questi link, l'utente abbandona il Sito e accede a piattaforme esterne gestite da soggetti terzi che operano in qualità di autonomi Titolari del trattamento. Per informazioni sulle modalità con cui tali piattaforme raccolgono e trattano i dati personali, si invita l'utente a consultare le rispettive informative sulla privacy.</p>
<p><strong>Gestione dei cookie:</strong> L'utente può gestire o disabilitare i cookie in qualsiasi momento tramite le impostazioni del proprio browser (la disattivazione potrebbe impedire il corretto funzionamento del modulo di iscrizione).</p>
<h2>4. Destinatari dei dati e trasferimento verso Paesi terzi</h2>
<p>I dati personali raccolti non saranno diffusi, ma potranno essere comunicati a soggetti terzi che forniscono servizi strettamente necessari all'operatività del Sito e alle attività istituzionali dell'associazione (es. fornitore del servizio di hosting Vercel Inc., piattaforma di gestione newsletter Mailchimp/Intuit Inc., Google Ireland Limited per il modulo online, istituti bancari o gestori di pagamento per l'elaborazione delle donazioni, consulenti contabili/fiscali e l'Agenzia delle Entrate per gli adempimenti di legge). Tali soggetti operano, a seconda dei casi, come Responsabili del trattamento ai sensi dell'art. 28 GDPR o come autonomi Titolari.</p>
<p>L'utilizzo di alcuni servizi tecnologici (Google, Intuit/Mailchimp, Vercel) può comportare il trasferimento di dati personali verso gli Stati Uniti. Tali trasferimenti avvengono nel rispetto del Capo V del GDPR, sulla base delle decisioni di adeguatezza adottate dalla Commissione Europea (EU-U.S. Data Privacy Framework) o mediante la sottoscrizione di Clausole Contrattuali Standard (SCC).</p>
<h2>5. Modalità del trattamento</h2>
<p>Il trattamento avviene con strumenti informatici e telematici adottando misure di sicurezza adeguate a prevenire la perdita, l'uso illecito o l'accesso non autorizzato ai dati.</p>
<p>I dati potranno essere trattati da soggetti autorizzati interni all'associazione (es. membri dell'Organo di Amministrazione per la gestione del Libro Soci e Volontari e della contabilità).</p>
<h2>6. Periodo di conservazione dei dati</h2>
<ul>
<li><strong>Dati tecnici di navigazione:</strong> conservati sui server di hosting per il tempo strettamente necessario alla sicurezza del sistema (generalmente pochi giorni).</li>
<li><strong>Dati per la Newsletter:</strong> conservati fino alla revoca del consenso (disiscrizione) da parte dell'utente.</li>
<li><strong>Dati dei Soci (Modulo Google):</strong> conservati per tutta la durata del rapporto associativo e, successivamente alla cessazione, per 10 anni in conformità agli obblighi civilistici, fiscali e di tenuta dei registri delle associazioni del Terzo Settore.</li>
<li><strong>Dati relativi alle Donazioni:</strong> conservati per 10 anni dalla data dell'erogazione, in ottemperanza agli obblighi di conservazione delle scritture contabili e fiscali previsti dalla legge.</li>
<li><strong>Dati del Form di Contatto:</strong> conservati per il tempo strettamente necessario a gestire ed evadere la richiesta.</li>
</ul>
<h2>7. Diritti dell'interessato</h2>
<p>In qualità di interessato, l'utente può esercitare in qualsiasi momento i diritti previsti dagli artt. 15–22 del GDPR (accesso ai dati, rettifica, cancellazione, limitazione, opposizione al trattamento, revoca del consenso) scrivendo all'indirizzo email <a href="mailto:gruppoinsubricoornitologia@gmail.com">gruppoinsubricoornitologia@gmail.com</a>.</p>
<p>Resta inoltre salvo il diritto di proporre reclamo all'Autorità Garante per la Protezione dei Dati Personali (<a href="https://www.garanteprivacy.it">www.garanteprivacy.it</a>).</p>
<h2>8. Aggiornamenti e norme di riferimento</h2>
<p>Per quanto non espressamente indicato nella presente informativa, si rinvia al Regolamento (UE) 2016/679. La presente informativa può essere aggiornata nel tempo: la versione in vigore è quella pubblicata sul Sito, con indicazione della data di ultimo aggiornamento.</p>
<p><em>Ultimo aggiornamento: Novembre 2026</em></p>`;

// Testi dal pannello, con il testo di partenza come riserva
export function usePrivacyTexts() {
  const { data } = useNuxtData<Record<string, string | null>>(
    "page-content-sito",
  );
  return {
    privacyHtml: computed(() => data.value?.privacy_text || PRIVACY_TEXT),
    cookieHtml: computed(() => data.value?.cookie_text || COOKIE_TEXT),
  };
}

// Finestra con l'informativa: una sola per tutto il sito
// (<PrivacyModal /> in layouts/default.vue), si apre da qualsiasi componente.
export function usePrivacyModal() {
  const open = useState("privacy-modal-open", () => false);
  const show = () => {
    open.value = true;
  };
  const hide = () => {
    open.value = false;
  };
  return { open, show, hide };
}
