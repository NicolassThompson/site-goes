// Header e Footer compartilhados — injetados via JS para evitar duplicação

(function () {
  const PHONE_DISPLAY = '(27) 3062-2282';
  const PHONE_TEL = '+5527306222822';
  const WHATSAPP = 'https://wa.me/5527306222822';
  const INSTAGRAM = 'https://www.instagram.com/grupodeortopedia/';
  const FACEBOOK = 'https://www.facebook.com/grupodeortopedia/';
  const ADDRESS = 'Rua Porto Alegre, 331 — Itapoã, Vila Velha/ES';

  // Ícones SVG inline (sem cortes)
  const iconPhone = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 0 0-1.02.24l-2.2 2.2a15.07 15.07 0 0 1-6.59-6.59l2.2-2.21a1 1 0 0 0 .25-1.01A11.36 11.36 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1c0 9.39 7.61 17 17 17a1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z"/></svg>';
  const iconPin = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';
  const iconClock = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm.5 5h-1.5v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>';
  const iconInsta = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.9.1 5 .3 4.3.6c-.8.3-1.5.7-2.1 1.4C1.5 2.6 1.1 3.3.8 4.1c-.3.7-.5 1.6-.6 2.8C.1 8.1 0 8.5 0 12s0 3.9.1 5.1c.1 1.2.3 2.1.6 2.8.3.8.7 1.5 1.4 2.1.7.7 1.4 1.1 2.1 1.4.7.3 1.6.5 2.8.6 1.2.1 1.6.1 5.1.1s3.9 0 5.1-.1c1.2-.1 2.1-.3 2.8-.6.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.4 1.4-2.1.3-.7.5-1.6.6-2.8.1-1.2.1-1.6.1-5.1s0-3.9-.1-5.1c-.1-1.2-.3-2.1-.6-2.8-.3-.8-.7-1.5-1.4-2.1C21.4 1.5 20.7 1.1 19.9.8c-.7-.3-1.6-.5-2.8-.6C15.9 0 15.5 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zM12 16c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z"/></svg>';
  const iconFb = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.7 0H1.3C.6 0 0 .6 0 1.3v21.3c0 .8.6 1.4 1.3 1.4h11.5v-9.3H9.7v-3.6h3.1V8.4c0-3.1 1.9-4.8 4.7-4.8 1.3 0 2.5.1 2.8.1v3.3h-1.9c-1.5 0-1.8.7-1.8 1.8v2.3h3.6l-.5 3.6h-3.1V24h6.1c.7 0 1.3-.6 1.3-1.3V1.3C24 .6 23.4 0 22.7 0z"/></svg>';
  const iconWa = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  const headerHTML = `
    <header class="site-header" id="siteHeader">
      <div class="top-bar">
        <div class="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-5 text-xs">
            <span class="flex items-center gap-1.5">${iconPhone} ${PHONE_DISPLAY}</span>
            <span class="hidden sm:flex items-center gap-1.5">${iconClock} SEG a QUI 08:00 às 18:00 · SEX 08:00 às 17:00</span>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <a href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram" class="hover:opacity-75 transition">${iconInsta}</a>
            <a href="${FACEBOOK}" target="_blank" rel="noopener" aria-label="Facebook" class="hover:opacity-75 transition">${iconFb}</a>
          </div>
        </div>
      </div>

      <div class="main-bar">
        <div class="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <a href="index.html" class="flex items-center gap-2">
            <img src="assets/img/Preenchimento-de-Cor-1.png" alt="Clínica Goes" class="h-12 w-auto logo-light" style="filter: brightness(0) invert(1);">
            <img src="assets/img/Preenchimento-de-Cor-1.png" alt="Clínica Goes" class="h-12 w-auto logo-default">
          </a>

          <nav class="desktop-nav flex items-center gap-7">
            <a href="index.html"            data-page="index"            class="nav-link">Início</a>
            <a href="clinica.html"          data-page="clinica"          class="nav-link">Clínica</a>
            <a href="especialidades.html"   data-page="especialidades"   class="nav-link">Especialidades</a>
            <a href="corpo-medico.html"     data-page="corpo-medico"     class="nav-link">Corpo Médico</a>
            <a href="convenios.html"        data-page="convenios"        class="nav-link">Convênios</a>
            <a href="reembolso-medico.html" data-page="reembolso-medico" class="nav-link">Reembolso</a>
            <a href="contato.html"          data-page="contato"          class="nav-link">Contato</a>
          </nav>

          <a href="${WHATSAPP}" class="btn btn-primary hidden lg:inline-flex" target="_blank" rel="noopener">Agendar Consulta</a>

          <button class="mobile-toggle" aria-label="Abrir menu">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-overlay"></div>
    <aside class="mobile-nav">
      <a href="index.html"            data-page="index">Início</a>
      <a href="clinica.html"          data-page="clinica">Clínica</a>
      <a href="especialidades.html"   data-page="especialidades">Especialidades</a>
      <a href="corpo-medico.html"     data-page="corpo-medico">Corpo Médico</a>
      <a href="convenios.html"        data-page="convenios">Convênios</a>
      <a href="reembolso-medico.html" data-page="reembolso-medico">Reembolso</a>
      <a href="contato.html"          data-page="contato">Contato</a>
      <a href="${WHATSAPP}" target="_blank" rel="noopener" class="!text-white !bg-[var(--brand)] text-center mt-4 !px-4 !py-3">Agendar Consulta</a>
    </aside>

    <a class="wa-float" href="${WHATSAPP}" target="_blank" rel="noopener" aria-label="Fale no WhatsApp">${iconWa}</a>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-4 gap-10">
          <div>
            <img src="assets/img/Preenchimento-de-Cor-1.png" alt="Clínica Goes" class="h-16 w-auto mb-4" style="filter: brightness(0) invert(1);">
            <p class="opacity-80 text-sm leading-relaxed">Atendimento ortopédico especializado no Espírito Santo. Equipe multidisciplinar focada em excelência, ética e cuidado integral.</p>
            <div class="social mt-5 flex gap-2">
              <a href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram" class="!w-10 !h-10">${iconInsta}</a>
              <a href="${FACEBOOK}"  target="_blank" rel="noopener" aria-label="Facebook"  class="!w-10 !h-10">${iconFb}</a>
              <a href="${WHATSAPP}"  target="_blank" rel="noopener" aria-label="WhatsApp"  class="!w-10 !h-10">${iconWa}</a>
            </div>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul>
              <li><a href="index.html">Início</a></li>
              <li><a href="clinica.html">Clínica</a></li>
              <li><a href="especialidades.html">Especialidades</a></li>
              <li><a href="corpo-medico.html">Corpo Médico</a></li>
              <li><a href="convenios.html">Convênios</a></li>
              <li><a href="reembolso-medico.html">Reembolso médico</a></li>
              <li><a href="contato.html">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4>Atendimento</h4>
            <ul>
              <li><strong class="text-white">Segunda a quinta:</strong><br>08:00 às 18:00</li>
              <li><strong class="text-white">Sexta:</strong><br>08:00 às 17:00</li>
              <li class="mt-3"><a href="${WHATSAPP}" target="_blank" rel="noopener" class="inline-flex items-center gap-2">${iconWa} Atendimento via WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <h4>Onde estamos</h4>
            <ul>
              <li>Rua Porto Alegre, 331<br>Itapoã — Vila Velha/ES</li>
              <li class="mt-3"><a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a></li>
              <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">@grupodeortopedia</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          © <span id="year"></span> Clínica Goes — Grupo de Ortopedia do Espírito Santo. Todos os direitos reservados.
          <span class="block mt-1 opacity-60">Protótipo de refatoração visual.</span>
        </div>
      </div>
    </footer>
  `;

  const headerSlot = document.getElementById('header-slot');
  const footerSlot = document.getElementById('footer-slot');
  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
