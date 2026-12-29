(() => {
  'use strict';

  const panel = document.getElementById('practice-panel');
  if (!panel) return;

  const lessons = window.studioPracticeLessons || {
    vocab: {
      title: 'Từ vựng',
      icon: '📚',
      description: 'Chọn nghĩa đúng của các từ tiếng Anh quen thuộc.',
      questions: [
        { prompt: '“Apple” có nghĩa là gì?', options: ['Quả táo', 'Quả chuối', 'Quả cam'], answer: 'Quả táo', explanation: 'Apple là quả táo. An apple nghĩa là một quả táo.' },
        { prompt: 'Từ nào có nghĩa là “thư viện”?', options: ['Kitchen', 'Library', 'Garden'], answer: 'Library', explanation: 'A library là một thư viện, nơi có nhiều sách.' },
        { prompt: '“Bicycle” có nghĩa là gì?', options: ['Xe đạp', 'Xe buýt', 'Máy bay'], answer: 'Xe đạp', explanation: 'Bicycle là xe đạp. Bike cũng thường được dùng với nghĩa này.' },
        { prompt: 'Từ nào có nghĩa là “vui vẻ”?', options: ['Happy', 'Tired', 'Small'], answer: 'Happy', explanation: 'Happy diễn tả cảm giác vui vẻ.' },
        { prompt: '“Morning” chỉ thời gian nào?', options: ['Buổi tối', 'Buổi sáng', 'Buổi trưa'], answer: 'Buổi sáng', explanation: 'Morning là buổi sáng, như trong “Good morning”.' }
      ]
    },
    listening: {
      title: 'Nghe',
      icon: '🎧',
      description: 'Bấm nghe phát âm, sau đó chọn từ bé nghe được.',
      questions: [
        { audio: 'pencil', prompt: 'Bé nghe được từ nào?', options: ['Pencil', 'Paper', 'Table'], answer: 'Pencil', explanation: 'Pencil nghĩa là bút chì.' },
        { audio: 'The bird is in the tree.', prompt: 'Con chim đang ở đâu?', options: ['In the tree', 'Under the chair', 'On the table'], answer: 'In the tree', explanation: '“In the tree” nghĩa là ở trên cây.' },
        { audio: 'green', prompt: 'Bé nghe được màu nào?', options: ['Blue', 'Green', 'Red'], answer: 'Green', explanation: 'Green là màu xanh lá cây.' },
        { audio: 'I have two books.', prompt: 'Bạn ấy có bao nhiêu quyển sách?', options: ['One', 'Two', 'Three'], answer: 'Two', explanation: 'Two là số hai. “I have two books” nghĩa là tôi có hai quyển sách.' },
        { audio: 'Wednesday', prompt: 'Bé nghe được ngày nào?', options: ['Monday', 'Friday', 'Wednesday'], answer: 'Wednesday', explanation: 'Wednesday là thứ Tư.' }
      ]
    },
    reading: {
      title: 'Đọc',
      icon: '📖',
      description: 'Đọc câu chuyện ngắn rồi tìm thông tin trong bài.',
      questions: [
        { passage: 'Ben has a little dog. Its name is Max.', prompt: 'Chú chó tên gì?', options: ['Ben', 'Max', 'Tom'], answer: 'Max', explanation: 'Câu “Its name is Max” cho biết chú chó tên Max.' },
        { passage: 'Lily goes to school by bus every morning.', prompt: 'Lily đến trường bằng phương tiện nào?', options: ['By bus', 'By bike', 'On foot'], answer: 'By bus', explanation: '“By bus” nghĩa là bằng xe buýt.' },
        { passage: 'There are three apples on the table.', prompt: 'Có bao nhiêu quả táo?', options: ['Two', 'Three', 'Four'], answer: 'Three', explanation: 'Three nghĩa là ba.' },
        { passage: 'It is raining today, so Sam takes his umbrella.', prompt: 'Vì sao Sam mang ô?', options: ['It is sunny', 'It is raining', 'It is cold'], answer: 'It is raining', explanation: '“It is raining” nghĩa là trời đang mưa.' },
        { passage: 'Mia likes drawing. On Sunday, she draws a yellow flower.', prompt: 'Mia vẽ gì vào Chủ nhật?', options: ['A yellow flower', 'A blue bird', 'A red bus'], answer: 'A yellow flower', explanation: '“A yellow flower” là một bông hoa màu vàng.' }
      ]
    },
    writing: {
      title: 'Viết',
      icon: '✏️',
      description: 'Ghép các từ thành câu tiếng Anh hoàn chỉnh.',
      questions: [
        { hint: 'Tôi thích sách.', words: ['I', 'like', 'books.'], explanation: 'Chủ ngữ I đứng trước động từ like.' },
        { hint: 'Đây là một chú mèo.', words: ['This', 'is', 'a', 'cat.'], explanation: '“This is a…” dùng để giới thiệu một người hoặc một vật.' },
        { hint: 'Chim ở trên cây.', words: ['The', 'bird', 'is', 'in', 'the', 'tree.'], explanation: '“In the tree” cho biết vị trí của con chim.' },
        { hint: 'Cô ấy có hai quả táo.', words: ['She', 'has', 'two', 'apples.'], explanation: 'Với she, dùng has. Sau two, danh từ apples ở dạng số nhiều.' },
        { hint: 'Chúng tôi đi học mỗi ngày.', words: ['We', 'go', 'to', 'school', 'every', 'day.'], explanation: '“Go to school” nghĩa là đi học, “every day” nghĩa là mỗi ngày.' }
      ]
    }
  };

  const keys = Object.keys(lessons);
  const bank = {};
  keys.forEach((key) => lessons[key].questions.forEach((question, index) => {
    question.id = (window.studioPracticeLessons ? 'studio-' : '') + key + '-' + index;
    question.skill = key;
    bank[question.id] = question;
  }));
  const storageKey = window.studioPracticeLessons ? 'nnakiddy.practice.studio.v1' : 'nnakiddy.practice.v1';
  const emptyState = () => ({ completed: {}, days: {}, missed: [] });
  let state = emptyState();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved.completed === 'object' && saved.completed &&
        typeof saved.days === 'object' && saved.days && Array.isArray(saved.missed)) {
      state = saved;
      state.missed = state.missed.filter((id) => bank[id]);
    }
  } catch (_) { /* Keep the session usable if storage is unavailable. */ }

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) { /* Session remains available. */ }
  }
  function dateKey(date = new Date()) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }
  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(label, className, action) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  function focusHeading(heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    heading.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  }
  function updateStats() {
    const days = Object.keys(state.days).filter((day) => state.days[day] && Object.keys(state.days[day]).length);
    const stars = days.reduce((sum, day) => sum + Object.values(state.days[day]).reduce((n, score) => n + (Number(score) || 0), 0), 0);
    const cursor = new Date();
    if (!days.includes(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (days.includes(dateKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    document.getElementById('practice-stars').textContent = String(stars);
    document.getElementById('practice-completed').textContent = keys.filter((key) => Object.prototype.hasOwnProperty.call(state.completed, key)).length + '/4';
    document.getElementById('practice-streak').textContent = String(streak);
    keys.forEach((key) => {
      const stars = document.querySelector('.island-node[data-island="' + key + '"] .island-stars');
      if (!stars) return;
      const score = Number(state.completed[key]) || 0;
      const count = score === 5 ? 3 : score >= 3 ? 2 : score > 0 ? 1 : 0;
      stars.textContent = '★'.repeat(count) + '☆'.repeat(3 - count);
      stars.setAttribute('aria-label', count + ' sao');
    });
    const history = document.getElementById('practice-week-list');
    if (history) {
      history.replaceChildren();
      const day = new Date();
      for (let i = 0; i < 7; i++) {
        const scores = state.days[dateKey(day)];
        if (scores) {
          const total = Object.values(scores).reduce((sum, value) => sum + (Number(value) || 0), 0);
          const row = element('li', 'leader-item');
          row.append(element('span', 'rank', String(i + 1)));
          row.append(element('span', 'leader-av', '📅'));
          row.append(element('span', 'leader-name', i === 0 ? 'Hôm nay' : dateKey(day).split('-').reverse().join('/')));
          row.append(element('span', 'leader-stars', '⭐ ' + total));
          history.append(row);
        }
        day.setDate(day.getDate() - 1);
      }
      if (!history.children.length) history.append(element('li', 'practice-muted', 'Chưa có bài hoàn thành trong 7 ngày qua.'));
    }
  }
  function dailyQuestions() {
    const today = new Date();
    const offset = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
    const candidates = state.missed.map((id) => bank[id]).filter(Boolean);
    for (let i = 0; i < 5; i++) {
      const key = keys[i % keys.length];
      const questions = lessons[key].questions;
      candidates.push(questions[(offset + i) % questions.length]);
    }
    return candidates.filter((q, i, all) => all.findIndex((other) => other.id === q.id) === i).slice(0, 5);
  }
  function speak(text, rate) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return false;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
    return true;
  }
  function stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  let selected = 'review';
  let session = null;
  const tabs = Array.from(document.querySelectorAll('[data-practice]'));
  function setTab(key) {
    selected = key;
    tabs.forEach((tab) => {
      const active = tab.dataset.practice === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
  }
  function renderIntro(key) {
    stopSpeech();
    session = null;
    setTab(key);
    const lesson = key === 'review'
      ? { title: 'Ôn hôm nay', icon: '🌟', description: 'Ôn những câu còn khó và khám phá thêm câu hỏi từ các kỹ năng.' }
      : lessons[key];
    panel.replaceChildren();
    const intro = element('div', 'practice-intro');
    intro.append(element('span', 'practice-intro-icon', lesson.icon));
    intro.append(element('h3', '', lesson.title));
    intro.append(element('p', '', lesson.description));
    const best = key !== 'review' && Object.prototype.hasOwnProperty.call(state.completed, key);
    if (best) intro.append(element('p', 'practice-muted', 'Kết quả tốt nhất đã được lưu trên thiết bị này.'));
    intro.append(button('Bắt đầu 5 câu →', 'btn btn-primary practice-primary', () => start(key)));
    panel.append(intro);
  }
  function start(key) {
    stopSpeech();
    const questions = key === 'review' ? dailyQuestions() : shuffle(lessons[key].questions);
    session = { key, questions, index: 0, correct: 0, answered: false };
    renderQuestion();
  }
  function renderQuestion() {
    if (!session) return;
    stopSpeech();
    session.answered = false;
    const q = session.questions[session.index];
    panel.replaceChildren();
    const progress = element('div', 'practice-progress');
    progress.append(element('span', '', 'Câu ' + (session.index + 1) + ' / ' + session.questions.length));
    const track = element('div', 'practice-track');
    const bar = element('div', 'practice-bar');
    bar.style.width = ((session.index + 1) / session.questions.length * 100) + '%';
    track.append(bar);
    progress.append(track);
    panel.append(progress, element('p', 'practice-label', lessons[q.skill].title));
    if (q.passage) panel.append(element('p', 'practice-passage', q.passage));
    const heading = element('h3', 'practice-question', q.hint || q.prompt);
    panel.append(heading);

    const feedback = element('div', 'practice-feedback');
    feedback.setAttribute('aria-live', 'polite');
    const controls = element('div', 'practice-controls');
    let chosen = null;
    let selectedWords = [];
    let tiles = [];
    let choiceButtons = [];
    const check = button('Kiểm tra', 'btn btn-primary practice-primary', () => {
      if (!session || session.answered) return;
      const answer = q.words ? selectedWords.map((i) => tiles[i]).join(' ') : chosen;
      if (!answer) return;
      const expected = q.words ? q.words.join(' ') : q.answer;
      const correct = answer === expected;
      session.answered = true;
      if (correct) session.correct++;
      state.missed = state.missed.filter((id) => id !== q.id);
      if (!correct) state.missed.push(q.id);
      save();
      choiceButtons.forEach((b) => { b.disabled = true; });
      check.disabled = true;
      feedback.className = 'practice-feedback ' + (correct ? 'is-correct' : 'is-retry');
      feedback.replaceChildren(element('strong', '', correct ? 'Chính xác! ⭐' : 'Mình cùng xem lại nhé.'));
      if (!correct) feedback.append(element('p', '', 'Đáp án: ' + expected));
      feedback.append(element('p', '', q.explanation));
      const next = button(session.index + 1 === session.questions.length ? 'Xem kết quả →' : 'Câu tiếp →', 'btn btn-primary practice-primary', () => {
        session.index++;
        if (session.index >= session.questions.length) finish();
        else renderQuestion();
      });
      controls.replaceChildren(next);
      next.focus({ preventScroll: true });
    });
    check.disabled = true;
    if (q.audio) {
      const audio = element('div', 'practice-audio');
      const speed = element('select', 'practice-speed');
      speed.setAttribute('aria-label', 'Tốc độ nghe');
      [['1', 'Bình thường'], ['0.7', 'Nghe chậm']].forEach(([value, label]) => {
        const option = element('option', '', label);
        option.value = value;
        speed.append(option);
      });
      const transcript = element('p', 'practice-transcript', q.audio);
      transcript.hidden = true;
      audio.append(button('🔊 Nghe', 'btn btn-secondary', () => {
        if (!speak(q.audio, Number(speed.value))) transcript.hidden = false;
      }), speed, button('Hiện lời nghe', 'practice-text-button', () => { transcript.hidden = false; }));
      panel.append(audio, transcript);
    }
    if (q.words) {
      const chosenArea = element('div', 'practice-word-answer');
      const tileArea = element('div', 'practice-choices');
      tiles = shuffle(q.words);
      const drawWords = () => {
        chosenArea.replaceChildren();
        tileArea.replaceChildren();
        if (!selectedWords.length) chosenArea.append(element('span', 'practice-muted', 'Chạm các từ bên dưới để ghép câu.'));
        selectedWords.forEach((tileIndex, position) => {
          chosenArea.append(button(tiles[tileIndex] + ' ×', 'practice-tile', () => {
            if (session.answered) return;
            selectedWords.splice(position, 1);
            drawWords();
          }));
        });
        tiles.forEach((word, index) => {
          const tile = button(word, 'practice-tile', () => {
            selectedWords.push(index);
            drawWords();
          });
          tile.disabled = selectedWords.includes(index);
          tileArea.append(tile);
        });
        check.disabled = selectedWords.length !== tiles.length;
        choiceButtons = Array.from(panel.querySelectorAll('.practice-tile'));
      };
      panel.append(chosenArea, tileArea);
      drawWords();
    } else {
      const choices = element('div', 'practice-choices');
      shuffle(q.options).forEach((option) => {
        const choice = button(option, 'practice-choice', () => {
          chosen = option;
          choiceButtons.forEach((b) => {
            b.classList.toggle('selected', b === choice);
            b.setAttribute('aria-pressed', String(b === choice));
          });
          check.disabled = false;
        });
        choice.setAttribute('aria-pressed', 'false');
        choiceButtons.push(choice);
        choices.append(choice);
      });
      panel.append(choices);
    }
    controls.append(check);
    panel.append(feedback, controls);
    focusHeading(heading);
  }
  function finish() {
    stopSpeech();
    const today = dateKey();
    const score = session.correct * 10;
    if (!state.days[today]) state.days[today] = {};
    state.days[today][session.key] = Math.max(Number(state.days[today][session.key]) || 0, score);
    if (session.key !== 'review') {
      state.completed[session.key] = Math.max(Number(state.completed[session.key]) || 0, session.correct);
    }
    save();
    updateStats();
    panel.replaceChildren();
    const result = element('div', 'practice-intro');
    result.append(element('span', 'practice-intro-icon', '🏅'));
    const heading = element('h3', '', 'Hoàn thành rồi!');
    result.append(heading);
    result.append(element('p', '', 'Bé trả lời đúng ' + session.correct + '/' + session.questions.length + ' câu.'));
    result.append(element('p', 'practice-muted', 'Sao được tính theo kết quả tốt nhất của mỗi bài trong ngày.'));
    const actions = element('div', 'practice-controls');
    actions.append(button('Luyện lại', 'btn btn-primary practice-primary', () => start(selected)));
    actions.append(button('Ôn hôm nay', 'btn btn-secondary', () => renderIntro('review')));
    result.append(actions);
    panel.append(result);
    focusHeading(heading);
  }
  tabs.forEach((tab) => tab.addEventListener('click', () => renderIntro(tab.dataset.practice)));
  document.addEventListener('nnakiddy:practice', (event) => {
    if (lessons[event.detail]) renderIntro(event.detail);
  });
  updateStats();
  const requestedPractice = new URLSearchParams(window.location.search).get('practice');
  renderIntro(keys.includes(requestedPractice) ? requestedPractice : 'review');
})();
