(() => {
  'use strict';

  const resources = [
    {
      id: 'fruit-basket', skill: 'vocab', age: '6-8', minutes: 5, icon: '🍎',
      title: 'Fruit Basket', description: 'Thẻ từ về trái cây kèm câu ví dụ.',
      words: [
        ['apple', 'quả táo', 'I have an apple.'],
        ['banana', 'quả chuối', 'The banana is yellow.'],
        ['orange', 'quả cam', 'This orange is sweet.'],
        ['grapes', 'nho', 'I like grapes.'],
        ['mango', 'quả xoài', 'The mango is ripe.']
      ]
    },
    {
      id: 'weather-words', skill: 'vocab', age: '9-12', minutes: 8, icon: '🌦️',
      title: 'Weather Words', description: 'Từ vựng thời tiết để mô tả một ngày.',
      words: [
        ['sunny', 'có nắng', 'It is sunny today.'],
        ['cloudy', 'nhiều mây', 'The sky is cloudy.'],
        ['windy', 'có gió', 'It is windy at the beach.'],
        ['forecast', 'dự báo', 'The forecast says it will rain.'],
        ['temperature', 'nhiệt độ', 'The temperature is rising.']
      ]
    },
    {
      id: 'classroom-listen', skill: 'listening', age: '6-8', minutes: 6, icon: '🎧',
      title: 'In the Classroom', description: 'Nghe câu ngắn và tìm đồ dùng trong lớp.',
      audio: 'This is my classroom. I have a blue pencil and two books. The books are on the desk.',
      questions: [
        ['What colour is the pencil?', 'Blue.'],
        ['How many books are there?', 'Two.'],
        ['Where are the books?', 'On the desk.']
      ]
    },
    {
      id: 'park-listen', skill: 'listening', age: '9-12', minutes: 8, icon: '🌳',
      title: 'A Visit to the Park', description: 'Luyện nghe chi tiết trong một chuyến đi công viên.',
      audio: 'On Saturday, Mia went to the park with her brother. They rode their bikes in the morning. After lunch, they watched ducks near the pond.',
      questions: [
        ['When did Mia go to the park?', 'On Saturday.'],
        ['What did they do in the morning?', 'They rode their bikes.'],
        ['What did they watch after lunch?', 'They watched ducks.']
      ]
    },
    {
      id: 'little-cat', skill: 'reading', age: '6-8', minutes: 6, icon: '🐱',
      title: 'The Little Cat', description: 'Đọc truyện ngắn về chú mèo và trả lời câu hỏi.',
      passage: 'Tom has a little cat. Its name is Coco. Coco sleeps on a chair. Tom gives Coco some food.',
      questions: [
        ['What is the cat’s name?', 'Coco.'],
        ['Where does Coco sleep?', 'On a chair.'],
        ['What does Tom give Coco?', 'Some food.']
      ]
    },
    {
      id: 'school-garden', skill: 'reading', age: '9-12', minutes: 9, icon: '🌱',
      title: 'The School Garden', description: 'Đọc một đoạn về vườn trường và tìm ý chính.',
      passage: 'The students at Green School grow vegetables in a small garden. Every Tuesday, a group waters the plants. They also measure the plants and write their notes in a notebook. The garden helps them learn about nature.',
      questions: [
        ['What do the students grow?', 'Vegetables.'],
        ['When do they water the plants?', 'Every Tuesday.'],
        ['How does the garden help them?', 'It helps them learn about nature.']
      ]
    },
    {
      id: 'my-favourites', skill: 'writing', age: '6-8', minutes: 7, icon: '✏️',
      title: 'My Favourites', description: 'Phiếu viết câu đơn giản về điều bé yêu thích.',
      questions: [
        ['Viết một câu nói bé thích một màu sắc.', 'I like blue.'],
        ['Viết một câu giới thiệu một con vật bé thích.', 'I like cats.'],
        ['Viết một câu nói bé thích một món ăn.', 'I like apples.']
      ]
    },
    {
      id: 'my-weekend', skill: 'writing', age: '9-12', minutes: 10, icon: '📝',
      title: 'My Weekend', description: 'Viết đoạn ngắn về cuối tuần với gợi ý từng câu.',
      questions: [
        ['Giới thiệu nơi bé đã đến cuối tuần trước.', 'I went to the library last weekend.'],
        ['Nói bé đã làm gì ở đó.', 'I read a story with my friend.'],
        ['Mô tả cảm xúc của bé.', 'I felt happy and relaxed.']
      ]
    }
  ];
  const skillInfo = {
    vocab: 'Từ vựng',
    listening: 'Nghe',
    reading: 'Đọc',
    writing: 'Viết'
  };

  const grid = document.getElementById('resource-grid');
  const dialog = document.getElementById('resource-reader');
  if (!grid || !dialog) return;
  const search = document.getElementById('resource-search');
  const age = document.getElementById('resource-age');
  const savedFilter = document.getElementById('saved-filter');
  const count = document.getElementById('resource-count');
  const content = document.getElementById('reader-content');
  const saveReader = document.getElementById('reader-save');
  const practiceLink = document.getElementById('reader-practice');
  const categories = Array.from(document.querySelectorAll('[data-category]'));
  const storageKey = 'nnakiddy.savedResources.v1';
  let saved = new Set();
  let category = 'all';
  let savedOnly = false;
  let current = null;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(stored)) saved = new Set(stored.filter((id) => resources.some((item) => item.id === id)));
  } catch (_) { /* Saved items remain available for this visit. */ }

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
  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function toggleSaved(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try { localStorage.setItem(storageKey, JSON.stringify(Array.from(saved))); } catch (_) { /* Keep the current selection. */ }
    renderGrid();
    updateReaderSave();
  }
  function updateReaderSave() {
    if (!current) return;
    const isSaved = saved.has(current.id);
    saveReader.textContent = isSaved ? '♥ Đã lưu' : '♡ Lưu học liệu';
    saveReader.setAttribute('aria-pressed', String(isSaved));
  }
  function renderGrid() {
    const term = normalize(search.value.trim());
    const filtered = resources.filter((item) => {
      const words = [item.title, item.description, skillInfo[item.skill], ...(item.words || []).flat()].join(' ');
      return (category === 'all' || item.skill === category) &&
        (age.value === 'all' || item.age === age.value) &&
        (!savedOnly || saved.has(item.id)) && (!term || normalize(words).includes(term));
    });
    grid.replaceChildren();
    count.textContent = filtered.length + ' học liệu';
    if (!filtered.length) {
      grid.append(element('p', 'resource-empty', 'Chưa có học liệu phù hợp. Thử đổi từ tìm kiếm hoặc bộ lọc nhé.'));
      return;
    }
    filtered.forEach((item) => {
      const card = element('article', 'resource-card');
      card.dataset.skill = item.skill;
      const art = element('div', 'resource-card-art', item.icon);
      art.setAttribute('aria-hidden', 'true');
      card.append(art);
      card.append(element('p', 'resource-card-meta', skillInfo[item.skill] + ' · ' + item.age + ' tuổi · ' + item.minutes + ' phút'));
      card.append(element('h3', '', item.title));
      card.append(element('p', '', item.description));
      const actions = element('div', 'resource-card-actions');
      actions.append(button('Xem học liệu →', 'btn btn-primary', () => openReader(item)));
      const isSaved = saved.has(item.id);
      const save = button(isSaved ? '♥ Đã lưu' : '♡ Lưu', 'resource-save', () => toggleSaved(item.id));
      save.setAttribute('aria-pressed', String(isSaved));
      save.setAttribute('aria-label', (isSaved ? 'Bỏ lưu ' : 'Lưu ') + item.title);
      actions.append(save);
      card.append(actions);
      grid.append(card);
    });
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
  function openReader(item) {
    current = item;
    content.replaceChildren();
    content.append(element('p', 'reader-meta', skillInfo[item.skill] + ' · ' + item.age + ' tuổi · ' + item.minutes + ' phút'));
    const title = element('h2', '', item.title);
    title.id = 'reader-title';
    content.append(title, element('p', '', item.description));
    if (item.words) {
      content.append(element('h3', '', 'Thẻ từ vựng'));
      const list = element('ul', 'reader-words');
      item.words.forEach(([word, meaning, example]) => {
        const row = element('li');
        row.append(element('strong', '', word), document.createTextNode(' · ' + meaning));
        row.append(element('p', '', example));
        row.append(button('🔊 Nghe', 'practice-text-button reader-inline', () => speak(word + '. ' + example, .85)));
        list.append(row);
      });
      content.append(list);
    }
    if (item.passage) {
      content.append(element('h3', '', 'Đọc cùng Bunny'), element('p', 'reader-passage', item.passage));
    }
    if (item.audio) {
      content.append(element('h3', '', 'Bài nghe'));
      const script = element('p', 'reader-passage reader-audio-script', item.audio);
      script.hidden = true;
      const audioActions = element('div', 'reader-actions reader-inline');
      audioActions.append(button('🔊 Nghe', 'btn btn-secondary', () => {
        if (!speak(item.audio, 1)) script.hidden = false;
      }));
      audioActions.append(button('🐢 Nghe chậm', 'btn btn-secondary', () => {
        if (!speak(item.audio, .7)) script.hidden = false;
      }));
      audioActions.append(button('Hiện lời nghe', 'practice-text-button', () => { script.hidden = !script.hidden; }));
      content.append(audioActions, script);
    }
    if (item.questions) {
      content.append(element('h3', '', item.skill === 'writing' ? 'Phiếu luyện viết' : 'Câu hỏi'));
      const questions = element('ol', 'reader-questions');
      item.questions.forEach(([question]) => {
        const row = element('li', '', question);
        row.append(element('span', 'reader-blank'));
        questions.append(row);
      });
      content.append(questions);
      const answers = element('div', 'reader-answers');
      answers.hidden = true;
      item.questions.forEach(([, answer], index) => answers.append(element('p', '', (index + 1) + '. ' + answer)));
      const reveal = button('Xem đáp án gợi ý', 'practice-text-button reader-inline', () => {
        answers.hidden = !answers.hidden;
        reveal.textContent = answers.hidden ? 'Xem đáp án gợi ý' : 'Ẩn đáp án gợi ý';
      });
      content.append(reveal, answers);
    }
    practiceLink.href = 'index.html?practice=' + item.skill + '#practice';
    updateReaderSave();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    window.history.replaceState(null, '', '#resource-' + item.id);
  }

  categories.forEach((tab) => tab.addEventListener('click', () => {
    category = tab.dataset.category;
    categories.forEach((other) => other.setAttribute('aria-pressed', String(other === tab)));
    renderGrid();
  }));
  search.addEventListener('input', renderGrid);
  age.addEventListener('change', renderGrid);
  savedFilter.addEventListener('click', () => {
    savedOnly = !savedOnly;
    savedFilter.setAttribute('aria-pressed', String(savedOnly));
    renderGrid();
  });
  saveReader.addEventListener('click', () => { if (current) toggleSaved(current.id); });
  document.getElementById('reader-print').addEventListener('click', () => window.print());
  dialog.querySelector('.reader-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    current = null;
    if (window.location.hash.startsWith('#resource-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });
  function openFromHash() {
    const id = window.location.hash.startsWith('#resource-') ? window.location.hash.slice(10) : '';
    const item = resources.find((entry) => entry.id === id);
    if (item && (!current || current.id !== item.id)) openReader(item);
  }
  window.addEventListener('hashchange', openFromHash);
  renderGrid();
  openFromHash();
})();
