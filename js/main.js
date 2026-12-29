/**
 * NnaKiddy - main.js
 * Handles: mobile nav, smooth scroll, island progress, intro video autoplay, nav highlight.
 * Static demo: no backend required.
 */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function openPractice(key) {
    if (key === 'game') {
      window.location.href = 'games.html';
      return;
    }
    const el = $('practice');
    if (!el) return;
    document.dispatchEvent(new CustomEvent('nnakiddy:practice', { detail: key }));
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // -------------------- Mobile nav --------------------
  const menuToggle = $('menu-toggle');
  const mainNav = $('main-nav');
  if (menuToggle && mainNav) menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link', mainNav || document).forEach((a) => {
    a.addEventListener('click', () => {
      if (!mainNav || !menuToggle) return;
      mainNav.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // -------------------- Smooth scroll for data-scroll links --------------------
  $$('.nav-link[data-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = $(link.getAttribute('data-scroll'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('pulse-target');
        setTimeout(() => target.classList.remove('pulse-target'), 900);
      }
    });
  });

  $$('.btn-skill[data-action="open-skill"]').forEach((btn) => {
    btn.addEventListener('click', () => openPractice(btn.dataset.skill));
  });

  // -------------------- Island map + modal --------------------
  const islandInfo = {
    vocab: {
      icon: '📚',
      tag: 'Đảo 1 • Vocabulary',
      title: 'Đảo Từ Vựng',
      msg: 'Bé sắp ôn từ vựng cùng Kiddy Bunny. Bấm "Bắt đầu học" để bắt đầu nhé!'
    },
    listening: {
      icon: '🎧',
      tag: 'Đảo 2 • Listening',
      title: 'Đảo Nghe Hiểu',
      msg: 'Bé sẽ nghe từ và câu tiếng Anh, chọn đáp án rồi xem giải thích. Có thể nghe chậm hoặc hiện lời nghe.'
    },
    reading: {
      icon: '📖',
      tag: 'Đảo 3 • Reading',
      title: 'Đảo Đọc Truyện',
      msg: 'Bé sẽ đọc những đoạn truyện ngắn và tìm thông tin để trả lời 5 câu hỏi.'
    },
    writing: {
      icon: '✏️',
      tag: 'Đảo 4 • Writing',
      title: 'Đảo Chấm Viết',
      msg: 'Bé sẽ ghép các từ thành câu tiếng Anh theo gợi ý và xem giải thích sau mỗi câu.'
    },
    game: {
      icon: '🎮',
      tag: 'Đảo 5 • Mini-Games',
      title: 'Vùng Đất Game',
      msg: 'Bé sẽ chơi lật thẻ, sắp xếp chữ cái và nghe nhanh chọn từ. Bấm "Bắt đầu học" để bắt đầu nhé!'
    }
  };

  const STORE_KEY = 'nnakiddy.currentIsland';
  function loadCurrent() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function saveCurrent(key) {
    try { localStorage.setItem(STORE_KEY, key); } catch (e) { /* demo vẫn chạy khi chặn storage */ }
  }

  function applyIslandState(current) {
    $$('.island-node').forEach((node) => {
      const isCurrent = node.dataset.island === current;
      node.classList.toggle('active', isCurrent);
      node.dataset.status = isCurrent ? 'active' : 'ready';
      const badge = node.querySelector('.island-badge');
      badge.className = 'island-badge ' + (isCurrent ? 'current' : 'ready');
      badge.textContent = isCurrent ? '✦ Đang học' : 'Sẵn sàng';
      node.setAttribute('aria-label', node.dataset.name + (isCurrent ? ' - đang học' : ' - sẵn sàng'));
    });
  }

  function startIsland(key) {
    saveCurrent(key);
    applyIslandState(key);
    closeModal();
    openPractice(key);
  }

  const modal = $('island-modal');
  function openIslandModal(key) {
    const info = islandInfo[key];
    if (!info) return;
    $('modal-icon').textContent = info.icon;
    $('modal-tag').textContent = info.tag;
    $('modal-title').textContent = info.title;
    $('modal-msg').textContent = info.msg;
    $('modal-go').textContent = 'Bắt đầu học';
    $('modal-go').onclick = () => startIsland(key);
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }

  $$('.island-node').forEach((node) => {
    node.addEventListener('click', () => openIslandModal(node.dataset.island));
  });
  if (modal) {
    $('modal-close').addEventListener('click', closeModal);
    $('modal-ok').addEventListener('click', closeModal);
    $('modal-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }
  applyIslandState(loadCurrent());

  // -------------------- Intro video plays when scrolled into view --------------------
  const introVideo = document.querySelector('.community-video');
  const soundPrompt = document.querySelector('.video-audio-prompt');
  if (introVideo && 'IntersectionObserver' in window) {
    let videoInView = false;
    const tryPlayIntro = async () => {
      if (!videoInView || !introVideo.paused) return;
      introVideo.muted = false;
      try {
        await introVideo.play();
        if (!videoInView) introVideo.pause();
        if (soundPrompt) soundPrompt.hidden = introVideo.muted;
      } catch (error) {
        if (!videoInView || !error || error.name !== 'NotAllowedError') return;
        // Try muted playback, then offer a one-tap sound control when the browser blocks audio.
        introVideo.muted = true;
        try {
          await introVideo.play();
          if (soundPrompt) soundPrompt.hidden = false;
        } catch (_) {
          if (soundPrompt) soundPrompt.hidden = true;
        }
      }
    };
    if (soundPrompt) soundPrompt.addEventListener('click', () => {
      introVideo.muted = false;
      introVideo.volume = 1;
      introVideo.play().then(() => { soundPrompt.hidden = true; }).catch(() => {
        introVideo.muted = true;
      });
    });
    introVideo.addEventListener('volumechange', () => {
      if (!introVideo.muted && soundPrompt) soundPrompt.hidden = true;
    });
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        videoInView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        if (videoInView) tryPlayIntro();
        else introVideo.pause();
      });
    }, { threshold: 0.35 });
    watcher.observe(introVideo);
  }

  // -------------------- Mini games --------------------
  const gameModal = $('game-modal');
  const gameContent = $('game-content');
  const gameWords = [
    { word: 'meeting', meaning: 'cuộc họp', emoji: '▤' },
    { word: 'flight', meaning: 'chuyến bay', emoji: '✈' },
    { word: 'invoice', meaning: 'hóa đơn', emoji: '≡' },
    { word: 'hotel', meaning: 'khách sạn', emoji: '⌂' },
    { word: 'report', meaning: 'báo cáo', emoji: '▧' }
  ];

  function makeButton(label, cls, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }
  function sayWord(text) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
    return true;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const games = {
    menu: {
      title: '🎮 Chọn trò chơi',
      render(el) {
        el.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'game-options';
        [['scramble', '🧩 Word Scramble'], ['flashcard', '🃏 Flashcard'], ['listen', '🎧 Nghe chọn từ']].forEach(([key, label]) => {
          grid.appendChild(makeButton(label, 'game-option', () => openGame(key)));
        });
        el.appendChild(grid);
      }
    },
    scramble: {
      title: '🧩 Word Scramble',
      index: 0,
      render(el) {
        const item = gameWords[this.index % gameWords.length];
        const picked = [];
        el.innerHTML = '';
        const prompt = document.createElement('p');
        prompt.className = 'game-prompt';
        prompt.textContent = 'Sắp xếp chữ cái thành từ đúng: ' + item.meaning;
        el.appendChild(prompt);
        const slots = document.createElement('div');
        slots.className = 'game-options';
        el.appendChild(slots);
        const tiles = document.createElement('div');
        tiles.className = 'game-options';
        el.appendChild(tiles);
        const feedback = document.createElement('p');
        feedback.className = 'game-feedback';
        el.appendChild(feedback);

        const drawSlots = () => {
          slots.innerHTML = '';
          for (let i = 0; i < item.word.length; i++) {
            const p = picked[i];
            slots.appendChild(makeButton(p ? p.ch : '', 'game-slot' + (p ? ' filled' : ''), () => {
              if (!picked[i]) return;
              picked[i].btn.disabled = false;
              picked.splice(i, 1);
              drawSlots();
            }));
          }
        };
        shuffle(item.word.split('')).forEach((ch) => {
          const tile = makeButton(ch, 'game-option', () => {
            if (picked.length >= item.word.length || tile.disabled) return;
            picked.push({ ch, btn: tile });
            tile.disabled = true;
            drawSlots();
            feedback.textContent = '';
          });
          tiles.appendChild(tile);
        });
        drawSlots();

        const actions = document.createElement('div');
        actions.className = 'game-actions';
        actions.appendChild(makeButton('Kiểm tra', 'btn btn-primary', () => {
          const attempt = picked.map((p) => p.ch).join('');
          feedback.textContent = attempt === item.word
            ? '🎉 Đúng rồi! "' + item.word + '" = ' + item.meaning
            : 'Chưa đúng, thử sắp xếp lại nhé!';
          if (attempt === item.word) sayWord(item.word);
        }));
        actions.appendChild(makeButton('Từ tiếp →', 'btn btn-secondary', () => {
          this.index++;
          this.render(el);
        }));
        el.appendChild(actions);
      }
    },
    flashcard: {
      title: '🃏 Flashcard',
      index: 0,
      render(el) {
        const item = gameWords[this.index % gameWords.length];
        let flipped = false;
        el.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'game-cards';
        el.appendChild(card);
        const draw = () => {
          card.innerHTML = '';
          const text = document.createElement('span');
          text.className = flipped ? 'flash-meaning' : 'game-word';
          text.textContent = flipped ? item.meaning : item.word;
          card.appendChild(text);
        };
        draw();
        const actions = document.createElement('div');
        actions.className = 'game-actions';
        actions.appendChild(makeButton('🔄 Lật thẻ', 'btn btn-primary', () => { flipped = !flipped; draw(); }));
        actions.appendChild(makeButton('🔊 Nghe', 'btn btn-secondary', () => sayWord(item.word)));
        actions.appendChild(makeButton('Thẻ tiếp →', 'btn btn-ghost', () => { this.index++; this.render(el); }));
        el.appendChild(actions);
      }
    },
    listen: {
      title: '🎧 Nghe chọn từ',
      index: 0,
      render(el) {
        const item = gameWords[this.index % gameWords.length];
        const choices = shuffle(gameWords.filter((w) => w.word !== item.word).slice(0, 2).concat(item));
        el.innerHTML = '';
        const prompt = document.createElement('p');
        prompt.className = 'game-prompt';
        prompt.textContent = 'Bấm nghe rồi chọn đúng từ bé vừa nghe:';
        el.appendChild(prompt);
        const playWrap = document.createElement('div');
        playWrap.className = 'game-actions';
        playWrap.style.marginBottom = '14px';
        playWrap.appendChild(makeButton('🔊 Nghe lại', 'btn btn-primary', () => {
          if (!sayWord(item.word)) feedback.textContent = 'Trình duyệt chưa hỗ trợ đọc âm thanh.';
        }));
        el.appendChild(playWrap);
        const options = document.createElement('div');
        options.className = 'game-options';
        el.appendChild(options);
        const feedback = document.createElement('p');
        feedback.className = 'game-feedback';
        el.appendChild(feedback);
        choices.forEach((c) => {
          const b = makeButton(c.emoji + ' ' + c.word, 'game-option', () => {
            options.querySelectorAll('.game-option').forEach((o) => { o.disabled = true; });
            if (c.word === item.word) {
              b.classList.add('correct');
              feedback.textContent = '🎉 Đúng rồi!';
            } else {
              b.classList.add('wrong');
              feedback.textContent = 'Chưa đúng. Đáp án là "' + item.word + '".';
            }
          });
          options.appendChild(b);
        });
        const actions = document.createElement('div');
        actions.className = 'game-actions';
        actions.appendChild(makeButton('Câu tiếp →', 'btn btn-secondary', () => { this.index++; this.render(el); }));
        el.appendChild(actions);
        sayWord(item.word);
      }
    }
  };

  function openGame(key) {
    const g = games[key];
    if (!g) return;
    $('game-modal-title').textContent = g.title;
    g.render(gameContent);
    gameModal.classList.add('show');
    gameModal.setAttribute('aria-hidden', 'false');
  }
  function closeGame() {
    gameModal.classList.remove('show');
    gameModal.setAttribute('aria-hidden', 'true');
  }
  $$('[data-open-game]').forEach((b) => b.addEventListener('click', () => openGame(b.dataset.openGame)));
  if (gameModal) {
    $('game-close').addEventListener('click', closeGame);
    $('game-backdrop').addEventListener('click', closeGame);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGame(); });
  }

  const registrationForm = $('registration-form');
  // Set this to the deployed Google Apps Script web app URL (see google-apps-script/SETUP.md).
  const sheetsEndpoint = 'https://script.google.com/macros/s/AKfycbynphO8lnxBYdwH8CUf8-rkUUgCztg0gxsiBDkdz049YQx7oduU1tO6PM8s3c9KAnjp/exec';
  if (registrationForm) {
  const registrationFrame = document.createElement('iframe');
  registrationFrame.name = 'registration-sheet-frame';
  registrationFrame.title = 'Kết quả gửi đăng ký';
  registrationFrame.hidden = true;
  document.body.appendChild(registrationFrame);
  registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = $('registration-note');
    if (!sheetsEndpoint) {
      note.className = 'registration-note registration-error';
      note.textContent = 'Form đang chờ kết nối Google Sheet. Vui lòng thử lại sau.';
      return;
    }
    const data = new FormData(registrationForm);
    const postForm = document.createElement('form');
    postForm.method = 'POST';
    postForm.action = sheetsEndpoint;
    postForm.target = registrationFrame.name;
    data.forEach((value, key) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = String(value);
      postForm.appendChild(input);
    });
    document.body.appendChild(postForm);
    postForm.submit();
    postForm.remove();
    registrationForm.reset();
    note.className = 'registration-note registration-success';
    note.textContent = '✅ Đăng ký thành công! NnaKiddy sẽ sớm liên hệ với gia đình.';
  });
  }

  // -------------------- Nav highlight on scroll --------------------
  const sectionIds = ['adventure-map', 'practice', 'skills', 'community', 'leaderboard', 'parents'];
  const navLinks = $$('.nav-link[href^="#"]');
  function onScroll() {
    if (document.body.classList.contains('studio-page')) return;
    let current = '';
    sectionIds.forEach((id) => {
      const el = $(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 160) current = id;
    });
    navLinks.forEach((a) => {
      const match = a.getAttribute('href') === '#' + current;
      a.style.color = match ? 'var(--coral)' : '';
      a.style.background = match ? '#FFF0F3' : '';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Let children tap Kiddy Bunny for a quick greeting animation.
  const mascotTap = document.querySelector('.mascot-tap');
  if (mascotTap) {
    const mascotGreeting = document.querySelector('.mascot-bubble');
    let bounceReset;
    const playBunnyGreeting = () => {
      clearTimeout(bounceReset);
      mascotTap.classList.remove('is-bouncing');
      void mascotTap.offsetWidth;
      mascotTap.classList.add('is-bouncing');
      bounceReset = setTimeout(() => mascotTap.classList.remove('is-bouncing'), 900);
    };
    mascotTap.addEventListener('click', playBunnyGreeting);
    if (mascotGreeting) mascotGreeting.addEventListener('click', playBunnyGreeting);
  }

  // -------------------- Bunny pop on click --------------------
  if (document.body.classList.contains('home-page') && !document.body.classList.contains('studio-page') && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const pop = document.createElement('span');
      pop.className = 'bunny-pop';
      pop.style.left = e.clientX + 'px';
      pop.style.top = e.clientY + 'px';
      pop.addEventListener('animationend', () => pop.remove());
      setTimeout(() => pop.remove(), 800);
      document.body.appendChild(pop);
    });
  }
})();
