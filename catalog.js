/* Ligação ao PCstart Catalog.
   O conteúdo gerido no Catalog (portfólio, testemunhos, notícias, redes sociais) substitui o conteúdo fixo da página.
   Se uma lista estiver vazia no Catalog, ou se o Catalog não responder, fica o conteúdo fixo do HTML. */
(() => {
  const CATALOG = {
    url: 'https://piorpmihwtodogkbuppu.supabase.co',
    key: 'sb_publishable_bOHyPLnkutA0ASMauBiXcw_wrzzFaZR', // chave pública: só dá acesso ao conteúdo publicado
    slug: 'weloveevents',
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (m) => {
    const u = m && m.url;
    if (!u) return '';
    return u.startsWith('/') ? CATALOG.url + u : u;
  };
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const data = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')} ${MESES[d.getMonth()]}, ${d.getFullYear()}`;
  };

  const rpc = (fn, body) =>
    fetch(`${CATALOG.url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: CATALOG.key, Authorization: `Bearer ${CATALOG.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) throw new Error(`Catalog: ${r.status}`);
      return r.json();
    });

  /* ---------- Portfólio (produtos do Catalog) ---------- */
  function portfolio(produtos) {
    const grid = document.querySelector('#portfolio .portfolio-grid');
    if (!grid || !produtos.length) return;
    grid.innerHTML = produtos.slice(0, 6).map((p) => `
      <div class="portfolio-item">
        <img src="${esc(img(p.imagem))}" alt="${esc((p.imagem && p.imagem.alt) || p.nome)}" loading="lazy">
        <div class="portfolio-overlay">
          <div class="desc-box">
            <p>${esc(p.categoria_nome || p.resumo || '')}</p>
            <h3>${esc(p.nome).replace(/ &amp; /g, ' <span>&amp;</span> ')}</h3>
          </div>
          <a href="#gallery" class="arrow-btn" aria-label="Ver ${esc(p.nome)}"><i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>`).join('');
  }

  /* ---------- Testemunhos ---------- */
  function testemunhos(lista) {
    const box = document.querySelector('#testimonials .testimonials-carousel');
    if (!box || !lista.length) return;
    const L = lista.slice(0, 8);
    const estrelas = (n) => '<i class="fa-solid fa-star"></i>'.repeat(Math.max(1, Math.min(5, n || 5)));
    // Um novo contentor substitui o antigo, para o carrossel original deixar de o controlar.
    const novo = box.cloneNode(false);
    novo.innerHTML = L.map((t, i) => `
      <div class="testimonial-item${i ? '' : ' active'}">
        <div class="stars">${estrelas(t.classificacao)}</div>
        <h3>" ${esc(t.texto)} "</h3>
        <div class="info"><h6>${esc(t.nome)}${t.subtitulo ? ` <i>|</i> <span>${esc(t.subtitulo)}</span>` : ''}</h6></div>
      </div>`).join('') +
      `<div class="carousel-dots" id="testimonial-dots">${L.map((_, i) => `<span class="dot${i ? '' : ' active'}" data-index="${i}"></span>`).join('')}</div>`;
    box.replaceWith(novo);

    const items = novo.querySelectorAll('.testimonial-item');
    const dots = novo.querySelectorAll('.dot');
    let atual = 0, timer = null;
    const mostrar = (i) => {
      items.forEach((it, k) => { it.classList.toggle('active', k === i); dots[k].classList.toggle('active', k === i); });
      atual = i;
    };
    const iniciar = () => { if (items.length > 1) timer = setInterval(() => mostrar((atual + 1) % items.length), 6000); };
    dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); mostrar(i); iniciar(); }));
    iniciar();
  }

  /* ---------- Blog (notícias) ---------- */
  function noticias(lista) {
    const grid = document.querySelector('#blog .blog-grid');
    if (!grid || !lista.length) return;
    grid.innerHTML = lista.slice(0, 3).map((n) => `
      <div class="blog-card">
        <div class="card-img">
          ${n.capa ? `<img src="${esc(img(n.capa))}" alt="${esc(n.capa.alt || n.titulo)}" loading="lazy">` : ''}
          <div class="card-date">${esc(data(n.publicado_em))}</div>
        </div>
        <div class="card-content">
          <h4><a href="#blog">${esc(n.titulo)}</a></h4>
          <p>${esc(n.resumo || '')}</p>
        </div>
      </div>`).join('');
  }

  /* ---------- Empresa: nome e redes sociais ---------- */
  function empresa(e) {
    if (!e) return;
    const redes = e.redes || {};
    const mapa = { facebook: 'fa-facebook-f', twitter: 'fa-x-twitter', x: 'fa-x-twitter', tiktok: 'fa-tiktok', instagram: 'fa-instagram' };
    document.querySelectorAll('.footer .social-icons a').forEach((a) => {
      const icone = a.querySelector('i');
      const rede = Object.keys(mapa).find((k) => icone && icone.classList.contains(mapa[k]) && redes[k]);
      if (rede) { a.href = redes[rede]; a.target = '_blank'; a.rel = 'noopener'; }
    });
    if (redes.instagram) {
      const b = document.querySelector('.insta-follow-btn');
      if (b) b.href = redes.instagram;
    }
  }

  /* ---------- Formulário (newsletter) → Website → Mensagens no Catalog ---------- */
  function formulario() {
    const f = document.querySelector('.newsletter-form');
    if (!f) return;
    f.removeAttribute('onsubmit');
    f.onsubmit = null;
    const aviso = document.createElement('p');
    aviso.className = 'newsletter-feedback';
    aviso.setAttribute('role', 'status');
    aviso.style.cssText = 'margin:12px 0 0;font-size:15px;min-height:1.2em';
    f.after(aviso);
    f.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const email = (f.querySelector('input[type=email]') || {}).value || '';
      const btn = f.querySelector('button');
      if (btn) btn.disabled = true;
      aviso.textContent = 'A enviar…';
      try {
        await rpc('cat_enviar_contacto', {
          p_slug: CATALOG.slug, p_nome: 'Subscrição da newsletter', p_email: email,
          p_mensagem: 'Pedido de subscrição da newsletter feito no website.', p_telefone: null, p_origem: 'newsletter',
        });
        aviso.textContent = 'Obrigado por subscrever! Entraremos em contacto brevemente.';
        f.reset();
      } catch (e) {
        aviso.textContent = 'Não foi possível enviar agora. Tente de novo dentro de momentos.';
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  async function iniciar() {
    formulario();
    let site;
    try { site = await rpc('cat_site_publico', { p_slug: CATALOG.slug }); } catch (e) { return; }
    if (!site || typeof site !== 'object') return;
    portfolio(site.produtos || []);
    testemunhos(site.testemunhos || []);
    noticias(site.noticias || []);
    empresa(site.empresa);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
