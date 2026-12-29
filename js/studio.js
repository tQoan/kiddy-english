(() => {
  'use strict';
  const lessons = {
    work: { label: 'WORKPLACE ENGLISH', questions: [
      ['Choose the most natural way to request a meeting.', ['Could we schedule a call for Thursday?', 'We meeting Thursday, yes?', 'You must call Thursday now.'], 0, '“Could we…” is a polite way to make a request.'],
      ['Which phrase means “gửi lại thông tin sau”?', ['Follow up', 'Sign off', 'Break down'], 0, 'Follow up means to take further action or contact someone again.'],
      ['Complete the email · I look forward to ___ from you.', ['hear', 'hearing', 'heard'], 1, 'Look forward to is followed by a noun or an -ing form.']
    ] },
    travel: { label: 'TRAVEL ENGLISH', questions: [
      ['At a hotel, how do you mention a reservation?', ['I have a reservation under Nguyen.', 'I am reservation Nguyen.', 'My hotel is reservation.'], 0, '“Under Nguyen” tells the staff the name used for the booking.'],
      ['What does “round trip” mean?', ['Chuyến đi một chiều', 'Chuyến đi khứ hồi', 'Chuyến đi bị hoãn'], 1, 'A round trip includes the outward and return journeys.'],
      ['Complete the question · How do I get ___ the station?', ['at', 'to', 'on'], 1, 'Use get to when asking how to reach a place.']
    ] },
    daily: { label: 'EVERYDAY ENGLISH', questions: [
      ['Choose a friendly way to decline an invitation.', ['Thanks for asking, but I can’t make it.', 'No. I will not come you.', 'I not available today.'], 0, '“I can’t make it” politely says you cannot attend.'],
      ['What does “I’m running late” mean?', ['Tôi đang chạy bộ', 'Tôi đang đến muộn', 'Tôi sắp đi ngủ'], 1, 'Running late means being behind schedule.'],
      ['Complete the sentence · I’ve lived here ___ 2021.', ['for', 'since', 'during'], 1, 'Since introduces a starting point in time.']
    ] },
    ielts: { label: 'IELTS FOUNDATIONS', questions: [
      ['Which phrase is more suitable for an academic essay?', ['A lot of stuff', 'A significant amount of information', 'Loads of things'], 1, 'The second phrase is more precise and formal.'],
      ['Which word signals a contrast?', ['However', 'Therefore', 'Furthermore'], 0, 'However introduces a contrasting idea.'],
      ['Complete the sentence · The results ___ that demand increased.', ['suggests', 'suggest', 'suggesting'], 1, 'The plural subject “results” takes “suggest”.']
    ] }
  };
  const byId = (id) => document.getElementById(id);
  const goal = byId('workspace-goal');
  const question = byId('workspace-question');
  const options = byId('workspace-options');
  const feedback = byId('workspace-feedback');
  const next = byId('workspace-next');
  let current = 'work';
  let step = 0;
  let score = 0;
  let answered = false;

  function render() {
    const lesson = lessons[current];
    answered = false;
    options.replaceChildren();
    feedback.textContent = '';
    next.hidden = true;
    byId('workspace-category').textContent = lesson.label;
    byId('workspace-count').textContent = String(Math.min(step + 1, 3)).padStart(2, '0') + ' / 03';
    if (step === 3) {
      question.textContent = 'Hoàn thành · ' + score + '/3 câu đúng';
      next.textContent = 'Luyện lại ↻';
      next.hidden = false;
      feedback.textContent = 'Bạn có thể chọn mục tiêu khác để tiếp tục.';
      return;
    }
    const [prompt, choices, answer, explanation] = lesson.questions[step];
    question.textContent = prompt;
    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        if (index === answer) score++;
        Array.from(options.children).forEach((item, i) => {
          item.disabled = true;
          if (i === answer) item.classList.add('correct');
          else if (i === index) item.classList.add('incorrect');
        });
        feedback.textContent = (index === answer ? 'Correct. ' : 'The correct answer is highlighted. ') + explanation;
        next.textContent = step === 2 ? 'Xem kết quả →' : 'Câu tiếp theo →';
        next.hidden = false;
        next.focus();
      });
      options.append(button);
    });
  }
  function selectGoal(value, scroll) {
    if (!Object.hasOwn(lessons, value)) return;
    current = value;
    goal.value = value;
    step = 0;
    score = 0;
    render();
    if (scroll) {
      byId('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      goal.focus({ preventScroll: true });
    }
  }
  goal.addEventListener('change', () => selectGoal(goal.value, false));
  document.querySelectorAll('[data-goal]').forEach((card) => {
    card.addEventListener('click', () => selectGoal(card.dataset.goal, true));
  });
  next.addEventListener('click', () => {
    if (step === 3) selectGoal(current, false);
    else if (answered) { step++; render(); }
    const first = options.querySelector('button');
    if (first) first.focus();
  });
  render();
})();
