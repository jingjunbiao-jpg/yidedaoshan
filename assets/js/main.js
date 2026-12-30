/* ==========================================================================
   宜德道善官网 · 交互脚本
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  const header = $('.site-header');
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('.mobile-menu');
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      document.body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      if (header) header.classList.remove('tone-light');
      setHeaderState();
      const tone = header && header.dataset.tone;
      if (header && tone && window.scrollY <= 24) header.classList.add('tone-' + tone);
    };
    const openMenu = () => {
      document.body.classList.add('menu-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      if (header) {
        header.classList.remove('tone-dark', 'tone-light');
        header.classList.add('tone-light');
      }
    };
    menuToggle.addEventListener('click', () => {
      if (document.body.classList.contains('menu-open')) closeMenu();
      else openMenu();
    });
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && document.body.classList.contains('menu-open')) closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('[data-reveal]');
  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------- Homepage project index preview ---------- */
  const projectRows = $$('.project-row');
  const previews = $$('.preview-img');
  const previewBox = $('.project-preview');
  const pvIndex = $('.pv-index');
  const pvTag = $('.pv-tag');
  const pvEn = $('.pv-en');
  const pvName = $('.pv-name');
  const pvLine = $('.pv-line');
  const pvCount = $('.preview-count');

  if (projectRows.length && previews.length) {
    const activate = (idx) => {
      const row = projectRows[idx];
      if (!row) return;
      projectRows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
      previews.forEach((img, i) => img.classList.toggle('is-active', i === idx));
      if (previewBox) previewBox.style.setProperty('--pv', row.dataset.bg || '#1657e8');
      if (pvIndex) pvIndex.textContent = row.dataset.no || '';
      if (pvTag) pvTag.textContent = row.dataset.tag || '';
      if (pvEn) pvEn.textContent = row.dataset.en || '';
      if (pvName) pvName.textContent = row.dataset.name || '';
      if (pvLine) pvLine.textContent = row.dataset.line || '';
      if (pvCount) pvCount.textContent = (row.dataset.no || '01') + ' / 06';
    };
    projectRows.forEach((row, idx) => {
      row.addEventListener('mouseenter', () => activate(idx));
      row.addEventListener('focus', () => activate(idx));
    });
    activate(0);
  }

  /* ---------- FAQ: keep one open ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', '图片预览');
  lightbox.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="关闭预览">×</button>' +
    '<div class="lightbox-inner"><img class="lightbox-img" alt=""><p class="lightbox-cap"></p></div>';
  document.body.appendChild(lightbox);
  const lbImg = $('.lightbox-img', lightbox);
  const lbCap = $('.lightbox-cap', lightbox);
  const lbClose = $('.lightbox-close', lightbox);
  let lastFocus = null;

  const openLightbox = (src, alt, caption) => {
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lbCap.textContent = caption || alt || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lbImg.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  $$('[data-lightbox]').forEach((item) => {
    const open = () => {
      const img = $('img', item);
      if (!img) return;
      const cap = item.dataset.caption || (img.closest('figure') && img.closest('figure').querySelector('.fig-cap')?.textContent.trim()) || img.alt;
      openLightbox(item.dataset.full || img.currentSrc || img.src, img.alt, cap);
    };
    item.addEventListener('click', open);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    if (!item.hasAttribute('tabindex') && item.tagName !== 'BUTTON') {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
    }
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  /* ---------- Contact: brief builder ---------- */
  const builder = $('[data-builder]');
  if (builder) {
    const textEl = $('#needText');
    const nameEl = $('#needName');
    const contactEl = $('#needContact');
    const resultBox = $('#briefResult');
    const resultText = $('#briefText');
    const buildBtn = $('#buildBrief');
    const copyBtn = $('#copyBrief');
    const SELECTED = 'is-selected';

    const chips = $$('.chip', builder);

    // preselect project from ?project=andun
    const params = new URLSearchParams(window.location.search);
    const pre = (params.get('project') || '').toLowerCase().trim();
    const map = {
      andun: '安顿',
      yuexiaoling: '跃小灵',
      yxl: '跃小灵',
      heaters: '移动热能',
      dongre: '移动热能',
      tenmiles: '十英里',
      ten: '十英里',
      markool: '漫酷未来',
      zizai: '自在招聘',
    };
    if (pre && map[pre]) {
      chips.forEach((chip) => {
        if (chip.dataset.project === map[pre]) {
          $$('.chip[data-project]', builder).forEach((c) => c.classList.remove(SELECTED));
          chip.classList.add(SELECTED);
        }
      });
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.project !== undefined) {
          $$('.chip[data-project]', builder).forEach((c) => {
            if (c !== chip) c.classList.remove(SELECTED);
          });
          const was = chip.classList.contains(SELECTED);
          chip.classList.toggle(SELECTED, !was);
        } else {
          $$('.chip[data-direction]', builder).forEach((c) => c.classList.remove(SELECTED));
          chip.classList.add(SELECTED);
        }
        resultBox.classList.remove('is-visible');
      });
    });

    const buildBrief = () => {
      const text = (textEl.value || '').trim();
      if (!text) {
        textEl.classList.add('field-error');
        textEl.focus();
        setTimeout(() => textEl.classList.remove('field-error'), 1600);
        return;
      }
      const direction = $('.chip[data-direction].is-selected', builder);
      const project = $('.chip[data-project].is-selected', builder);
      const name = (nameEl.value || '').trim();
      const contact = (contactEl.value || '').trim();
      const lines = [
        '【宜德道善 · 合作需求】',
        '合作方向：' + (direction ? direction.dataset.direction : '项目合作'),
        '关注项目：' + (project ? project.dataset.project : '暂不确定，期待推荐'),
        '',
        '具体需求：',
        text,
        '',
        '称呼：' + (name || '（未填写）'),
        '联系方式：' + (contact || '（未填写）'),
      ];
      resultText.textContent = lines.join('\n');
      resultBox.classList.add('is-visible');
      resultBox.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
    };

    buildBtn.addEventListener('click', buildBrief);

    copyBtn.addEventListener('click', async () => {
      const txt = resultText.textContent;
      let ok = false;
      try {
        await navigator.clipboard.writeText(txt);
        ok = true;
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          ok = document.execCommand('copy');
        } catch (e) {
          ok = false;
        }
        document.body.removeChild(ta);
      }
      const raw = copyBtn.dataset.label || copyBtn.textContent;
      copyBtn.dataset.label = raw;
      copyBtn.textContent = ok ? '已复制 ✓' : '请长按选择复制';
      setTimeout(() => {
        copyBtn.textContent = raw;
      }, 2200);
    });
  }
})();
