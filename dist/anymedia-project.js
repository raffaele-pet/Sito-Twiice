/* AnyMedia Downloader: the animation first, then the app's own page. */
window.renderAnyMediaProject = (root, project) => {
  'use strict';
  const arrow = '<span class="action-arrow" aria-hidden="true"><svg class="twiice-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg></span>';
  const mark = '<svg class="am-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.6 4.2h14.8L12 15.2z"/><path class="am-mark-bar" d="M5 20.3h14"/></svg>';
  const download = `<a class="am-download" href="${project.download}">${mark}Scarica per Windows</a>`;
  const link = (href, label) => `<a class="action-link" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${arrow}</a>`;
  const steps = [
    ['Incolla il link', 'Anche più di uno alla volta: l’app li mette in coda.'],
    ['Scegli cosa salvare', 'Auto decide per te. Oppure chiedi solo il video, l’audio o le immagini, nella qualità che preferisci.'],
    ['Premi Scarica', 'Trovi tutto in Download, nella cartella AnyMedia.']
  ];
  const features = [
    ['Cartelle in ordine', 'Un file singolo va dritto nella cartella. Un album o una playlist restano insieme, in una sola cartella con il loro nome. Nessun file viene sovrascritto.'],
    ['Già completa', 'Non devi installare altro. I motori di download sono inclusi e si aggiornano da soli.'],
    ['Video che si aprono ovunque', 'Salva in MP4 e converte quando serve. Se preferisci il file originale, basta disattivare l’opzione.'],
    ['Solo l’audio, se vuoi', 'Da un video o da un brano ottieni direttamente un MP3 o un M4A.'],
    ['Accesso ai siti', 'Se un sito chiede l’account, accedi sulla sua pagina da una finestra dell’app. L’accesso resta cifrato sul tuo PC e puoi toglierlo quando vuoi.'],
    ['In italiano e in inglese', 'L’app segue la lingua di Windows.']
  ];
  const questions = [
    ['Perché Windows mostra un avviso?', `L’installer non è firmato, quindi Windows indica un autore sconosciuto. Scegli <strong>Ulteriori informazioni</strong>, poi <strong>Esegui comunque</strong>. L’installer è compilato su GitHub dal codice pubblico, e accanto a ogni <a href="${project.releases}" target="_blank" rel="noopener noreferrer">versione</a> trovi il codice SHA-256 per verificarlo.`],
    ['Funziona con tutti i siti?', 'No. Alcuni chiedono di accedere, i contenuti protetti non si possono salvare e le dirette si scaricano solo quando sono finite. Se un sito smette di funzionare, di solito basta aggiornare i motori dalle Impostazioni.'],
    ['È davvero gratis?', `Sì, e il <a href="${project.code}" target="_blank" rel="noopener noreferrer">codice è pubblico</a>, con licenza MIT. I download si basano su yt-dlp, gallery-dl, FFmpeg e Deno, ciascuno con la propria licenza.`],
    ['Posso scaricare qualsiasi cosa?', 'Scarica solo contenuti che hai il diritto di salvare: tuoi, liberi o con il permesso dell’autore.']
  ];
  document.body.classList.add('film-project', 'anymedia-project');
  document.querySelector('meta[name="description"]').content = project.metaDescription;
  root.innerHTML = `<article class="film-layout am-page">
    <section class="film-main" aria-label="Come funziona AnyMedia Downloader">
      <div class="film-video am-film"><iframe src="${project.animation}" title="Animazione: come funziona AnyMedia Downloader"></iframe></div>
      <p class="am-film-note">Sono download reali fatti con l’app, solo velocizzati.</p>
    </section>
    <section class="am-intro" aria-labelledby="film-title">
      <div class="am-name"><img src="assets/anymedia/icona.webp" alt="" width="192" height="192"><h1 class="film-title" id="film-title">${project.title}</h1></div>
      <div class="am-pitch">
        <p class="am-lead">Incolli un link. Ottieni il video, l’audio o le foto.</p>
        <p>AnyMedia Downloader riconosce cosa c’è dietro un link, lo scarica e lo salva in una cartella ordinata. Una sola finestra, nessuna registrazione.</p>
        <div class="am-actions">${download}${link(project.code, 'Codice su GitHub')}</div>
        <p class="am-facts">Gratis, per Windows 10 e 11 a 64 bit. Circa 125 MB.</p>
      </div>
    </section>
    <section class="am-how" aria-labelledby="am-how-title">
      <div><h2 id="am-how-title">Incolla, scegli, scarica.</h2>
      <ol>${steps.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></div>
      <img src="assets/anymedia/finestra.webp" width="1536" height="1016" loading="lazy" decoding="async" alt="La finestra di AnyMedia Downloader: in alto il campo per incollare un link, sotto un video in download al 63%, un album di 17 foto e un audio già salvati.">
    </section>
    <section class="am-split" aria-labelledby="am-features-title">
      <h2 id="am-features-title">Al resto pensa l’app.</h2>
      <div class="am-features">${features.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>
    </section>
    <section class="am-split" aria-labelledby="am-questions-title">
      <h2 id="am-questions-title">Prima di scaricarla.</h2>
      <div class="am-questions">${questions.map(([title, text], index) => `<details${index ? '' : ' open'}><summary>${title}</summary><p>${text}</p></details>`).join('')}</div>
    </section>
    <section class="am-get" aria-labelledby="am-get-title">
      ${mark}
      <div><h2 id="am-get-title">Provala con il primo link.</h2><p>Gratis, per Windows 10 e 11.</p></div>
      ${download}
    </section>
  </article>`;
  const film = root.querySelector('.am-film');
  film.firstElementChild.addEventListener('load', () => film.classList.add('is-loaded'), { once: true });
};
