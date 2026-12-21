// Grammar topics use the same lesson format as the tense lessons.
window.grammarTopicLessons = [
  {
    id: 'conditional-zero', category: 'conditionals', name: 'Câu điều kiện loại 0', english: 'Zero Conditional',
    intro: 'Nói về sự thật hoặc kết quả thường đúng khi có một điều kiện.',
    use: 'Dùng khi điều kiện luôn dẫn đến một kết quả, chẳng hạn một sự thật khoa học.',
    cues: 'Hay gặp · if, when',
    formulas: [['Điều kiện', 'If + S + hiện tại đơn'], ['Kết quả', 'S + hiện tại đơn']],
    note: 'Có thể đổi vị trí hai mệnh đề. Khi mệnh đề if đứng đầu, thường có dấu phẩy ngăn cách.',
    examples: [['If you heat ice, it melts.', 'Nếu làm nóng đá, đá sẽ tan.'], ['Plants die if they get no water.', 'Cây sẽ chết nếu không được tưới nước.']],
    quiz: [
      ['If you mix blue and yellow, you ___ green.', ['get', 'got', 'will got'], 0, 'Loại 0 dùng hiện tại đơn ở cả hai vế.'],
      ['Ice ___ if it gets warm.', ['melted', 'melts', 'melting'], 1, 'Ice là số ít nên dùng melts.'],
      ['If plants ___ no water, they die.', ['gets', 'got', 'get'], 2, 'Plants đi với get.']
    ]
  },
  {
    id: 'conditional-first', category: 'conditionals', name: 'Câu điều kiện loại 1', english: 'First Conditional',
    intro: 'Nói về một khả năng có thể xảy ra trong tương lai.',
    use: 'Dùng khi điều kiện có thể xảy ra và kết quả sẽ xảy ra nếu điều kiện được đáp ứng.',
    cues: 'Hay gặp · if, unless',
    formulas: [['Điều kiện', 'If + S + hiện tại đơn'], ['Kết quả', 'S + will + V']],
    note: 'Trong cấu trúc cơ bản này, vế if dùng hiện tại đơn. Unless có nghĩa gần với if ... not.',
    examples: [['If it rains, we will stay home.', 'Nếu trời mưa, chúng mình sẽ ở nhà.'], ['You will learn more if you practice.', 'Em sẽ học được nhiều hơn nếu luyện tập.']],
    quiz: [
      ['If she ___ early, we will play.', ['arrives', 'arrived', 'will arrive'], 0, 'Vế if dùng hiện tại đơn.'],
      ['If it rains, we ___ inside.', ['stayed', 'will stay', 'staying'], 1, 'Kết quả có thể dùng will + V.'],
      ['If you study, you will ___ ready.', ['are', 'being', 'be'], 2, 'Sau will dùng động từ nguyên mẫu.']
    ]
  },
  {
    id: 'conditional-second', category: 'conditionals', name: 'Câu điều kiện loại 2', english: 'Second Conditional',
    intro: 'Tưởng tượng một tình huống khó xảy ra hoặc khác hiện tại.',
    use: 'Dùng để nói về điều giả định ở hiện tại hoặc tương lai, ví dụ ước mình có thể bay.',
    cues: 'Hay gặp · if, would, could',
    formulas: [['Điều kiện', 'If + S + quá khứ đơn'], ['Kết quả', 'S + would + V']],
    note: 'Dạng quá khứ ở vế if thể hiện tính giả định. Với be, thường dùng were trong văn phong trang trọng.',
    examples: [['If I had wings, I would fly.', 'Nếu có cánh, mình sẽ bay.'], ['If she were here, she would help.', 'Nếu bạn ấy ở đây, bạn ấy sẽ giúp.']],
    quiz: [
      ['If I ___ a robot, I would teach it to dance.', ['have', 'had', 'will have'], 1, 'Vế if dùng quá khứ đơn để giả định.'],
      ['He would ___ a pilot if he could.', ['be', 'is', 'was'], 0, 'Sau would dùng V.'],
      ['If we had time, we ___ play.', ['will', 'would', 'are'], 1, 'Kết quả dùng would + V.']
    ]
  },
  {
    id: 'conditional-third', category: 'conditionals', name: 'Câu điều kiện loại 3', english: 'Third Conditional',
    intro: 'Tưởng tượng một quá khứ khác với điều đã xảy ra.',
    use: 'Dùng để nói về kết quả đã có thể khác nếu một điều kiện trong quá khứ được đáp ứng.',
    cues: 'Hay gặp · if, had, would have',
    formulas: [['Điều kiện', 'If + S + had + V3'], ['Kết quả', 'S + would have + V3']],
    note: 'Đây là bài mở rộng. Cả điều kiện và kết quả đều nói về quá khứ.',
    examples: [['If I had left earlier, I would have caught the bus.', 'Nếu mình đi sớm hơn, mình đã kịp xe buýt.'], ['She would have won if she had practiced more.', 'Bạn ấy đã có thể thắng nếu luyện tập nhiều hơn.']],
    quiz: [
      ['If he had ___, he would have seen us.', ['come', 'came', 'coming'], 0, 'V3 của come là come.'],
      ['If I had known, I ___ have helped.', ['will', 'would', 'am'], 1, 'Kết quả dùng would have + V3.'],
      ['She would have ___ earlier.', ['arrive', 'arriving', 'arrived'], 2, 'Sau would have dùng V3.']
    ]
  },
  {
    id: 'comparison-equal', category: 'comparisons', name: 'So sánh bằng', english: 'Equality',
    intro: 'Nói hai người hoặc vật có một đặc điểm ngang nhau.',
    use: 'Dùng khi hai đối tượng có cùng mức độ về một đặc điểm.',
    cues: 'Hay gặp · as ... as, not as ... as',
    formulas: [['So sánh', 'S + be + as + tính từ + as + đối tượng'], ['Phủ định', 'S + be + not as + tính từ + as + đối tượng']],
    note: 'Giữ tính từ ở dạng gốc giữa hai từ as.',
    examples: [['Tom is as tall as Ben.', 'Tom cao bằng Ben.'], ['This bag is not as heavy as that one.', 'Chiếc túi này không nặng bằng chiếc kia.']],
    quiz: [
      ['Lily is ___ tall as Mia.', ['as', 'more', 'than'], 0, 'Dùng as + tính từ + as.'],
      ['This box is as ___ as that one.', ['heavier', 'heavy', 'heaviest'], 1, 'Giữ tính từ ở dạng gốc.'],
      ['Ben is as fast ___ Tom.', ['than', 'to', 'as'], 2, 'Sau tính từ dùng as.']
    ]
  },
  {
    id: 'comparison-comparative', category: 'comparisons', name: 'So sánh hơn', english: 'Comparatives',
    intro: 'So sánh mức độ của một đặc điểm giữa hai đối tượng.',
    use: 'Dùng để nói một người hoặc vật cao hơn, nhanh hơn hay thú vị hơn đối tượng khác.',
    cues: 'Hay gặp · than',
    formulas: [['Tính từ ngắn', 'S + be + tính từ-er + than + đối tượng'], ['Tính từ dài', 'S + be + more + tính từ + than + đối tượng']],
    note: 'Một số dạng bất quy tắc gồm good → better và bad → worse. Cách viết có thể thay đổi, như big → bigger.',
    examples: [['A rabbit is smaller than a horse.', 'Thỏ nhỏ hơn ngựa.'], ['This story is more interesting than that one.', 'Truyện này thú vị hơn truyện kia.']],
    quiz: [
      ['A lion is ___ than a cat.', ['bigger', 'biggest', 'more big'], 0, 'Big đổi thành bigger.'],
      ['This book is ___ interesting than that one.', ['most', 'more', 'much'], 1, 'Dùng more với interesting.'],
      ['Good becomes ___ in a comparative.', ['gooder', 'best', 'better'], 2, 'Good có dạng so sánh hơn là better.']
    ]
  },
  {
    id: 'comparison-superlative', category: 'comparisons', name: 'So sánh nhất', english: 'Superlatives',
    intro: 'Nói ai hoặc vật nào nổi bật nhất trong một nhóm.',
    use: 'Dùng để chọn một đối tượng có mức độ cao nhất hoặc thấp nhất trong nhóm.',
    cues: 'Hay gặp · in the class, of the group',
    formulas: [['Tính từ ngắn', 'S + be + the + tính từ-est'], ['Tính từ dài', 'S + be + the most + tính từ']],
    note: 'Một số dạng bất quy tắc gồm good → the best và bad → the worst.',
    examples: [['Mai is the tallest in her class.', 'Mai cao nhất lớp.'], ['It is the most exciting game here.', 'Đây là trò chơi hấp dẫn nhất ở đây.']],
    quiz: [
      ['He is the ___ in the team.', ['taller', 'tallest', 'tall'], 1, 'Tính từ short như tall thêm -est.'],
      ['It is the ___ beautiful garden here.', ['more', 'most', 'much'], 1, 'Dùng the most với beautiful.'],
      ['Good becomes the ___ in a superlative.', ['best', 'better', 'goodest'], 0, 'Dạng so sánh nhất của good là best.']
    ]
  },
  {
    id: 'relative-defining', category: 'relatives', name: 'Mệnh đề quan hệ xác định', english: 'Defining Relative Clauses',
    intro: 'Thêm thông tin cần thiết để xác định người hoặc vật đang nói đến.',
    use: 'Dùng khi thông tin bổ sung giúp người nghe biết chính xác người hoặc vật nào.',
    cues: 'Hay gặp · who, which, that',
    formulas: [['Người', 'Danh từ chỉ người + who/that + mệnh đề'], ['Vật', 'Danh từ chỉ vật + which/that + mệnh đề']],
    note: 'Không ngăn mệnh đề xác định bằng dấu phẩy. Who thường chỉ người, which chỉ vật.',
    examples: [['The girl who is singing is my friend.', 'Cô bé đang hát là bạn mình.'], ['This is the book that I like.', 'Đây là cuốn sách mình thích.']],
    quiz: [
      ['The boy ___ is running is my brother.', ['who', 'where', 'whose'], 0, 'Who có thể chỉ người.'],
      ['The toy ___ is on the table is mine.', ['where', 'which', 'whose'], 1, 'Which có thể chỉ vật.'],
      ['The dog ___ barked is friendly.', ['that', 'where', 'when'], 0, 'That có thể dùng trong mệnh đề xác định.']
    ]
  },
  {
    id: 'relative-extra', category: 'relatives', name: 'Mệnh đề quan hệ không xác định', english: 'Non-defining Relative Clauses',
    intro: 'Thêm thông tin phụ về người hoặc vật đã được xác định.',
    use: 'Dùng khi thông tin chỉ bổ sung cho danh từ mà người nghe đã biết rõ.',
    cues: 'Hay gặp · dấu phẩy, who, which',
    formulas: [['Người', 'Danh từ, who + mệnh đề, ...'], ['Vật', 'Danh từ, which + mệnh đề, ...']],
    note: 'Dùng dấu phẩy ngăn thông tin bổ sung. Không dùng that trong mệnh đề không xác định.',
    examples: [['My sister, who loves music, plays piano.', 'Chị mình, người rất thích âm nhạc, chơi đàn piano.'], ['The library, which is new, opens at nine.', 'Thư viện, vốn mới xây, mở cửa lúc chín giờ.']],
    quiz: [
      ['Lan, ___ is my friend, is here.', ['who', 'that', 'where'], 0, 'Dùng who cho người trong mệnh đề bổ sung.'],
      ['My bike, ___ is blue, is new.', ['who', 'which', 'that'], 1, 'Dùng which cho vật.'],
      ['Non-defining clauses usually use ___ around the extra information.', ['commas', 'question marks', 'colons'], 0, 'Dùng dấu phẩy để tách thông tin bổ sung.']
    ]
  },
  {
    id: 'relative-whose-where', category: 'relatives', name: 'Whose và Where', english: 'Possession and Places',
    intro: 'Nối thông tin về sự sở hữu hoặc địa điểm.',
    use: 'Dùng whose để nói ai sở hữu một thứ, dùng where để nói về nơi một việc diễn ra.',
    cues: 'Hay gặp · whose, where',
    formulas: [['Sở hữu', 'Danh từ + whose + danh từ + động từ'], ['Địa điểm', 'Địa điểm + where + S + V']],
    note: 'Whose đứng trước danh từ được sở hữu. Where thường thay cho in/at which khi nói về nơi chốn.',
    examples: [['The boy whose bike is red is here.', 'Cậu bé có xe đạp màu đỏ đang ở đây.'], ['This is the park where we play.', 'Đây là công viên nơi chúng mình chơi.']],
    quiz: [
      ['The girl ___ bag is pink is my friend.', ['whose', 'where', 'who'], 0, 'Whose chỉ sự sở hữu.'],
      ['This is the school ___ I study.', ['whose', 'where', 'who'], 1, 'Where chỉ địa điểm.'],
      ['The man ___ dog is small is our neighbor.', ['which', 'where', 'whose'], 2, 'Whose đứng trước dog.']
    ]
  },
  {
    id: 'question-yes-no', category: 'questions', name: 'Câu hỏi Yes / No', english: 'Yes / No Questions',
    intro: 'Hỏi để người nghe có thể trả lời có hoặc không.',
    use: 'Dùng khi muốn xác nhận một thông tin, thói quen hoặc hành động.',
    cues: 'Hay gặp · be, do, does, did, can, will',
    formulas: [['Với be', 'Am/Is/Are + S + ...?'], ['Động từ thường', 'Do/Does/Did + S + V + ...?'], ['Động từ khuyết thiếu', 'Can/Will + S + V + ...?']],
    note: 'Sau do, does hoặc did dùng động từ nguyên mẫu. Nếu câu có be, đưa be lên trước chủ ngữ.',
    examples: [['Are you ready?', 'Em sẵn sàng chưa?'], ['Does she like music?', 'Bạn ấy có thích âm nhạc không?']],
    quiz: [
      ['___ you happy?', ['Are', 'Do', 'Does'], 0, 'Happy đi với be.'],
      ['___ he play football?', ['Do', 'Does', 'Is'], 1, 'Dùng does với he.'],
      ['Did they ___ home?', ['went', 'go', 'going'], 1, 'Sau did dùng go.']
    ]
  },
  {
    id: 'question-wh', category: 'questions', name: 'Câu hỏi Wh', english: 'Wh Questions',
    intro: 'Hỏi để biết người, vật, nơi chốn, thời gian hoặc lý do.',
    use: 'Dùng từ hỏi như what, where, when, why, who hoặc how để lấy thông tin cụ thể.',
    cues: 'Hay gặp · what, where, when, why, who, how',
    formulas: [['Với be', 'Từ hỏi + be + S + ...?'], ['Động từ thường', 'Từ hỏi + do/does/did + S + V + ...?']],
    note: 'Khi who chính là chủ ngữ, thường không thêm do/does/did, như Who called you?',
    examples: [['Where do you live?', 'Em sống ở đâu?'], ['Why is he smiling?', 'Tại sao bạn ấy đang mỉm cười?']],
    quiz: [
      ['___ do you live? In Hanoi.', ['Where', 'Why', 'Who'], 0, 'Where hỏi nơi chốn.'],
      ['Why ___ she sad?', ['do', 'is', 'does'], 1, 'Sad đi với is.'],
      ['What did you ___?', ['saw', 'see', 'seeing'], 1, 'Sau did dùng động từ nguyên mẫu.']
    ]
  },
  {
    id: 'question-subject', category: 'questions', name: 'Câu hỏi chủ ngữ', english: 'Subject Questions',
    intro: 'Hỏi ai hoặc điều gì thực hiện hành động.',
    use: 'Dùng khi người hoặc vật cần hỏi chính là chủ ngữ của câu.',
    cues: 'Hay gặp · who, what',
    formulas: [['Hiện tại', 'Who/What + động từ + ...?'], ['Quá khứ', 'Who/What + động từ quá khứ + ...?']],
    note: 'Trong câu hỏi chủ ngữ thông thường, không thêm do/does/did. Dùng động từ phù hợp với thì của câu.',
    examples: [['Who opened the door?', 'Ai đã mở cửa?'], ['What makes you smile?', 'Điều gì khiến em mỉm cười?']],
    quiz: [
      ['Who ___ the door yesterday?', ['opened', 'did opened', 'opens'], 0, 'Who là chủ ngữ nên dùng opened.'],
      ['Who ___ in this house?', ['live', 'lives', 'does live'], 1, 'Dùng lives trong câu hỏi chủ ngữ này.'],
      ['What ___ you laugh?', ['makes', 'make', 'does make'], 0, 'What là chủ ngữ, dùng makes.']
    ]
  }
];
