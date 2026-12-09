/**
 * ============================================================================
 * IELTS 6.5 COMMAND CENTER — DATA MODULE: LISTENING & DICTATION (45 BÀI)
 * Repo: ngcminh0702-source/ielts_6.5
 * ============================================================================
 * Nguồn biên soạn: Basic IELTS Listening, Complete IELTS 5.0–6.5,
 * Collins Listening for IELTS (NotebookLM: Tài liệu IELTS).
 * Thiết kế theo tư duy Ban A: Giải mã vật lý sóng âm (Nối âm, Nuốt âm,
 * Dạng yếu) như quy luật biến đổi hàm số.
 */

window.LISTENING_PLAYBOOK_BAN_A = [
  {
    step: "Bước 1: Khóa Biến số Trước khi Nghe (5 giây)",
    title: "Xác định Loại từ & Đơn vị cần bắt (Số / Tên / Danh từ)",
    desc: "Trong IELTS Listening, đừng cố dịch cả câu. Nhìn ô trống để khóa trước loại thông tin cần điền: Số đếm (13 vs 30), Đánh vần chữ cái, Ngày tháng, Giá tiền (£/$) hay Danh từ số nhiều (-s)."
  },
  {
    step: "Bước 2: Giải mã Vật lý Sóng âm",
    title: "3 Quy luật Biến âm: Linking – Elision – Weak Forms",
    desc: "Người bản xứ không đọc rời từng từ: (1) Nối phụ âm cuối với nguyên âm đầu (turn_it_off); (2) Nuốt âm /t/, /d/ giữa các phụ âm (next_train); (3) Đọc lướt hư từ thành âm /ə/ (for, to, of, can)."
  },
  {
    step: "Bước 3: Bắt Tín hiệu Đổi ý (Signposting Traps)",
    title: "Cảnh giác với 'But / Actually / Sorry / Rather than'",
    desc: "70% bẫy ở Section 1 & 2 đưa ra một thông tin nhiễu trước rồi sửa lại ngay sau các từ chuyển hướng ('I wanted a single room, BUT a twin room is better'). Thông tin sau từ chuyển ý mới là đáp án."
  },
  {
    step: "Bước 4: Chép 3 Vòng & Đạt Aim ≥ 85%",
    title: "Nghe 0.90x -> Vá lỗ hổng 0.65x -> Shadowing 1.00x",
    desc: "Chép tối đa 3 lần ở tốc độ chuẩn, đối chiếu từng từ bị gạch đỏ, bấm lưu từ mới vào kho SRS, sau đó bật tốc độ 1.00x đọc đuổi theo (Shadowing) để não ghi nhớ tần số âm thanh."
  }
];

window.DICTATION_45_DATA = [
  // =========================================================================
  // CẤP 1 (BÀI 1 - 10): ĐÁNH VẦN, SỐ ĐẾM BẪY, GIÁ TIỀN, NGÀY THÁNG, MÃ BƯU ĐIỆN
  // =========================================================================
  {
    id: 1,
    level: 1,
    title: "Bài 1: Đánh vần tên riêng & Mã sinh viên",
    text: "My surname is spelled W-I-L-K-I-N-S-O-N and my student ID is four-eight-nine-two.",
    vi: "Họ của tôi đánh vần là W-I-L-K-I-N-S-O-N và mã sinh viên của tôi là 4892.",
    acousticRule: "Phân biệt nhóm chữ cái hay nhầm: I (/aɪ/) vs E (/iː/) vs A (/eɪ/); K (/keɪ/) vs Q (/kjuː/).",
    tip: "Trong Section 1, giám khảo luôn đọc tên riêng 1 lần rồi đánh vần nhanh từng chữ cái.",
    keywords: ["surname", "spell"]
  },
  {
    id: 2,
    level: 1,
    title: "Bài 2: Bẫy trọng âm số đếm 13/30 & 14/40",
    text: "The library opens at eight thirty and closes at five fourteen.",
    vi: "Thư viện mở cửa lúc 8:30 và đóng cửa lúc 5:14.",
    acousticRule: "Số hàng chục (-ty) nhấn âm 1, âm cuối ngắn: THIR-ty (/ˈθɜː.ti/). Số hàng mười (-teen) nhấn âm 2, kéo dài /iːn/: four-TEEN (/ˌfɔːˈtiːn/).",
    tip: "Nghe độ dài nguyên âm cuối để không bao giờ nhầm 30 với 13 hay 40 với 14.",
    keywords: ["library"]
  },
  {
    id: 3,
    level: 1,
    title: "Bài 3: Giá tiền & Đơn vị tiền tệ Anh",
    text: "A return train ticket to Manchester costs forty-five pounds and eighty pence.",
    vi: "Một vé tàu khứ hồi đi Manchester có giá 45 bảng 80 xu.",
    acousticRule: "Cụm 'pounds and eighty' nối âm thành /paʊnd-zən-eɪ.ti/.",
    tip: "Chú ý 'return ticket' (vé khứ hồi) khác với 'single ticket' (vé một chiều).",
    keywords: ["return ticket"]
  },
  {
    id: 4,
    level: 1,
    title: "Bài 4: Ngày tháng & Số thứ tự",
    text: "The orientation seminar will take place on the twenty-fourth of September.",
    vi: "Buổi hội thảo định hướng sẽ diễn ra vào ngày 24 tháng 9.",
    acousticRule: "Âm vô thanh /θ/ ở cuối số thứ tự 'twenty-fourth' nối nhẹ với 'of' (/fɔːθ-əv/).",
    tip: "Trong bài điền Form, bạn có thể viết '24 September' hoặc '24th September' đều được chấp nhận.",
    keywords: ["orientation", "seminar"]
  },
  {
    id: 5,
    level: 1,
    title: "Bài 5: Mã bưu điện (Postcode) & Địa chỉ",
    text: "Please send the application form to seventy-two Oak Avenue, postcode B-S-eight-four-T-L.",
    vi: "Vui lòng gửi mẫu đơn đăng ký tới số 72 Đại lộ Oak, mã bưu điện BS8 4TL.",
    acousticRule: "Postcode của Anh luôn có cấu trúc chuẩn: [2 chữ cái + 1-2 số] + [1 số + 2 chữ cái].",
    tip: "Luôn viết hoa toàn bộ ký tự của Postcode (BS8 4TL).",
    keywords: ["application", "avenue"]
  },
  {
    id: 6,
    level: 1,
    title: "Bài 6: Số điện thoại & Quy tắc 'Double / Oh'",
    text: "You can reach the accommodation office on double-seven-three, nine-oh-five, six-one-two.",
    vi: "Bạn có thể liên hệ văn phòng nhà ở qua số 773-905-612.",
    acousticRule: "Trong tiếng Anh-Anh, số 0 đọc là 'oh' (/əʊ/), hai số giống nhau liền kề đọc là 'double + số'.",
    tip: "Khi nghe 'double' hoặc 'triple', tay phải viết ngay 2 hoặc 3 chữ số giống nhau.",
    keywords: ["accommodation"]
  },
  {
    id: 7,
    level: 1,
    title: "Bài 7: Tỷ lệ phần trăm & Diện tích khuôn viên",
    text: "Approximately seventy-five percent of the campus is covered by green parkland.",
    vi: "Xấp xỉ 75% khuôn viên trường đại học được bao phủ bởi công viên cây xanh.",
    acousticRule: "Trọng âm rơi mạnh vào từ mang số liệu 'seventy-five percent' và danh từ 'parkland'.",
    tip: "Từ đồng nghĩa hay gặp của 'approximately': roughly, around, about, nearly.",
    keywords: ["approximately", "campus"]
  },
  {
    id: 8,
    level: 1,
    title: "Bài 8: Thời lượng khóa học & Âm cuối số nhiều",
    text: "The intensive English course runs for twelve weeks from Monday to Friday.",
    vi: "Khóa học tiếng Anh tăng cường kéo dài 12 tuần từ thứ Hai đến thứ Sáu.",
    acousticRule: "'for' đọc yếu thành /fə/; âm cuối /s/ trong 'weeks' bật rõ sau phụ âm vô thanh /k/.",
    tip: "Thiếu 's' ở danh từ số nhiều ('week' thay vì 'weeks') bị tính là sai hoàn toàn trong IELTS.",
    keywords: ["intensive"]
  },
  {
    id: 9,
    level: 1,
    title: "Bài 9: Giờ giấc & Cách đọc Quarter / Half",
    text: "Your appointment with Doctor Harrison is scheduled for quarter past ten tomorrow morning.",
    vi: "Lịch hẹn của bạn với Tiến sĩ Harrison được xếp vào lúc 10:15 sáng mai.",
    acousticRule: "'quarter past ten' = 10:15; 'quarter to ten' = 9:45; 'half past ten' = 10:30.",
    tip: "Nên ghi giờ bằng số (10:15 am) trong bài thi để tránh sai chính tả.",
    keywords: ["appointment", "schedule"]
  },
  {
    id: 10,
    level: 1,
    title: "Bài 10: Số thập phân & Thống kê dân số",
    text: "The city's population rose from two point four million to three point one million.",
    vi: "Dân số của thành phố đã tăng từ 2,4 triệu lên 3,1 triệu người.",
    acousticRule: "Dấu thập phân trong tiếng Anh đọc là 'point' (2.4 = two point four).",
    tip: "Chú ý cặp giới từ biến thiên số liệu: 'rose FROM [x] TO [y]'.",
    keywords: ["population"]
  },

  // =========================================================================
  // CẤP 2 (BÀI 11 - 20): ÂM CUỐI (-S/-ED) & QUY LUẬT NỐI ÂM (LINKING SOUNDS)
  // =========================================================================
  {
    id: 11,
    level: 2,
    title: "Bài 11: Âm cuối -s/-es (Hiện tại đơn & Số nhiều)",
    text: "Modern technology plays a vital role in our daily lives.",
    vi: "Công nghệ hiện đại đóng vai trò thiết yếu trong cuộc sống hằng ngày của chúng ta.",
    acousticRule: "Nối âm: plays_a (/pleɪ-zə/), role_in_our (/rəʊ-lɪ-naʊə/).",
    tip: "Động từ ngôi thứ 3 số ít 'plays' và danh từ số nhiều 'lives' (/laɪvz/) đều kết thúc bằng âm rung /z/.",
    keywords: ["vital"]
  },
  {
    id: 12,
    level: 2,
    title: "Bài 12: Phân biệt 3 cách đọc đuôi -ed (/t/, /d/, /ɪd/)",
    text: "The researchers completed the experiment and published their findings.",
    vi: "Các nhà nghiên cứu đã hoàn thành thí nghiệm và công bố các phát hiện của họ.",
    acousticRule: "completed (/ɪd/ vì tận cùng là /t/); published (/t/ vì tận cùng là âm vô thanh /ʃ/).",
    tip: "Trong Listening Part 3–4, nghe đúng thì Quá khứ đơn (-ed) giúp phân biệt việc đã làm với việc dự định làm.",
    keywords: ["experiment", "findings"]
  },
  {
    id: 13,
    level: 2,
    title: "Bài 13: Nối âm Phụ âm + Nguyên âm liên hoàn",
    text: "Please turn it off before you leave the office.",
    vi: "Vui lòng tắt nó đi trước khi bạn rời khỏi văn phòng.",
    acousticRule: "Chuỗi nối âm: turn_it_off (/tɜː-nɪ-tɒf/), leave_the_office (/liːv-ði-ˈɒf.ɪs/).",
    tip: "Khi phụ âm đứng cuối từ 1 gặp nguyên âm đầu từ 2, chúng ghép thành 1 âm tiết mới.",
    keywords: ["turn off"]
  },
  {
    id: 14,
    level: 2,
    title: "Bài 14: Nối âm với mạo từ 'an' và giới từ 'at'",
    text: "He arrived at an airport in eastern Europe.",
    vi: "Anh ấy đã đến một sân bay ở khu vực Đông Âu.",
    acousticRule: "Nối âm: arrived_at_an_airport (/əˈraɪv-də-tə-ˈneə.pɔːt/).",
    tip: "Người nghe không quen nối âm thường nghe nhầm 'an airport' thành một từ lạ bắt đầu bằng chữ N.",
    keywords: ["arrive"]
  },
  {
    id: 15,
    level: 2,
    title: "Bài 15: Nối âm trong Cụm động từ (Phrasal Verbs)",
    text: "We need to pick it up and look at all the details.",
    vi: "Chúng ta cần nhặt nó lên và xem xét tất cả các chi tiết.",
    acousticRule: "pick_it_up (/pɪ-kɪ-tʌp/), look_at_all (/lʊ-kə-tɔːl/).",
    tip: "Đại từ 'it' nằm giữa cụm động từ luôn bị nối âm hai đầu và đọc rất nhanh.",
    keywords: ["pick up", "details"]
  },
  {
    id: 16,
    level: 2,
    title: "Bài 16: Nối âm thì Hiện tại hoàn thành",
    text: "Many companies have invested heavily in renewable energy sources.",
    vi: "Nhiều công ty đã đầu tư mạnh vào các nguồn năng lượng tái tạo.",
    acousticRule: "have_invested (/hə-vɪnˈves.tɪd/), heavily_in (/ˈhev.ɪ.li-jɪn/), renewable_energy.",
    tip: "Chú ý trạng từ 'heavily' bổ nghĩa cho 'invested'.",
    keywords: ["invest", "renewable"]
  },
  {
    id: 17,
    level: 2,
    title: "Bài 17: Đồng hóa âm /d/ + /j/ thành /dʒ/",
    text: "Did you check out the new exhibition at the museum?",
    vi: "Bạn đã đi xem triển lãm mới ở bảo tàng chưa?",
    acousticRule: "Âm /d/ cuối 'Did' gặp âm /j/ đầu 'you' biến đổi thành /dʒ/: Did_you -> /ˈdɪdʒ.uː/.",
    tip: "Hiện tượng đồng hóa âm (Assimilation) xảy ra cực nhiều trong hội thoại tự nhiên.",
    keywords: ["exhibition", "museum"]
  },
  {
    id: 18,
    level: 2,
    title: "Bài 18: Cụm danh từ ghép & Âm cuối số nhiều",
    text: "Students should develop critical thinking skills at an early age.",
    vi: "Học sinh nên phát triển kỹ năng tư duy phản biện từ lứa tuổi sớm.",
    acousticRule: "at_an_early_age (/ə-tə-ˈnɜː.li-jeɪdʒ/).",
    tip: "Cụm từ 'critical thinking skills' là từ khóa kinh điển chủ đề Giáo dục.",
    keywords: ["critical thinking"]
  },
  {
    id: 19,
    level: 2,
    title: "Bài 19: Nối âm giới từ 'on' và tính từ sở hữu 'our'",
    text: "All the information is available on our university website.",
    vi: "Toàn bộ thông tin đều có sẵn trên trang web trường đại học của chúng tôi.",
    acousticRule: "information_is_available_on_our đọc liền mạch thành một dải sóng âm.",
    tip: "Nhớ rằng 'information' là danh từ không đếm được, không bao giờ có 's'.",
    keywords: ["available"]
  },
  {
    id: 20,
    level: 2,
    title: "Bài 20: Nối âm trong câu Bị động mô tả Bản đồ",
    text: "The old warehouse was demolished to make way for an apartment block.",
    vi: "Nhà kho cũ đã bị phá dỡ để nhường chỗ cho một tòa chung cư.",
    acousticRule: "for_an_apartment (/fə-rə-nəˈpɑːt.mənt/) nối âm /r/ liên kết (Linking R).",
    tip: "Cụm 'was demolished to make way for' là mẫu câu vàng cho cả Listening Map và Writing Task 1.",
    keywords: ["demolish", "warehouse"]
  },

  // =========================================================================
  // CẤP 3 (BÀI 21 - 30): DẠNG YẾU (WEAK FORMS) & NUỐT ÂM (ELISION)
  // =========================================================================
  {
    id: 21,
    level: 3,
    title: "Bài 21: Nuốt âm /t/ và /d/ đứng giữa hai phụ âm",
    text: "The next train to London leaves from platform nine.",
    vi: "Chuyến tàu tiếp theo đi London rời từ sân ga số 9.",
    acousticRule: "Âm /t/ ở cuối 'next' bị nuốt hoàn toàn trước âm /t/ của 'train': next train -> /neks treɪn/.",
    tip: "Khi âm /t/ hoặc /d/ bị kẹp giữa hai phụ âm khác, người bản xứ sẽ lược bỏ nó để tăng tốc độ nói.",
    keywords: ["platform"]
  },
  {
    id: 22,
    level: 3,
    title: "Bài 22: Dạng yếu của giới từ 'of', 'for', 'to'",
    text: "A cup of coffee is essential for most people to start the day.",
    vi: "Một tách cà phê là thiết yếu để hầu hết mọi người bắt đầu ngày mới.",
    acousticRule: "of -> /əv/ (hoặc /ə/), for -> /fə/, to -> /tə/. Chỉ các từ mang nghĩa (content words) mới được nhấn trọng âm.",
    tip: "Não chỉ cần bắt các từ được nhấn giọng: CUP - COFFEE - ESSENTIAL - MOST PEOPLE - START - DAY.",
    keywords: ["essential"]
  },
  {
    id: 23,
    level: 3,
    title: "Bài 23: Dạng yếu của động từ khuyết thiếu 'can' (/kən/)",
    text: "You can submit the report online, or you can bring it to the desk.",
    vi: "Bạn có thể nộp báo cáo trực tuyến, hoặc bạn có thể mang nó tới quầy.",
    acousticRule: "'can' ở câu khẳng định đọc lướt cực nhẹ là /kən/, khác hẳn với 'can't' (/kɑːnt/) đọc rõ và kéo dài.",
    tip: "Phân biệt 'can' và 'can't' dựa vào trường độ nguyên âm và trọng âm của câu.",
    keywords: ["submit"]
  },
  {
    id: 24,
    level: 3,
    title: "Bài 24: Dạng yếu của trợ động từ 'has been' (/həz bɪn/)",
    text: "Air quality in major cities has been deteriorating over the past decade.",
    vi: "Chất lượng không khí ở các thành phố lớn đã suy thoái suốt thập kỷ qua.",
    acousticRule: "'has been' đọc lướt thành /həz bɪn/, trọng âm dồn vào 'deteriorating' và 'decade'.",
    tip: "Luyện nghe quen các từ học thuật dài 5–6 âm tiết như 'de-TE-ri-o-ra-ting'.",
    keywords: ["deteriorate", "decade"]
  },
  {
    id: 25,
    level: 3,
    title: "Bài 25: Dạng yếu của liên từ 'and' (/ən/)",
    text: "Both science and mathematics require logical thinking and patience.",
    vi: "Cả khoa học và toán học đều đòi hỏi tư duy logic và sự kiên nhẫn.",
    acousticRule: "Liên từ 'and' bị rút gọn thành /ən/ (bỏ âm /d/): science_and -> /ˈsaɪ.ən-sən/.",
    tip: "Đừng cố nghe âm /d/ trong từ 'and' khi nói ở tốc độ tự nhiên.",
    keywords: ["patience"]
  },
  {
    id: 26,
    level: 3,
    title: "Bài 26: Dạng yếu của liên từ 'that' (/ðət/)",
    text: "Empirical evidence suggests that sleep deprivation impairs memory.",
    vi: "Bằng chứng thực nghiệm cho thấy thiếu ngủ làm suy giảm trí nhớ.",
    acousticRule: "'that' khi làm liên từ nối mệnh đề luôn đọc yếu là /ðət/, không đọc là /ðæt/.",
    tip: "Từ vựng đắt giá cho Writing & Reading: 'empirical evidence', 'sleep deprivation'.",
    keywords: ["empirical", "deprivation"]
  },
  {
    id: 27,
    level: 3,
    title: "Bài 27: Nuốt âm /t/ trong 'must' trước phụ âm",
    text: "Strict regulations must be introduced to reduce industrial pollution.",
    vi: "Các quy định nghiêm ngặt phải được ban hành để giảm ô nhiễm công nghiệp.",
    acousticRule: "Âm /t/ cuối 'must' nuốt trước /b/ của 'be': must be -> /mʌs biː/.",
    tip: "Cấu trúc bị động 'must be + V3' xuất hiện rất nhiều trong bài giảng Section 4.",
    keywords: ["regulation", "pollution"]
  },
  {
    id: 28,
    level: 3,
    title: "Bài 28: Trọng âm tương phản với 'Whereas'",
    text: "Solar energy is completely clean, whereas coal produces harmful emissions.",
    vi: "Năng lượng mặt trời hoàn toàn sạch, trong khi than đá tạo ra khí thải độc hại.",
    acousticRule: "Người nói nhấn cao giọng ở hai cặp từ đối lập: SOLAR / CLEAN vs COAL / HARMFUL.",
    tip: "Trọng âm tương phản giúp bạn định vị ngay đáp án trong các câu hỏi so sánh.",
    keywords: ["whereas", "emission"]
  },
  {
    id: 29,
    level: 3,
    title: "Bài 29: Câu điều kiện tốc độ tự nhiên",
    text: "Unless immediate action is taken, marine ecosystems will suffer.",
    vi: "Trừ khi hành động ngay lập tức được thực hiện, các hệ sinh thái biển sẽ chịu tổn hại.",
    acousticRule: "Nối âm: Unless_immediate (/ənˈles_ɪˈmiː.di.ət/), action_is (/ˈæk.ʃə-nɪz/).",
    tip: "Cụm từ cố định 'take immediate action' (hành động ngay lập tức).",
    keywords: ["ecosystem"]
  },
  {
    id: 30,
    level: 3,
    title: "Bài 30: Nhịp điệu câu học thuật (Sentence Stress)",
    text: "The government should allocate more funding to public healthcare systems.",
    vi: "Chính phủ nên phân bổ thêm ngân sách cho các hệ thống y tế công cộng.",
    acousticRule: "Các từ chức năng (The, should, to) đọc lướt; từ mang thông tin (government, allocate, funding, healthcare) đọc rõ.",
    tip: "Động từ 'allocate' đi kèm giới từ 'to' (allocate funding to...).",
    keywords: ["allocate", "healthcare"]
  },

  // =========================================================================
  // CẤP 4 (BÀI 31 - 38): IELTS LISTENING SECTION 1 & 2 (BẪY ĐỔI Ý & MAP)
  // =========================================================================
  {
    id: 31,
    level: 4,
    title: "Bài 31 (Sec 1): Đăng ký khóa học & Bẫy cấp độ",
    text: "Good morning, I would like to register for the intermediate photography course starting next Monday.",
    vi: "Chào buổi sáng, tôi muốn đăng ký khóa nhiếp ảnh trình độ trung cấp bắt đầu vào thứ Hai tới.",
    acousticRule: "Từ khóa chính xác nằm ở tính từ chỉ trình độ 'intermediate' (trung cấp) và mốc thời gian 'next Monday'.",
    tip: "Trong Section 1, đề bài thường liệt kê 3 cấp độ (beginner, intermediate, advanced) — hãy nghe kỹ người nói chọn mức nào.",
    keywords: ["register", "intermediate"]
  },
  {
    id: 32,
    level: 4,
    title: "Bài 32 (Sec 1): Phí thành viên & Quyền lợi đi kèm",
    text: "The annual membership fee is two hundred and forty pounds, which includes free access to the swimming pool.",
    vi: "Phí thành viên hằng năm là 240 bảng, bao gồm quyền sử dụng bể bơi miễn phí.",
    acousticRule: "Mệnh đề quan hệ ', which includes...' bổ sung thông tin quyền lợi quan trọng hay bị hỏi trong bảng Form.",
    tip: "Chú ý từ 'annual' (hằng năm) khác với 'monthly' (hằng tháng).",
    keywords: ["annual", "membership"]
  },
  {
    id: 33,
    level: 4,
    title: "Bài 33 (Sec 1): Bẫy đổi ý kinh điển với 'But'",
    text: "I originally wanted a single room overlooking the garden, but I think a twin room would be better.",
    vi: "Ban đầu tôi muốn một phòng đơn nhìn ra vườn, nhưng tôi nghĩ phòng đôi sẽ tốt hơn.",
    acousticRule: "Thông tin trước 'but' ('single room') là bẫy nhiễu; đáp án chính xác nằm ngay sau 'but' ('twin room').",
    tip: "Hễ nghe thấy 'originally / at first / used to', hãy chuẩn bị tinh thần bắt từ sửa đổi phía sau!",
    keywords: ["overlook"]
  },
  {
    id: 34,
    level: 4,
    title: "Bài 34 (Sec 1): Mô tả vị trí thuê nhà ngoại ô",
    text: "The apartment is located in a quiet suburb, just ten minutes' walk from the nearest underground station.",
    vi: "Căn hộ nằm ở một vùng ngoại ô yên tĩnh, chỉ cách ga tàu điện ngầm gần nhất 10 phút đi bộ.",
    acousticRule: "Cụm danh từ chỉ khoảng cách thời gian: 'ten minutes' walk'.",
    tip: "Từ đồng nghĩa hay gặp: 'underground station' = 'subway station' = 'tube station'.",
    keywords: ["suburb"]
  },
  {
    id: 35,
    level: 4,
    title: "Bài 35 (Sec 2): Chỉ đường trên Bản đồ (Map Labelling)",
    text: "Walk straight past the main reception, turn left at the cafeteria, and the lecture hall is directly opposite the library.",
    vi: "Đi thẳng qua quầy lễ tân chính, rẽ trái ở căng tin, và giảng đường nằm đối diện trực tiếp với thư viện.",
    acousticRule: "Chuỗi từ khóa định vị tọa độ: straight past -> turn left at -> directly opposite.",
    tip: "Khi làm bài Map, luôn đặt đầu bút tại điểm xuất phát (Main Entrance / Reception) và di chuyển theo từng động từ chỉ hướng.",
    keywords: ["reception", "opposite"]
  },
  {
    id: 36,
    level: 4,
    title: "Bài 36 (Sec 2): Hướng dẫn tham quan Bảo tàng",
    text: "Welcome to the National Science Museum; today we will explore three galleries featuring ancient inventions and space travel.",
    vi: "Chào mừng đến Bảo tàng Khoa học Quốc gia; hôm nay chúng ta sẽ khám phá 3 phòng trưng bày về các phát minh cổ đại và du hành vũ trụ.",
    acousticRule: "Rút gọn MĐQH 'featuring...' giới thiệu nội dung chi tiết của từng khu vực.",
    tip: "Nghe kỹ danh từ số nhiều: 'galleries', 'inventions'.",
    keywords: ["gallery", "invention"]
  },
  {
    id: 37,
    level: 4,
    title: "Bài 37 (Sec 2): Quy định khuôn viên & Paraphrase",
    text: "Visitors are reminded that bicycles must be parked outside the main gate and are not permitted inside the courtyard.",
    vi: "Khách tham quan được nhắc nhở rằng xe đạp phải đỗ bên ngoài cổng chính và không được phép đi vào sân trong.",
    acousticRule: "Cụm 'are not permitted' trong audio thường được paraphrase thành 'prohibited' hoặc 'banned' trên đề thi.",
    tip: "Luôn chú ý các câu bị động nhắc nhở quy định ('Visitors are reminded that...').",
    keywords: ["permit", "courtyard"]
  },
  {
    id: 38,
    level: 4,
    title: "Bài 38 (Sec 2): Lịch trình Tour sinh thái & 'Beforehand'",
    text: "Our eco-tour departs at seven fifteen sharp, so please gather in the hotel lobby ten minutes beforehand.",
    vi: "Chuyến du lịch sinh thái của chúng ta khởi hành lúc 7:15 đúng, vì vậy vui lòng tập trung tại sảnh khách sạn trước 10 phút.",
    acousticRule: "'seven fifteen sharp' = 7:15 đúng; 'ten minutes beforehand' = 7:05 (bẫy tính toán thời gian!).",
    tip: "Nếu câu hỏi hỏi giờ tập trung ở sảnh, đáp án là 7:05 chứ không phải 7:15!",
    keywords: ["depart", "beforehand"]
  },

  // =========================================================================
  // CẤP 5 (BÀI 39 - 45): IELTS LISTENING SECTION 3 & 4 (HỌC THUẬT & BÀI GIẢNG)
  // =========================================================================
  {
    id: 39,
    level: 5,
    title: "Bài 39 (Sec 3): Thảo luận dự án nghiên cứu khoa học",
    text: "Before conducting the final experiment, we need to verify all the variables and double-check our sample size.",
    vi: "Trước khi tiến hành thí nghiệm cuối cùng, chúng ta cần xác minh tất cả các biến số và kiểm tra lại cỡ mẫu.",
    acousticRule: "Từ vựng học thuật Part 3: conducting (/kənˈdʌk.tɪŋ/), verify (/ˈver.ɪ.faɪ/), variables (/ˈveə.ri.ə.bəlz/).",
    tip: "Collocation học thuật: 'conduct an experiment', 'sample size'.",
    keywords: ["conduct", "verify", "variable"]
  },
  {
    id: 40,
    level: 5,
    title: "Bài 40 (Sec 3): Phản hồi của giảng viên hướng dẫn",
    text: "Your literature review is comprehensive, though you should focus more on recent empirical studies from the last five years.",
    vi: "Phần tổng quan tài liệu của bạn rất toàn diện, tuy nhiên bạn nên tập trung hơn vào các nghiên cứu thực nghiệm trong 5 năm gần đây.",
    acousticRule: "Từ nối nhượng bộ 'though' đứng giữa câu báo hiệu lời khuyên/yêu cầu chỉnh sửa của giảng viên.",
    tip: "Trong Section 3, ý kiến đóng góp của giảng viên (Tutor) thường là đáp án cho câu hỏi trắc nghiệm.",
    keywords: ["comprehensive", "empirical"]
  },
  {
    id: 41,
    level: 5,
    title: "Bài 41 (Sec 4): Bài giảng Nông nghiệp hữu cơ (Complete IELTS U2)",
    text: "Organic farming avoids synthetic pesticides and relies instead on crop rotation and natural fertilizers to maintain soil fertility.",
    vi: "Nông nghiệp hữu cơ tránh sử dụng thuốc trừ sâu tổng hợp và thay vào đó dựa vào luân canh cây trồng cùng phân bón tự nhiên để duy trì độ phì nhiêu của đất.",
    acousticRule: "Cặp đối lập: 'avoids [X] and relies instead on [Y]' -> bắt chính xác phương pháp thay thế.",
    tip: "Thuật ngữ chuyên ngành: 'synthetic pesticides', 'crop rotation', 'soil fertility'.",
    keywords: ["synthetic", "pesticide", "fertilizer"]
  },
  {
    id: 42,
    level: 5,
    title: "Bài 42 (Sec 4): Bài giảng Ngôn ngữ học (Complete IELTS U3)",
    text: "Linguists have observed that young children acquire complex grammatical rules effortlessly through daily social interaction.",
    vi: "Các nhà ngôn ngữ học quan sát thấy rằng trẻ nhỏ tiếp thu các quy tắc ngữ pháp phức tạp một cách nhẹ nhàng thông qua tương tác xã hội hằng ngày.",
    acousticRule: "Trạng từ 'effortlessly' và cụm giới từ 'through daily social interaction' giải thích cơ chế tiếp thu.",
    tip: "Từ khóa Paraphrase: 'without formal instruction' = 'through daily social interaction'.",
    keywords: ["acquire", "effortlessly"]
  },
  {
    id: 43,
    level: 5,
    title: "Bài 43 (Sec 4): Bài giảng Năng lượng mặt trời (Complete IELTS U5)",
    text: "Concentrated solar power plants use thousands of mirrors to focus sunlight onto a central receiver, generating high-temperature steam.",
    vi: "Các nhà máy điện mặt trời tập trung sử dụng hàng nghìn tấm gương để hội tụ ánh sáng mặt trời vào bộ thu trung tâm, tạo ra hơi nước nhiệt độ cao.",
    acousticRule: "Mệnh đề phân từ ', generating...' mô tả kết quả của bước kỹ thuật phía trước.",
    tip: "Rất hay xuất hiện trong dạng hoàn thành sơ đồ kỹ thuật (Diagram Labelling) ở Section 4.",
    keywords: ["generate", "receiver"]
  },
  {
    id: 44,
    level: 5,
    title: "Bài 44 (Sec 4): Bài giảng Quy hoạch Đô thị bền vững",
    text: "To combat urban sprawl, modern city planners are prioritizing high-density housing near reliable public transport hubs.",
    vi: "Để chống lại sự mở rộng đô thị thiếu kiểm soát, các nhà quy hoạch đô thị hiện đại đang ưu tiên nhà ở mật độ cao gần các đầu mối giao thông công cộng đáng tin cậy.",
    acousticRule: "Cụm mục đích đầu câu 'To combat...' giới thiệu giải pháp trọng tâm của bài giảng.",
    tip: "Từ vựng IELTS 6.5+: 'urban sprawl', 'prioritize', 'high-density'.",
    keywords: ["sprawl", "prioritize", "density"]
  },
  {
    id: 45,
    level: 5,
    title: "Bài 45 (Sec 4): Bài giảng Khảo cổ học & Giao thương cổ đại",
    text: "Archaeological evidence suggests that ancient civilizations traded precious metals across vast maritime distances.",
    vi: "Bằng chứng khảo cổ cho thấy các nền văn minh cổ đại đã giao thương kim loại quý qua những khoảng cách đường biển rộng lớn.",
    acousticRule: "Luyện nghe từ học thuật đa âm tiết: ar-chae-o-LO-gi-cal, ci-vi-li-ZA-tions, MA-ri-time.",
    tip: "Chúc mừng bạn đã chạm mốc bài Dictation số 45 — sẵn sàng bước vào giải đề Cambridge 15–20!",
    keywords: ["civilization", "maritime"]
  }
];

// =========================================================================
// MINI IELTS LISTENING SECTION 1-4 COMPREHENSION DRILLS (TRAP ANALYSIS)
// =========================================================================
window.LISTENING_COMPREHENSION_DRILLS = [
  {
    id: "ld_mcq_1",
    section: "Section 1 • Accommodation Enquiry",
    title: "Hội thoại Thuê phòng Ký túc xá & Chi phí",
    transcript: "Good afternoon, Student Housing Office. Hi, I'm calling about the shared flat on Station Road advertised at 480 pounds a month. Oh, I'm afraid that one was taken this morning. However, we do have a studio apartment available on Park Avenue for 520 pounds. Does that include bills? Water and internet are included, though electricity is billed separately. Great, can I book a viewing for Thursday at 2 pm? Let me check... Thursday afternoon is fully booked, how about Friday at 10:30 am? That works perfectly for me.",
    questions: [
      {
        q: "1. What is the monthly rent for the available studio apartment?",
        options: ["£480", "£520", "£500"],
        ans: "£520",
        exp: "Căn £480 trên Station Road đã có người thuê ('taken this morning'); căn còn trống trên Park Avenue giá £520."
      },
      {
        q: "2. Which utility bill is NOT included in the rent?",
        options: ["Water", "Internet", "Electricity"],
        ans: "Electricity",
        exp: "'Water and internet are included, though electricity is billed separately.'"
      },
      {
        q: "3. When will the student view the apartment?",
        options: ["Thursday at 2:00 pm", "Friday at 10:30 am", "Friday at 2:00 pm"],
        ans: "Friday at 10:30 am",
        exp: "Chiều thứ Năm đã kín lịch ('fully booked'), hai bên chốt lịch vào 'Friday at 10:30 am'."
      }
    ]
  },
  {
    id: "ld_mcq_2",
    section: "Section 3 • Academic Tutorial",
    title: "Thảo luận Dự án Nghiên cứu Năng lượng Tái tạo",
    transcript: "Tutor: So, Leo and Maya, how is your group project on offshore wind turbines progressing? Leo: Well, we've finished collecting the historical output data from the North Sea. Maya: Yes, but when we analyzed the maintenance costs, we realized our initial budget estimate was far too low. Tutor: That's a common oversight. Instead of expanding the scope to cover three countries, I strongly advise narrowing your focus to just Denmark and the UK. Leo: Good idea, that will allow us to conduct a much deeper statistical comparison before next month's deadline.",
    questions: [
      {
        q: "1. What problem did Leo and Maya discover during their analysis?",
        options: ["Missing historical data", "Underestimated maintenance costs", "Broken wind turbines"],
        ans: "Underestimated maintenance costs",
        exp: "Maya nói: 'realized our initial budget estimate was far too low' (ước tính chi phí bảo trì ban đầu quá thấp)."
      },
      {
        q: "2. What does the tutor recommend the students do?",
        options: ["Include three countries", "Focus only on Denmark and the UK", "Extend the submission deadline"],
        ans: "Focus only on Denmark and the UK",
        exp: "Giảng viên khuyên: 'narrowing your focus to just Denmark and the UK'."
      },
      {
        q: "3. What benefit does Leo mention about the tutor's suggestion?",
        options: ["It reduces travel expenses", "It enables deeper statistical comparison", "It eliminates the need for data"],
        ans: "It enables deeper statistical comparison",
        exp: "Leo nói: 'allow us to conduct a much deeper statistical comparison'."
      }
    ]
  },
  {
    id: "ld_mcq_3",
    section: "Section 4 • Environmental Science Lecture",
    title: "Bài giảng: Tác động của Vi nhựa đến Hệ sinh thái Biển",
    transcript: "Today's lecture examines the proliferation of microplastics in marine environments. Defined as plastic fragments smaller than five millimeters in diameter, microplastics originate from two main sources: the breakdown of larger plastic debris and microbeads used in industrial abrasives. Recent marine surveys indicate that filter-feeding organisms, such as mussels and oysters, inadvertently ingest these particles. Consequently, toxic chemical additives accumulate up the food chain, posing potential long-term risks to human nutrition and coastal economies.",
    questions: [
      {
        q: "1. How are microplastics defined in the lecture?",
        options: ["Fragments larger than 5 mm", "Fragments smaller than 5 mm", "Only industrial microbeads"],
        ans: "Fragments smaller than 5 mm",
        exp: "'Defined as plastic fragments smaller than five millimeters in diameter'."
      },
      {
        q: "2. Which marine creatures are given as examples of filter-feeding organisms?",
        options: ["Sharks and whales", "Mussels and oysters", "Tuna and salmon"],
        ans: "Mussels and oysters",
        exp: "'filter-feeding organisms, such as mussels and oysters'."
      },
      {
        q: "3. According to the lecturer, what happens as a result of ingestion?",
        options: ["Plastics dissolve harmlessly", "Toxic chemicals accumulate up the food chain", "Ocean temperatures drop"],
        ans: "Toxic chemicals accumulate up the food chain",
        exp: "'Consequently, toxic chemical additives accumulate up the food chain'."
      }
    ]
  }
];
