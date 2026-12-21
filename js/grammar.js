(() => {
  'use strict';

  const lessons = [
    {
      id: 'present-simple', name: 'Hiện tại đơn', english: 'Present Simple',
      intro: 'Nói về thói quen và những điều thường đúng.',
      use: 'Dùng để kể việc em làm thường xuyên hoặc nói một sự thật, chẳng hạn mặt trời mọc ở phía đông.',
      cues: 'Hay gặp · every day, usually, often, always',
      formulas: [['Khẳng định', 'S + V(s/es)'], ['Phủ định', 'S + do/does not + V'], ['Câu hỏi', 'Do/Does + S + V?']],
      note: 'Với he, she, it, động từ thường thêm -s/-es trong câu khẳng định. Với động từ be, dùng am/is/are và không dùng do/does.',
      examples: [['She reads a book every day.', 'Bạn ấy đọc sách mỗi ngày.'], ['Do you like apples?', 'Em có thích táo không?']],
      quiz: [
        ['He ___ to school every day.', ['walk', 'walks', 'walking'], 1, 'He đi với walks trong câu khẳng định.'],
        ['___ you like cats?', ['Do', 'Does', 'Are'], 0, 'Dùng Do với you.'],
        ['They ___ not play tennis on Mondays.', ['does', 'is', 'do'], 2, 'They đi với do not.']
      ]
    },
    {
      id: 'present-continuous', name: 'Hiện tại tiếp diễn', english: 'Present Continuous',
      intro: 'Nói về việc đang diễn ra lúc này.',
      use: 'Dùng khi một hành động đang xảy ra ngay lúc nói hoặc trong khoảng thời gian hiện tại.',
      cues: 'Hay gặp · now, right now, at the moment',
      formulas: [['Khẳng định', 'S + am/is/are + V-ing'], ['Phủ định', 'S + am/is/are not + V-ing'], ['Câu hỏi', 'Am/Is/Are + S + V-ing?']],
      note: 'I đi với am, he/she/it đi với is, you/we/they đi với are. Một số động từ thay đổi cách viết khi thêm -ing, như make → making.',
      examples: [['The bunny is waving now.', 'Chú thỏ đang vẫy tay.'], ['Are they playing outside?', 'Các bạn ấy đang chơi bên ngoài phải không?']],
      quiz: [
        ['I ___ reading now.', ['am', 'is', 'are'], 0, 'I đi với am.'],
        ['She is ___ a picture.', ['draw', 'drawing', 'draws'], 1, 'Sau is dùng động từ thêm -ing.'],
        ['___ they dancing?', ['Does', 'Is', 'Are'], 2, 'They đi với are.']
      ]
    },
    {
      id: 'past-simple', name: 'Quá khứ đơn', english: 'Past Simple',
      intro: 'Kể lại những việc đã xảy ra và kết thúc trong quá khứ.',
      use: 'Dùng khi kể một sự việc đã xảy ra, ví dụ chuyến đi chơi hôm qua.',
      cues: 'Hay gặp · yesterday, last week, two days ago',
      formulas: [['Khẳng định', 'S + V-ed / V2'], ['Phủ định', 'S + did not + V'], ['Câu hỏi', 'Did + S + V?']],
      note: 'Động từ bất quy tắc có dạng riêng, như go → went. Với be, dùng was/were và không dùng did.',
      examples: [['We visited the zoo yesterday.', 'Hôm qua chúng mình đã đi sở thú.'], ['Did you see the tiger?', 'Em đã thấy con hổ chưa?']],
      quiz: [
        ['We ___ a film last night.', ['watch', 'watched', 'watching'], 1, 'Watch là động từ có quy tắc, thêm -ed.'],
        ['She ___ to the park yesterday.', ['went', 'go', 'goes'], 0, 'Dạng quá khứ của go là went.'],
        ['Did he ___ his friend?', ['saw', 'sees', 'see'], 2, 'Sau did dùng động từ nguyên mẫu.']
      ]
    },
    {
      id: 'future-simple', name: 'Tương lai đơn', english: 'Future Simple',
      intro: 'Nói về dự đoán, lời hứa hoặc quyết định cho tương lai.',
      use: 'Dùng will để đưa ra dự đoán, lời hứa hoặc quyết định ngay lúc nói.',
      cues: 'Hay gặp · tomorrow, next week, I think',
      formulas: [['Khẳng định', 'S + will + V'], ['Phủ định', 'S + will not + V'], ['Câu hỏi', 'Will + S + V?']],
      note: 'Will dùng cho mọi chủ ngữ. Will not có thể viết ngắn là won’t.',
      examples: [['I will help you.', 'Mình sẽ giúp bạn.'], ['Will you come tomorrow?', 'Ngày mai em sẽ đến chứ?']],
      quiz: [
        ['I will ___ you tomorrow.', ['call', 'called', 'calling'], 0, 'Sau will dùng động từ nguyên mẫu.'],
        ['He ___ be late, I think.', ['is', 'will', 'does'], 1, 'Will dùng để đưa ra dự đoán.'],
        ['___ she join us?', ['Does', 'Is', 'Will'], 2, 'Đưa will lên trước chủ ngữ để hỏi.']
      ]
    },
    {
      id: 'past-continuous', name: 'Quá khứ tiếp diễn', english: 'Past Continuous',
      intro: 'Bài mở rộng · Nói về việc đang diễn ra tại một thời điểm trong quá khứ.',
      use: 'Dùng để mô tả một hành động đang diễn ra trong quá khứ, đôi khi khi một việc khác xảy ra.',
      cues: 'Hay gặp · at 8 yesterday, while, when',
      formulas: [['Khẳng định', 'S + was/were + V-ing'], ['Phủ định', 'S + was/were not + V-ing'], ['Câu hỏi', 'Was/Were + S + V-ing?']],
      note: 'I/he/she/it đi với was. You/we/they đi với were.',
      examples: [['I was reading at 8 yesterday.', 'Lúc 8 giờ hôm qua, mình đang đọc sách.'], ['They were playing when it rained.', 'Các bạn đang chơi thì trời mưa.']],
      quiz: [
        ['She ___ sleeping at 9 last night.', ['was', 'were', 'is'], 0, 'She đi với was.'],
        ['They were ___ football.', ['play', 'played', 'playing'], 2, 'Sau were dùng V-ing.'],
        ['___ you studying at 7?', ['Was', 'Were', 'Did'], 1, 'You đi với were.']
      ]
    },
    {
      id: 'present-perfect', name: 'Hiện tại hoàn thành', english: 'Present Perfect',
      intro: 'Bài mở rộng · Nói về trải nghiệm hoặc việc có liên hệ với hiện tại.',
      use: 'Dùng để kể trải nghiệm chưa nói thời điểm cụ thể hoặc việc bắt đầu trong quá khứ và còn tiếp tục đến nay.',
      cues: 'Hay gặp · ever, never, just, since, for',
      formulas: [['Khẳng định', 'S + have/has + V3'], ['Phủ định', 'S + have/has not + V3'], ['Câu hỏi', 'Have/Has + S + V3?']],
      note: 'He/she/it đi với has, các chủ ngữ còn lại đi với have. V3 là phân từ quá khứ, như eaten. Dùng quá khứ đơn với thời điểm đã kết thúc như yesterday.',
      examples: [['Have you ever seen a dolphin?', 'Em đã từng thấy cá heo chưa?'], ['She has lived here for two years.', 'Bạn ấy đã sống ở đây được hai năm và vẫn đang sống ở đây.']],
      quiz: [
        ['She ___ finished her homework.', ['have', 'has', 'is'], 1, 'She đi với has.'],
        ['Have you ever ___ a rainbow?', ['seen', 'saw', 'see'], 0, 'V3 của see là seen.'],
        ['I have lived here ___ three years.', ['since', 'ago', 'for'], 2, 'For đi với một khoảng thời gian.']
      ]
    },
    {
      id: 'present-perfect-continuous', name: 'Hiện tại hoàn thành tiếp diễn', english: 'Present Perfect Continuous',
      intro: 'Nói về việc bắt đầu trong quá khứ và kéo dài đến hiện tại hoặc vừa mới dừng.',
      use: 'Nhấn mạnh quá trình hoặc thời gian một việc đã diễn ra, ví dụ bé đã luyện đọc được một giờ.',
      cues: 'Hay gặp · for, since, all morning, lately',
      formulas: [['Khẳng định', 'S + have/has been + V-ing'], ['Phủ định', 'S + have/has not been + V-ing'], ['Câu hỏi', 'Have/Has + S + been + V-ing?']],
      note: 'He/she/it đi với has been, các chủ ngữ khác đi với have been. Since chỉ mốc bắt đầu, for chỉ khoảng thời gian.',
      examples: [['I have been reading for an hour.', 'Mình đã đọc sách được một giờ rồi.'], ['Has she been practicing?', 'Bạn ấy có đang luyện tập từ nãy đến giờ không?']],
      quiz: [
        ['She has been ___ a story.', ['read', 'reading', 'reads'], 1, 'Sau has been dùng V-ing.'],
        ['They ___ been playing since noon.', ['have', 'has', 'are'], 0, 'They đi với have been.'],
        ['He has been drawing ___ two hours.', ['since', 'for', 'ago'], 1, 'For đi với một khoảng thời gian.']
      ]
    },
    {
      id: 'past-perfect', name: 'Quá khứ hoàn thành', english: 'Past Perfect',
      intro: 'Nói về một việc đã xảy ra trước một việc khác trong quá khứ.',
      use: 'Dùng để làm rõ việc nào đã xảy ra trước khi kể hai sự việc trong quá khứ.',
      cues: 'Hay gặp · before, after, by the time',
      formulas: [['Khẳng định', 'S + had + V3'], ['Phủ định', 'S + had not + V3'], ['Câu hỏi', 'Had + S + V3?']],
      note: 'Had dùng cho mọi chủ ngữ. V3 là phân từ quá khứ, như go → gone hoặc finish → finished.',
      examples: [['We had eaten before the lesson started.', 'Chúng mình đã ăn trước khi buổi học bắt đầu.'], ['Had he left before you arrived?', 'Bạn ấy đã rời đi trước khi em đến phải không?']],
      quiz: [
        ['She had ___ her homework before dinner.', ['finish', 'finished', 'finishing'], 1, 'Sau had dùng V3, ở đây là finished.'],
        ['They ___ gone home before it rained.', ['have', 'has', 'had'], 2, 'Had đi với mọi chủ ngữ trong thì này.'],
        ['Had he ___ the book before class?', ['read', 'reads', 'reading'], 0, 'V3 của read có cùng cách viết là read.']
      ]
    },
    {
      id: 'past-perfect-continuous', name: 'Quá khứ hoàn thành tiếp diễn', english: 'Past Perfect Continuous',
      intro: 'Nhấn mạnh một việc đã diễn ra liên tục trước một mốc trong quá khứ.',
      use: 'Dùng khi muốn nói một hành động đã kéo dài bao lâu trước khi một việc khác xảy ra.',
      cues: 'Hay gặp · for, since, before, when',
      formulas: [['Khẳng định', 'S + had been + V-ing'], ['Phủ định', 'S + had not been + V-ing'], ['Câu hỏi', 'Had + S + been + V-ing?']],
      note: 'Had been dùng cho mọi chủ ngữ. Thì này nhấn mạnh quá trình trước một mốc quá khứ.',
      examples: [['I had been studying for an hour when Mum called.', 'Mình đã học được một giờ thì mẹ gọi.'], ['Had they been waiting long?', 'Các bạn ấy đã đợi lâu chưa?']],
      quiz: [
        ['He had been ___ before the race.', ['run', 'running', 'runs'], 1, 'Sau had been dùng V-ing.'],
        ['We ___ been waiting for ten minutes when the bus came.', ['had', 'have', 'are'], 0, 'Dùng had been trước mốc quá khứ.'],
        ['Had she been ___ all morning?', ['painted', 'paint', 'painting'], 2, 'Sau had been dùng painting.']
      ]
    },
    {
      id: 'future-continuous', name: 'Tương lai tiếp diễn', english: 'Future Continuous',
      intro: 'Nói về một việc sẽ đang diễn ra tại một thời điểm trong tương lai.',
      use: 'Dùng để hình dung hành động đang diễn ra ở một mốc tương lai, chẳng hạn lúc 8 giờ tối mai.',
      cues: 'Hay gặp · at this time tomorrow, at 8 tomorrow',
      formulas: [['Khẳng định', 'S + will be + V-ing'], ['Phủ định', 'S + will not be + V-ing'], ['Câu hỏi', 'Will + S + be + V-ing?']],
      note: 'Will be dùng cho mọi chủ ngữ. Sau will be dùng động từ thêm -ing.',
      examples: [['I will be reading at 8 tonight.', 'Lúc 8 giờ tối nay mình sẽ đang đọc sách.'], ['Will you be studying tomorrow morning?', 'Sáng mai em sẽ đang học phải không?']],
      quiz: [
        ['She will be ___ at 7 tomorrow.', ['sleep', 'sleeping', 'slept'], 1, 'Sau will be dùng V-ing.'],
        ['They ___ be playing at noon tomorrow.', ['will', 'are', 'did'], 0, 'Tương lai tiếp diễn dùng will be.'],
        ['Will you ___ listening at 9?', ['been', 'is', 'be'], 2, 'Câu hỏi dùng Will + S + be + V-ing.']
      ]
    },
    {
      id: 'future-perfect', name: 'Tương lai hoàn thành', english: 'Future Perfect',
      intro: 'Nói về việc sẽ hoàn tất trước một mốc trong tương lai.',
      use: 'Dùng để nói một việc sẽ xong trước hoặc chậm nhất vào một thời điểm tương lai.',
      cues: 'Hay gặp · by tomorrow, by next week, by the time',
      formulas: [['Khẳng định', 'S + will have + V3'], ['Phủ định', 'S + will not have + V3'], ['Câu hỏi', 'Will + S + have + V3?']],
      note: 'Sau will have dùng V3. By trước một mốc thời gian có nghĩa là chậm nhất vào mốc đó.',
      examples: [['We will have finished by Friday.', 'Chúng mình sẽ làm xong chậm nhất vào thứ Sáu.'], ['Will she have arrived by noon?', 'Bạn ấy sẽ đến trước hoặc vào buổi trưa chứ?']],
      quiz: [
        ['He will have ___ the book by Monday.', ['read', 'reads', 'reading'], 0, 'V3 của read có cùng cách viết là read.'],
        ['They will ___ finished by noon.', ['be', 'have', 'has'], 1, 'Dùng will have + V3.'],
        ['Will you have ___ your work by 5?', ['do', 'doing', 'done'], 2, 'V3 của do là done.']
      ]
    },
    {
      id: 'future-perfect-continuous', name: 'Tương lai hoàn thành tiếp diễn', english: 'Future Perfect Continuous',
      intro: 'Nhấn mạnh một việc sẽ kéo dài được bao lâu tính đến một mốc tương lai.',
      use: 'Dùng để nói về thời lượng của một hành động tính đến một thời điểm trong tương lai. Đây là bài mở rộng nâng cao.',
      cues: 'Hay gặp · for, by then, by next year',
      formulas: [['Khẳng định', 'S + will have been + V-ing'], ['Phủ định', 'S + will not have been + V-ing'], ['Câu hỏi', 'Will + S + have been + V-ing?']],
      note: 'Thường dùng for để nói thời lượng tính đến mốc tương lai. Thì này ít gặp hơn trong giao tiếp cơ bản.',
      examples: [['By June, I will have been learning English for a year.', 'Đến tháng Sáu, mình sẽ học tiếng Anh được một năm.'], ['Will she have been waiting for an hour by then?', 'Đến lúc đó, bạn ấy sẽ đợi được một giờ rồi phải không?']],
      quiz: [
        ['By 6, we will have been ___ for an hour.', ['study', 'studying', 'studied'], 1, 'Sau will have been dùng V-ing.'],
        ['She will have ___ learning for a year by May.', ['been', 'be', 'is'], 0, 'Cấu trúc là will have been + V-ing.'],
        ['Will they have been playing ___ two hours by then?', ['since', 'ago', 'for'], 2, 'For đi với khoảng thời gian.']
      ]
    }
  ];

  // Group lessons by time while keeping existing lesson IDs and saved progress.
  const lessonOrder = [
    'present-simple', 'present-continuous', 'present-perfect', 'present-perfect-continuous',
    'past-simple', 'past-continuous', 'past-perfect', 'past-perfect-continuous',
    'future-simple', 'future-continuous', 'future-perfect', 'future-perfect-continuous'
  ];
  lessons.sort((a, b) => lessonOrder.indexOf(a.id) - lessonOrder.indexOf(b.id));
  lessons.push(...window.grammarTopicLessons);
  const categories = [
    { id: 'tenses', name: 'Các thì', english: 'Tenses', icon: '◷' },
    { id: 'conditionals', name: 'Câu điều kiện', english: 'Conditional Sentences', icon: '◇' },
    { id: 'comparisons', name: 'Câu so sánh', english: 'Comparisons', icon: '⇄' },
    { id: 'relatives', name: 'Mệnh đề quan hệ', english: 'Relative Clauses', icon: '↗' },
    { id: 'questions', name: 'Câu hỏi', english: 'Questions', icon: '?' }
  ];
  const categoryOf = (lesson) => lesson.category || 'tenses';

  const byId = (id) => document.getElementById(id);
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const storageKey = 'nnakiddy-grammar-completed';
  let completed = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) completed = saved.filter((id) => lessons.some((lesson) => lesson.id === id));
  } catch (_) { /* Progress remains available for this visit. */ }
  let current = 0;
  let question = 0;
  let score = 0;
  const compact = window.matchMedia('(max-width: 760px)');
  const categoryRoot = byId('grammar-categories');

  categories.forEach((category) => {
    const group = make('details', 'grammar-category');
    group.dataset.category = category.id;
    const summary = make('summary', 'category-summary');
    const icon = make('span', 'category-icon', category.icon);
    icon.setAttribute('aria-hidden', 'true');
    const heading = make('span', 'category-heading');
    heading.append(make('b', '', category.name), make('small', '', category.english));
    const entries = lessons.filter((lesson) => categoryOf(lesson) === category.id);
    summary.append(icon, heading, make('span', 'category-count', String(entries.length)));
    const list = make('div', 'tense-list');
    entries.forEach((lesson) => {
      const button = make('button');
      button.type = 'button';
      button.dataset.lesson = lesson.id;
      button.append(make('b', 'lesson-button-name'), make('span', '', lesson.english));
      button.addEventListener('click', () => selectLesson(lessons.indexOf(lesson), true));
      list.append(button);
    });
    group.append(summary, list);
    group.addEventListener('toggle', () => {
      if (group.open) {
        categoryRoot.querySelectorAll('details').forEach((other) => {
          if (other !== group) other.open = false;
        });
      }
    });
    categoryRoot.append(group);
  });

  function renderList() {
    categoryRoot.querySelectorAll('[data-lesson]').forEach((button) => {
      const index = lessons.findIndex((lesson) => lesson.id === button.dataset.lesson);
      const lesson = lessons[index];
      button.setAttribute('aria-pressed', String(index === current));
      button.querySelector('b').textContent = (completed.includes(lesson.id) ? '✓ ' : '') + lesson.name;
    });
    byId('grammar-progress').textContent = 'Đã luyện xong ' + new Set(completed).size + '/' + lessons.length + ' bài';
  }

  function selectLesson(index, focus) {
    current = index;
    question = 0;
    score = 0;
    const lesson = lessons[index];
    byId('current-lesson').textContent = 'Đang học · ' + lesson.name;
    categoryRoot.querySelectorAll('details').forEach((group) => {
      group.open = group.dataset.category === categoryOf(lesson) && !compact.matches;
    });
    const url = new URL(location.href);
    const parameter = categoryOf(lesson) === 'tenses' ? 'tense' : 'topic';
    url.searchParams.delete(parameter === 'tense' ? 'topic' : 'tense');
    url.searchParams.set(parameter, lesson.id);
    history.replaceState(null, '', url);
    byId('lesson-number').textContent = 'BÀI ' + String(index + 1).padStart(2, '0') + ' / ' + lessons.length;
    byId('lesson-title').textContent = lesson.name + ' · ' + lesson.english;
    byId('lesson-intro').textContent = lesson.intro;
    byId('lesson-use').textContent = lesson.use;
    byId('lesson-cues').textContent = lesson.cues;
    byId('lesson-note').textContent = lesson.note;
    byId('formula-list').replaceChildren(...lesson.formulas.map(([label, value]) => {
      const row = make('div', 'formula-row');
      row.append(make('b', '', label), make('span', '', value));
      return row;
    }));
    byId('example-list').replaceChildren(...lesson.examples.map(([english, vietnamese]) => {
      const row = make('div', 'example-item');
      row.append(make('b', '', english), make('span', '', vietnamese));
      return row;
    }));
    byId('next-lesson').textContent = index === lessons.length - 1 ? 'Về bài đầu tiên →' : 'Bài tiếp theo →';
    renderList();
    renderQuestion();
    if (focus) {
      byId('lesson-title').focus({ preventScroll: true });
      byId('grammar-lesson').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderQuestion() {
    const lesson = lessons[current];
    const content = byId('quiz-content');
    content.replaceChildren();
    if (question >= lesson.quiz.length) {
      byId('quiz-status').textContent = 'Hoàn thành · ' + score + '/' + lesson.quiz.length + ' câu đúng';
      content.append(make('p', 'quiz-feedback', score === lesson.quiz.length ? 'Tuyệt quá! Bé đã trả lời đúng tất cả.' : 'Bé đã luyện xong. Hãy thử lại để nhớ bài hơn nhé!'));
      const retry = make('button', 'btn btn-secondary quiz-action', 'Luyện lại');
      retry.type = 'button';
      retry.addEventListener('click', () => { question = 0; score = 0; renderQuestion(); });
      content.append(retry);
      if (!completed.includes(lesson.id)) {
        completed.push(lesson.id);
        try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch (_) { /* Storage may be unavailable. */ }
        renderList();
      }
      return;
    }
    const [prompt, choices, answer, explanation] = lesson.quiz[question];
    byId('quiz-status').textContent = 'Câu ' + (question + 1) + ' / ' + lesson.quiz.length;
    content.append(make('p', 'quiz-question', prompt));
    const options = make('div', 'quiz-options');
    const feedback = make('p', 'quiz-feedback');
    feedback.setAttribute('role', 'status');
    const next = make('button', 'btn btn-primary quiz-action', question === lesson.quiz.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo →');
    next.type = 'button';
    next.hidden = true;
    next.addEventListener('click', () => {
      question++;
      renderQuestion();
      const first = content.querySelector('button');
      if (first) first.focus();
    });
    choices.forEach((choice, index) => {
      const button = make('button', 'quiz-option', choice);
      button.type = 'button';
      button.addEventListener('click', () => {
        if (index === answer) score++;
        Array.from(options.children).forEach((option, i) => {
          option.disabled = true;
          if (i === answer) option.classList.add('correct');
          else if (i === index) option.classList.add('incorrect');
        });
        feedback.textContent = (index === answer ? 'Chính xác! ' : 'Chưa đúng. ') + explanation;
        next.hidden = false;
        next.focus();
      });
      options.append(button);
    });
    content.append(options, feedback, next);
  }

  byId('next-lesson').addEventListener('click', () => selectLesson((current + 1) % lessons.length, true));
  const params = new URLSearchParams(location.search);
  const requested = params.get('topic') || params.get('tense');
  const initial = lessons.findIndex((lesson) => lesson.id === requested);
  selectLesson(initial < 0 ? 0 : initial, false);
})();
