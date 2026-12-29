(() => {
  'use strict';
  const scenes = {
    vocab: {
      label: 'Từ vựng', chip: 'WORD PLAY', hint: 'Từ mới', greeting: 'Say a new word! 🐰',
      questions: [
        { prompt: '“Butterfly” nghĩa là gì?', options: ['Con bướm', 'Con thỏ', 'Con ong'], answer: 0, explain: 'Butterfly là con bướm.' },
        { prompt: 'Chọn từ tiếng Anh của “thư viện”.', options: ['Garden', 'Library', 'School'], answer: 1, explain: 'Library nghĩa là thư viện.' },
        { prompt: 'Which word is a fruit?', options: ['Pencil', 'Apple', 'Chair'], answer: 1, explain: 'Apple là quả táo, một loại trái cây.' }
      ]
    },
    listening: {
      label: 'Nghe', chip: 'LISTEN', hint: 'Nghe và chọn', greeting: 'Listen with me! 🎧',
      questions: [
        { audio: 'The cat is sleeping.', prompt: 'Con vật nào đang ngủ?', options: ['A dog', 'A cat', 'A bird'], answer: 1, explain: 'The cat is sleeping. Con mèo đang ngủ.' },
        { audio: 'I have three pencils.', prompt: 'Bé nghe thấy bao nhiêu bút chì?', options: ['Two', 'Four', 'Three'], answer: 2, explain: 'Three pencils là ba bút chì.' },
        { audio: 'The sky is blue.', prompt: 'Bầu trời có màu gì?', options: ['Blue', 'Pink', 'Green'], answer: 0, explain: 'The sky is blue. Bầu trời màu xanh dương.' }
      ]
    },
    reading: {
      label: 'Đọc', chip: 'STORY TIME', hint: 'Đọc truyện', greeting: 'Read a story! 📖',
      questions: [
        { prompt: 'Bunny has a yellow bag. What colour is the bag?', options: ['Red', 'Yellow', 'Blue'], answer: 1, explain: 'Yellow là màu vàng.' },
        { prompt: 'Mia walks to school with her sister. Who walks with Mia?', options: ['Her sister', 'Her teacher', 'Her friend'], answer: 0, explain: 'With her sister nghĩa là cùng chị hoặc em gái của bạn ấy.' },
        { prompt: 'The shop opens at nine. When does it open?', options: ['At seven', 'At ten', 'At nine'], answer: 2, explain: 'At nine nghĩa là lúc chín giờ.' }
      ]
    },
    writing: {
      label: 'Viết', chip: 'WRITE IT', hint: 'Xếp câu', greeting: 'Build a sentence! ✏️',
      questions: [
        { prompt: 'Xếp câu “Mình thích táo”.', words: ['apples', 'I', 'like'], sentence: 'I like apples', explain: 'Chủ ngữ I đứng trước động từ like.' },
        { prompt: 'Xếp câu “Bunny đang nhảy”.', words: ['jumping', 'Bunny', 'is'], sentence: 'Bunny is jumping', explain: 'Bunny + is + jumping.' },
        { prompt: 'Xếp câu “Đây là cuốn sách của mình”.', words: ['my', 'book', 'is', 'This'], sentence: 'This is my book', explain: 'This is my book là câu giới thiệu cuốn sách của mình.' }
      ]
    },
    game: {
      label: 'Chơi', chip: 'WORD GAME', hint: 'Tìm điểm khác', greeting: 'Let’s play! ⭐',
      questions: [
        { prompt: 'Từ nào khác nhóm?', options: ['Rabbit', 'Tiger', 'Banana'], answer: 2, explain: 'Banana là trái cây. Hai từ còn lại là động vật.' },
        { prompt: 'Chọn từ có cùng nghĩa với “happy”.', options: ['Glad', 'Cold', 'Slow'], answer: 0, explain: 'Glad cũng có nghĩa là vui.' },
        { prompt: 'Từ nào hoàn thành chuỗi? One, two, ...', options: ['Five', 'Three', 'Nine'], answer: 1, explain: 'Three là số ba.' }
      ]
    }
  };
  const byId = (id) => document.getElementById(id);
  const sceneButtons = Array.from(document.querySelectorAll('[data-scene]'));
  const visual = document.querySelector('.hero-visual');
  const content = byId('challenge-content');
  const feedback = byId('challenge-feedback');
  const next = byId('challenge-next');
  const select = byId('challenge-select');
  const storageKey = 'nnakiddy.challenge.completed.v1';
  let badges = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) badges = new Set(saved.filter((id) => Object.hasOwn(scenes, id)));
  } catch (_) { /* Keep badges for this visit. */ }
  let scene = 'vocab';
  let step = 0;
  let score = 0;
  let answered = false;
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const button = (text, className, action) => {
    const el = make('button', className, text);
    el.type = 'button';
    el.addEventListener('click', action);
    return el;
  };
  function updateBadges() {
    byId('challenge-badges').textContent = badges.size + '/5 chặng';
  }
  function stopAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }
  function chooseScene(id) {
    if (!scenes[id]) return;
    stopAudio();
    scene = id;
    step = 0;
    score = 0;
    const data = scenes[id];
    const index = Object.keys(scenes).indexOf(id) + 1;
    visual.dataset.scene = id;
    visual.querySelector('.hero-scene-count').replaceChildren(
      document.createTextNode(String(index).padStart(2, '0') + ' '),
      make('b', '', '/'), document.createTextNode(' 05')
    );
    const chip = visual.querySelector('.chip-words span');
    chip.replaceChildren(document.createTextNode(data.chip), make('small', '', data.hint));
    visual.querySelector('.bubble-text').textContent = data.greeting;
    sceneButtons.forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.scene === id)));
    select.value = id;
    render();
  }
  function finishAnswer(correct, explanation) {
    if (answered) return;
    answered = true;
    if (correct) score++;
    feedback.textContent = (correct ? 'Chính xác! ' : 'Cùng xem lại nhé. ') + explanation;
    feedback.dataset.result = correct ? 'correct' : 'incorrect';
    next.hidden = false;
    next.textContent = step === 2 ? 'Xem kết quả →' : 'Câu tiếp theo →';
  }
  function render() {
    answered = false;
    content.replaceChildren();
    feedback.textContent = '';
    delete feedback.dataset.result;
    next.hidden = true;
    const data = scenes[scene];
    byId('challenge-label').textContent = data.label.toLocaleUpperCase('vi');
    byId('challenge-step').textContent = Math.min(step + 1, 3) + ' / 3';
    Array.from(byId('challenge-meter').children).forEach((dot, i) => {
      dot.classList.toggle('filled', i <= step);
    });
    if (step === 3) {
      badges.add(scene);
      try { localStorage.setItem(storageKey, JSON.stringify(Array.from(badges))); } catch (_) { /* Visit only. */ }
      updateBadges();
      content.append(make('h3', '', 'Bé đã hoàn thành chặng! 🏅'));
      content.append(make('p', 'challenge-prompt', 'Đúng ' + score + '/3 câu. Bunny đã ghi nhận chặng này.'));
      content.append(button('Chơi lại', 'btn btn-secondary', () => chooseScene(scene)));
      const ids = Object.keys(scenes);
      const nextId = ids[(ids.indexOf(scene) + 1) % ids.length];
      content.append(button('Chặng tiếp theo →', 'btn btn-primary challenge-result-next', () => chooseScene(nextId)));
      return;
    }
    const q = data.questions[step];
    content.append(make('h3', 'challenge-prompt', q.prompt));
    if (q.audio) {
      const listen = button('🔊 Nghe câu tiếng Anh', 'challenge-audio', () => {
        if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
          stopAudio();
          const speech = new SpeechSynthesisUtterance(q.audio);
          speech.lang = 'en-US';
          speech.rate = .85;
          speech.onerror = () => { transcript.hidden = false; };
          window.speechSynthesis.speak(speech);
        } else transcript.hidden = false;
      });
      const transcript = make('p', 'challenge-transcript', q.audio);
      transcript.hidden = true;
      const fallback = button('Xem câu tiếng Anh', 'challenge-text-link', () => { transcript.hidden = !transcript.hidden; });
      content.append(listen, fallback, transcript);
    }
    if (q.words) {
      const selected = [];
      const assembled = make('div', 'challenge-assembled', 'Chọn các từ theo thứ tự');
      const bank = make('div', 'challenge-word-bank');
      const check = button('Kiểm tra câu', 'btn btn-primary', () => {
        if (answered) return;
        bank.querySelectorAll('button').forEach((el) => { el.disabled = true; });
        check.disabled = true;
        const correct = selected.join(' ') === q.sentence;
        assembled.textContent = selected.join(' ');
        finishAnswer(correct, q.explain + ' Đáp án · ' + q.sentence);
      });
      check.disabled = true;
      const reset = button('Xếp lại', 'challenge-text-link', () => {
        if (answered) return;
        selected.length = 0;
        bank.querySelectorAll('button').forEach((el) => { el.disabled = false; });
        assembled.textContent = 'Chọn các từ theo thứ tự';
        check.disabled = true;
      });
      q.words.forEach((word) => {
        const wordButton = button(word, 'challenge-word', () => {
          selected.push(word);
          wordButton.disabled = true;
          assembled.textContent = selected.join(' ');
          check.disabled = selected.length !== q.words.length;
        });
        bank.append(wordButton);
      });
      content.append(assembled, bank, check, reset);
    } else {
      const options = make('div', 'challenge-options');
      q.options.forEach((option, i) => {
        const choice = button(option, 'challenge-choice', () => {
          if (answered) return;
          Array.from(options.children).forEach((el, index) => {
            el.disabled = true;
            if (index === q.answer) el.classList.add('correct');
            else if (index === i) el.classList.add('incorrect');
          });
          finishAnswer(i === q.answer, q.explain);
        });
        options.append(choice);
      });
      content.append(options);
    }
  }
  sceneButtons.forEach((el) => el.addEventListener('click', () => chooseScene(el.dataset.scene)));
  select.addEventListener('change', () => chooseScene(select.value));
  next.addEventListener('click', () => {
    if (!answered) return;
    stopAudio();
    step++;
    render();
    const first = content.querySelector('button');
    if (first) first.focus();
  });
  updateBadges();
  chooseScene('vocab');
})();
