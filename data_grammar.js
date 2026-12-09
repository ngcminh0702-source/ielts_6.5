/**
 * ============================================================================
 * IELTS 6.5 COMMAND CENTER — DATA MODULE: GRAMMAR (18 CHUYÊN ĐỀ BAN A)
 * Repo: ngcminh0702-source/ielts_6.5
 * ============================================================================
 * Nguồn biên soạn: Essential Grammar in Use, English Grammar in Use,
 * Advanced Grammar in Use (NotebookLM: Tài liệu IELTS).
 * Thiết kế theo tư duy Toán - Lý - Hóa: Công thức hóa vị trí, loại trừ biến số,
 * và bẫy sai kinh điển trong IELTS Listening, Reading, Writing, Speaking.
 */

window.GRAMMAR_PLAYBOOK_BAN_A = [
  {
    step: "Bước 1: Khoanh vùng Khung xương (5 giây)",
    title: "Tìm Động từ chính (Main Verb) & Chủ ngữ (Subject)",
    desc: "Xem câu như một phương trình đại số: S + V_chính + O + M. Gạch bỏ toàn bộ cụm giới từ (in/of/with/for + N) và mệnh đề phụ chen giữa để nhìn thẳng vào mối quan hệ giữa Chủ ngữ gốc và Động từ chính."
  },
  {
    step: "Bước 2: Khóa Biến số Từ loại (5 giây)",
    title: "Xét vị trí trước & sau ô trống (N / V / Adj / Adv)",
    desc: "Không dịch nghĩa vội! Nhìn từ đứng ngay trước và ngay sau ô trống: Sau mạo từ/tính từ là Danh từ; trước Danh từ là Tính từ; bổ nghĩa cho Động từ thường/Tính từ là Trạng từ."
  },
  {
    step: "Bước 3: Chiếu Trục Thời gian & Thể (5 giây)",
    title: "Xác định Mốc thời gian (t < 0, t = 0, t > 0) & Chủ động/Bị động",
    desc: "Kiểm tra dấu hiệu thời gian (in 2010 -> V2; since/over the past decade -> have V3; by + quá khứ -> had V3). Sau đó xét Chủ ngữ tự thực hiện hành động (Chủ động) hay chịu tác động (Bị động: Be + V3)."
  },
  {
    step: "Bước 4: Chốt điểm & Ghi Sổ lỗi (Error Log)",
    title: "Đạt ≥ 8/10 mới mở khóa chuyên đề tiếp theo",
    desc: "Mỗi câu làm sai sẽ tự động lưu vào Sổ tay Câu sai để bạn luyện lại. Khi làm Writing/Speaking, chủ động chèn ít nhất 2 công thức từ chuyên đề vừa học vào bài."
  }
];

window.GRAMMAR_18_DATA = [
  {
    id: "g1",
    num: 1,
    badge: "Tuần 1 • Nền tảng",
    title: "Từ loại & Cấu trúc câu chuẩn (S-V-O-C-A)",
    banAMethod: "Đặt ẩn số X tại vị trí trống. Xét hàm lân cận (từ đứng ngay trước và ngay sau X) để xác định nghiệm từ loại: Det + [Adv] + [Adj] + N; Linking Verb + [Adj]; V_thường + [Adv].",
    summary: "Mọi câu tiếng Anh chuẩn đều tuân theo cấu trúc hàm vị trí: Chủ ngữ (N/Cụm N) + Động từ chia thì (V) + Tân ngữ/Bổ ngữ + Trạng ngữ. Xác định chính xác từ loại giúp loại bỏ 80% lỗi viết câu cụt hoặc sai dạng từ trong IELTS.",
    formulas: [
      { name: "Cụm Danh từ chuẩn (Noun Phrase)", eq: "Det (a/an/the/this/my) + Adv + Adj + Noun", note: "Tính từ đứng TRƯỚC danh từ; trạng từ đứng TRƯỚC tính từ (VD: an extremely effective policy)." },
      { name: "Động từ nối (Linking Verbs)", eq: "S + be / become / seem / remain / stay / look + Adj", note: "Sau linking verb bắt buộc dùng Tính từ (remain stable), KHÔNG dùng trạng từ (remain stably -> SAI)." },
      { name: "Trật tự Tính từ & Trạng ngữ", eq: "OSASCOMP + Noun  |  S + V + O + Place (Nơi chốn) + Time (Thời gian)", note: "Nơi chốn luôn đứng trước thời gian (arrived at the airport at 7 AM)." }
    ],
    ieltsTip: "Trong bài điền từ Reading/Listening (Gap-Fill), luôn xác định trước loại từ cần điền (N, V, Adj hay Adv) trước khi quét tìm từ khóa trong bài.",
    traps: [
      "Viết câu có 2 động từ chia thì đứng cạnh nhau mà thiếu liên từ hoặc đại từ quan hệ.",
      "Nhầm các tính từ tận cùng bằng -ly (friendly, likely, costly, timely, elderly) là trạng từ."
    ],
    questions: [
      { type: "mcq", q: "The number of international tourists remained ______ throughout the winter.", options: ["stably", "stable", "stability", "stabilize"], ans: "stable", exp: "Sau linking verb 'remain' bắt buộc dùng Tính từ -> stable." },
      { type: "mcq", q: "Companies need an ______ strategy to reduce single-use plastic waste.", options: ["effect", "effectively", "effective", "effectiveness"], ans: "effective", exp: "Giữa mạo từ 'an' và danh từ 'strategy' cần một Tính từ -> effective." },
      { type: "mcq", q: "The automated system operates much more ______ than the previous version.", options: ["efficient", "efficiency", "efficiently", "inefficient"], ans: "efficiently", exp: "Bổ nghĩa cho động từ thường 'operates' cần Trạng từ -> efficiently." },
      { type: "mcq", q: "Rapid ______ has caused severe traffic congestion in developing cities.", options: ["urbanize", "urban", "urbanization", "urbanized"], ans: "urbanization", exp: "Sau tính từ 'Rapid' đóng vai trò làm chủ ngữ cần Danh từ -> urbanization." },
      { type: "mcq", q: "She purchased a ______ suitcase before her flight to London.", options: ["black large leather", "large black leather", "leather large black", "large leather black"], ans: "large black leather", exp: "Quy tắc OSASCOMP: Kích cỡ (large) -> Màu sắc (black) -> Chất liệu (leather)." },
      { type: "fill", q: "Điền dạng đúng của từ: Air pollution has increased ______ (dramatic) over the last decade.", ans: "dramatically", exp: "Bổ nghĩa cho động từ 'increased' cần Trạng từ -> dramatically." },
      { type: "fill", q: "Điền dạng đúng của từ: Sustainable economic ______ (grow) is a top priority for many nations.", ans: "growth", exp: "Sau cụm tính từ 'Sustainable economic' cần Danh từ -> growth." },
      { type: "fill", q: "Điền dạng đúng của từ: This new tax policy is ______ (like) to benefit low-income households.", ans: "likely", exp: "Cấu trúc cố định 'be likely to V' (có khả năng làm gì) -> likely." },
      { type: "fill", q: "Điền giới từ đúng (Place + Time): Our flight arrived ______ Heathrow Airport ______ 6:30 AM. (gõ 2 giới từ cách nhau dấu cách)", ans: "at at", exp: "arrive at + địa điểm cụ thể (airport), at + giờ (6:30 AM) -> at at." },
      { type: "fill", q: "Điền dạng đúng của từ: Public transportation must be ______ (rely) and affordable for commuters.", ans: "reliable", exp: "Sau 'be' và song song với tính từ 'affordable' cần Tính từ -> reliable." }
    ]
  },
  {
    id: "g2",
    num: 2,
    badge: "Tuần 1 • Nền tảng",
    title: "Hệ thống 12 Thì & 6 Thì trọng tâm IELTS",
    banAMethod: "Vẽ trục số thời gian t: Quá khứ (t < 0), Hiện tại (t = 0), Tương lai (t > 0). Nếu biến cố bắt đầu ở t < 0 và kết thúc hẳn tại t < 0 -> Quá khứ đơn. Nếu kéo dài từ t < 0 chạm tới t = 0 -> Hiện tại hoàn thành.",
    summary: "95% câu hỏi và bài viết IELTS xoay quanh 6 thì cốt lõi: Hiện tại đơn, Hiện tại tiếp diễn, Hiện tại hoàn thành, Quá khứ đơn, Quá khứ hoàn thành và Tương lai đơn. Nắm chắc trục thời gian giúp không bao giờ chia sai thì khi mô tả biểu đồ Task 1.",
    formulas: [
      { name: "Hiện tại đơn vs Hiện tại tiếp diễn", eq: "S + V(s/es) [sự thật / biểu đồ tĩnh]  ≠  S + am/is/are + V-ing [đang xảy ra tại t = 0]", note: "Động từ trạng thái (know, believe, belong, consist, understand) KHÔNG chia tiếp diễn." },
      { name: "Quá khứ đơn vs Hiện tại hoàn thành", eq: "S + V2/ed [mốc t < 0 xác định]  ≠  S + have/has + V3/ed [t₀ -> hiện tại]", note: "Có 'in 2010, yesterday, ago' -> V2/ed. Có 'since, for, over the past decade' -> have/has V3." },
      { name: "Quá khứ hoàn thành (Cực hay dùng Task 1)", eq: "By + [năm quá khứ], S + had + V3/ed", note: "VD: By 2015, the proportion of solar energy had doubled." }
    ],
    ieltsTip: "Trong Writing Task 1, nếu biểu đồ không có năm -> dùng Hiện tại đơn. Nếu biểu đồ có năm quá khứ -> dùng Quá khứ đơn. Nếu có dự báo tương lai (2030) -> dùng 'is projected/expected to V'.",
    traps: [
      "Dùng Hiện tại hoàn thành đi kèm mốc quá khứ cụ thể (has risen in 2018 -> SAI).",
      "Chia thì tiếp diễn cho nhóm động từ trạng thái (I am not understanding -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "Over the past two decades, global average temperatures ______ significantly.", options: ["rose", "have risen", "rise", "had risen"], ans: "have risen", exp: "'Over the past two decades' là khoảng thời gian kéo dài từ quá khứ đến hiện tại -> Hiện tại hoàn thành." },
      { type: "mcq", q: "By 2015, the city's total population ______ five million inhabitants.", options: ["reached", "has reached", "had reached", "reaches"], ans: "had reached", exp: "'By + mốc thời gian quá khứ' -> Quá khứ hoàn thành (had reached)." },
      { type: "mcq", q: "In 1995, coal ______ for nearly half of the country's electricity generation.", options: ["accounted", "has accounted", "accounts", "was accounting"], ans: "accounted", exp: "Mốc quá khứ xác định 'In 1995' -> Quá khứ đơn." },
      { type: "mcq", q: "Pure water ______ at 100 degrees Celsius under standard atmospheric pressure.", options: ["is boiling", "boils", "boiled", "has boiled"], ans: "boils", exp: "Chân lý / quy luật vật lý -> Hiện tại đơn." },
      { type: "mcq", q: "I apologize, I ______ what this technical term means.", options: ["am not understanding", "don't understand", "not understand", "wasn't understanding"], ans: "don't understand", exp: "'Understand' là động từ trạng thái (state verb) nên không chia tiếp diễn." },
      { type: "fill", q: "Chia thì đúng: Look! The water ______ (boil). Could you turn off the stove?", ans: "is boiling", exp: "'Look!' báo hiệu hành động đang diễn ra ngay lúc nói -> is boiling." },
      { type: "fill", q: "Chia thì đúng: When Sarah arrived at the conference, the keynote speaker ______ (already / finish).", ans: "had already finished", exp: "Hành động xảy ra hoàn tất trước một hành động quá khứ khác -> Quá khứ hoàn thành." },
      { type: "fill", q: "Chia thì đúng: Dr. Minh ______ (work) at this research institute since he graduated in 2026.", ans: "has worked", exp: "Mệnh đề 'since + quá khứ đơn' -> mệnh đề chính chia Hiện tại hoàn thành (has worked)." },
      { type: "fill", q: "Chia thì đúng: While I ______ (walk) to the laboratory yesterday, I met my former professor.", ans: "was walking", exp: "Hành động đang diễn ra trong quá khứ thì có hành động khác xen vào -> was walking." },
      { type: "fill", q: "Chia thì đúng: By the time we arrive at the station, the train ______ (already / leave).", ans: "will already have left", exp: "Hoàn thành trước một thời điểm trong tương lai -> Tương lai hoàn thành (will already have left)." }
    ]
  },
  {
    id: "g3",
    num: 3,
    badge: "Tuần 1 • Nền tảng",
    title: "Sự hòa hợp Chủ ngữ - Động từ (S-V Agreement)",
    banAMethod: "Rút gọn biểu thức chủ ngữ bằng cách gạch bỏ toàn bộ cụm giới từ (of / with / in / along with + N₂). Chỉ giữ lại Danh từ hạt nhân N₁ để nhân tử hóa số ít hay số nhiều cho động từ.",
    summary: "Động từ bắt buộc phải khớp số lượng (số ít hay số nhiều) với Danh từ trung tâm của Chủ ngữ, tuyệt đối không chia theo các danh từ phụ đứng chen giữa.",
    formulas: [
      { name: "Cụm N₁ + Giới từ + N₂", eq: "[N₁] + of / with / in / together with + N₂  ==>  V chia theo N₁", note: "VD: The quality (N₁) of these products (N₂) IS high." },
      { name: "The number of vs A number of", eq: "The number of + N(s) + V(số ít)  |  A number of + N(s) + V(số nhiều)", note: "The number of = Con số (ít); A number of = Nhiều (nhiều)." },
      { name: "V-ing / Đại từ bất định / Danh từ không đếm được", eq: "[V-ing / Everyone / Each / Neither of / Equipment / News] + V(số ít)", note: "Khoảng thời gian, tiền bạc, khoảng cách luôn tính là 1 đơn vị số ít." }
    ],
    ieltsTip: "Trong Writing Task 2, học viên thường dùng chủ ngữ là cụm V-ing dài (VD: 'Building more highways and expanding roads...'). Hãy nhớ cụm V-ing luôn chia động từ số ít.",
    traps: [
      "Chia động từ theo danh từ đứng sát nó thay vì danh từ hạt nhân đứng đầu cụm.",
      "Nhầm các danh từ không đếm được (equipment, information, furniture, news, physics, economics) là số nhiều."
    ],
    questions: [
      { type: "mcq", q: "The number of students enrolling in STEM courses ______ increased sharply.", options: ["have", "has", "are", "were"], ans: "has", exp: "'The number of + N(s)' luôn chia động từ số ít -> has." },
      { type: "mcq", q: "A large number of local residents ______ opposed to the new highway project.", options: ["is", "are", "was", "has been"], ans: "are", exp: "'A number of + N(s)' (= Many) chia động từ số nhiều -> are." },
      { type: "mcq", q: "Playing video games for excessive hours ______ a negative impact on sleep quality.", options: ["have", "has", "are having", "were"], ans: "has", exp: "Chủ ngữ là danh động từ (V-ing) luôn chia số ít -> has." },
      { type: "mcq", q: "The testing equipment in the laboratory ______ completely outdated.", options: ["are", "were", "is", "have been"], ans: "is", exp: "'Equipment' là danh từ không đếm được -> chia số ít (is)." },
      { type: "mcq", q: "Neither the project manager nor the engineers ______ aware of the schedule change.", options: ["was", "is", "were", "has been"], ans: "were", exp: "Cấu trúc 'Neither A nor B', động từ chia theo chủ ngữ gần nhất B (engineers - số nhiều) -> were." },
      { type: "fill", q: "Chia động từ 'be' ở hiện tại: Physics ______ (be) my strongest subject in high school.", ans: "is", exp: "Tên môn học tận cùng bằng -ics luôn chia số ít -> is." },
      { type: "fill", q: "Chia động từ 'have' ở hiện tại: Every student in the seminar ______ (have) submitted the report.", ans: "has", exp: "'Every + N(số ít)' luôn chia động từ số ít -> has." },
      { type: "fill", q: "Chia động từ 'be' ở quá khứ: The news from the research team ______ (be) very encouraging yesterday.", ans: "was", exp: "'News' là danh từ không đếm được số ít -> was." },
      { type: "fill", q: "Chia động từ 'be' ở hiện tại: Five years ______ (be) a considerable period to complete a PhD.", ans: "is", exp: "Khoảng thời gian được xem là một đơn vị tổng thể số ít -> is." },
      { type: "fill", q: "Chia động từ 'believe' ở hiện tại: The police ______ (believe) that the cyberattack originated abroad.", ans: "believe", exp: "'Police' luôn là danh từ tập hợp số nhiều -> believe." }
    ]
  },
  {
    id: "g4",
    num: 4,
    badge: "Tuần 2 • Nền tảng",
    title: "Câu Bị động & Bị động khách quan (It is said that)",
    banAMethod: "Kiểm tra tính chất động từ: (1) Nếu là nội động từ (happen, occur, rise, fall) -> CẤM chia bị động. (2) Nếu là ngoại động từ -> Xét chủ ngữ S thực hiện hay nhận hành động. Bị động = Be (chia thì) + V3/ed.",
    summary: "Câu bị động giúp đưa đối tượng chịu tác động lên làm trọng tâm câu. Đây là cấu trúc bắt buộc trong Writing Task 1 (dạng Process & Maps) và giúp nâng tầm văn phong khách quan học thuật trong Task 2.",
    formulas: [
      { name: "Công thức Bị động chuẩn", eq: "S' + BE (chia đúng thì) + V3/ed + (by O)", note: "Hiện tại tiếp diễn bị động: am/is/are + being + V3/ed." },
      { name: "Bị động với Động từ khuyết thiếu", eq: "S' + should / must / can / could + BE + V3/ed", note: "VD: Stricter environmental laws must be enforced." },
      { name: "Bị động khách quan (Band 6.5–7.5)", eq: "It is believed / argued that + S + V  <=>  S + is believed + to V / to have V3", note: "Dùng để thay thế câu văn nói 'Many people think that...' trong Task 2." }
    ],
    ieltsTip: "Trong bài Writing Task 1 dạng Quy trình sản xuất (Process), 90% câu mô tả phải dùng thì Hiện tại đơn bị động (are harvested, is heated, are packaged).",
    traps: [
      "Chia bị động cho nội động từ (was occurred, was happened, was increased -> SAI TUYỆT ĐỐI).",
      "Quên 'being' trong bị động tiếp diễn (A bridge is building -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "After harvesting, the raw coffee beans ______ in the sun for two weeks.", options: ["dry", "are dried", "dried", "are drying"], ans: "are dried", exp: "Hạt cà phê được phơi khô (quy trình sản xuất) -> Hiện tại đơn bị động: are dried." },
      { type: "mcq", q: "More government funding should ______ to rural healthcare facilities.", options: ["allocate", "be allocating", "be allocated", "allocated"], ans: "be allocated", exp: "Bị động khuyết thiếu: should + be + V3 -> be allocated." },
      { type: "mcq", q: "A major technical failure ______ at the power plant yesterday morning.", options: ["was occurred", "occurred", "was happened", "is occurred"], ans: "occurred", exp: "'Occur' là nội động từ, không bao giờ chia bị động -> occurred." },
      { type: "mcq", q: "A new high-speed railway line ______ between the two cities at the moment.", options: ["is building", "is being built", "has built", "was built"], ans: "is being built", exp: "'At the moment' + nghĩa bị động -> Hiện tại tiếp diễn bị động: is being built." },
      { type: "mcq", q: "The hackers are believed ______ access to the database last night.", options: ["to gain", "to have gained", "gaining", "gained"], ans: "to have gained", exp: "Hành động xâm nhập xảy ra trước thời điểm hiện tại ('are believed') -> to have + V3." },
      { type: "fill", q: "Chia bị động: This historic university building ______ (construct) over 120 years ago.", ans: "was constructed", exp: "Mốc quá khứ '120 years ago' + bị động -> was constructed." },
      { type: "fill", q: "Chia bị động: The laboratory looks spotless now. All instruments ______ (already / sterilize).", ans: "have already been sterilized", exp: "Hiện tại hoàn thành bị động (instruments số nhiều) -> have already been sterilized." },
      { type: "fill", q: "Viết lại dùng bị động khách quan: People say that he is a brilliant physicist. -> He is said ______ a brilliant physicist.", ans: "to be", exp: "S + is said + to V(nguyên thể) -> to be." },
      { type: "fill", q: "Chia bị động: Perishable dairy products must ______ (store) below 4 degrees Celsius.", ans: "be stored", exp: "must + be + V3 -> be stored." },
      { type: "fill", q: "Chia dạng đúng: Fortunately, nobody ______ (injure) in the chemical spill last night.", ans: "was injured", exp: "Nobody chia động từ số ít quá khứ bị động -> was injured." }
    ]
  },
  {
    id: "g5",
    num: 5,
    badge: "Tuần 2 • Nền tảng",
    title: "Danh động từ (V-ing) & Động từ nguyên mẫu (To-V)",
    banAMethod: "Phân tập hợp động từ thành 3 nhóm rạch ròi: Nhóm A (+ V-ing), Nhóm B (+ To-V), và Nhóm C (đổi nghĩa theo V-ing/To-V). Quy tắc bất biến: Sau MỌI giới từ (kể cả 'to' trong look forward to, contribute to) luôn là V-ing.",
    summary: "Khi hai động từ đi liền nhau trong một mệnh đề, động từ thứ hai bắt buộc phải biến đổi thành V-ing hoặc To-V tùy thuộc vào động từ chính hoặc giới từ đứng trước nó.",
    formulas: [
      { name: "Nhóm theo sau là V-ing", eq: "avoid / consider / suggest / enjoy / mind / risk / admit / deny + V-ing", note: "Sau TẤT CẢ giới từ (by, without, in, of, look forward to, contribute to, object to) + V-ing." },
      { name: "Nhóm theo sau là To-V", eq: "decide / afford / fail / manage / tend / refuse / promise / agree + to V", note: "Cấu trúc có tân ngữ: allow / encourage / enable / persuade + O + to V." },
      { name: "Nhóm đổi nghĩa (Remember / Stop / Try)", eq: "V-ing [việc đã làm / thử nghiệm]  ≠  To-V [nhiệm vụ cần làm / cố gắng]", note: "stop smoking (bỏ thuốc) ≠ stop to smoke (dừng lại để hút thuốc)." }
    ],
    ieltsTip: "Trong Writing Task 2, tuyệt đối không viết 'suggest people to do sth'. Hãy viết 'suggest doing sth' hoặc 'suggest that people (should) do sth'.",
    traps: [
      "Nhầm 'to' trong 'contribute to', 'lead to', 'be accustomed to', 'look forward to' là To-V (đây là giới từ -> phải cộng V-ing).",
      "Dùng 'to' sau 'make / let + O' (makes me to feel -> SAI, phải là makes me feel)."
    ],
    questions: [
      { type: "mcq", q: "Investing in solar power contributes to ______ greenhouse gas emissions.", options: ["reduce", "reducing", "reduced", "be reduced"], ans: "reducing", exp: "'to' trong cụm 'contribute to' là giới từ -> bắt buộc dùng V-ing (reducing)." },
      { type: "mcq", q: "Governments should encourage citizens ______ public transit instead of private cars.", options: ["use", "using", "to use", "used"], ans: "to use", exp: "Cấu trúc encourage + O + to V -> to use." },
      { type: "mcq", q: "Many young graduates cannot afford ______ an apartment in metropolitan areas.", options: ["buying", "buy", "to buy", "bought"], ans: "to buy", exp: "afford + to V -> to buy." },
      { type: "mcq", q: "I clearly remember ______ the lab door before going home yesterday.", options: ["lock", "to lock", "locking", "locked"], ans: "locking", exp: "Nhớ lại một việc đã làm trong quá khứ -> remember + V-ing." },
      { type: "mcq", q: "The company denied ______ toxic waste into the local river.", options: ["dump", "to dump", "dumping", "dumped"], ans: "dumping", exp: "deny + V-ing -> dumping." },
      { type: "fill", q: "Chia dạng đúng: You can expand your vocabulary by ______ (read) academic articles daily.", ans: "reading", exp: "Sau giới từ 'by' -> V-ing (reading)." },
      { type: "fill", q: "Chia dạng đúng: Please remember ______ (submit) your assignment before Friday.", ans: "to submit", exp: "Nhắc nhở nhiệm vụ cần phải làm -> remember + to V (to submit)." },
      { type: "fill", q: "Chia dạng đúng: The software isn't responding. Try ______ (restart) your browser.", ans: "restarting", exp: "Thử một giải pháp xem có hiệu quả không -> try + V-ing (restarting)." },
      { type: "fill", q: "Chia dạng đúng: Listening to classical music makes me ______ (focus) better.", ans: "focus", exp: "make + O + V(nguyên thể không to) -> focus." },
      { type: "fill", q: "Chia dạng đúng: We are looking forward to ______ (receive) your feedback.", ans: "receiving", exp: "look forward to + V-ing -> receiving." }
    ]
  },
  {
    id: "g6",
    num: 6,
    badge: "Tuần 2 • Nền tảng",
    title: "Động từ khuyết thiếu (Modals & Modal + have + V3)",
    banAMethod: "Phân trục suy luận theo độ chắc chắn (100% -> 50% -> 0%) và thời gian (Hiện tại: Modal + V; Quá khứ: Modal + have + V3). Đặc biệt tách bạch 'mustn't' (Cấm = 0%) với 'don't have to' (Không cần thiết).",
    summary: "Động từ khuyết thiếu giúp diễn đạt mức độ chắc chắn, nghĩa vụ và suy luận logic. Trong IELTS Writing Task 2, dùng may/might/could (Hedging) giúp lập luận khách quan, tránh khẳng định cực đoan.",
    formulas: [
      { name: "Suy luận logic (Hiện tại vs Quá khứ)", eq: "must be / can't be (hiện tại)  |  must have V3 / can't have V3 (quá khứ)", note: "must have V3 = chắc hẳn đã làm; can't have V3 = chắc chắn không thể đã làm." },
      { name: "Đánh giá / Tiếc nuối Quá khứ", eq: "should have V3 (lẽ ra nên làm)  |  needn't have V3 (lẽ ra không cần làm nhưng đã làm)", note: "Xuất hiện thường xuyên trong Listening Section 3 và Reading." },
      { name: "Cấm đoán vs Không cần thiết", eq: "mustn't = CẤM (Prohibited)  ≠  don't have to / needn't = KHÔNG CẦN THIẾT", note: "Hai cấu trúc này trái ngược hoàn toàn về logic nghĩa vụ." }
    ],
    ieltsTip: "Thay vì viết 'This will solve pollution' (quá tuyệt đối), hãy viết 'This could significantly alleviate pollution' để đạt điểm Task Response cao hơn.",
    traps: [
      "Dùng 'mustn't have V3' để suy đoán phủ định quá khứ (SAI -> phải dùng 'can't have V3' hoặc 'couldn't have V3').",
      "Nhầm 'mustn't' với 'don't have to'."
    ],
    questions: [
      { type: "mcq", q: "Laboratory staff ______ enter the sterile zone without protective gear; it is strictly forbidden.", options: ["don't have to", "mustn't", "needn't", "might not"], ans: "mustn't", exp: "Cấm đoán nghiêm ngặt -> mustn't." },
      { type: "mcq", q: "The online seminar is completely free, so students ______ pay any registration fee.", options: ["mustn't", "can't", "don't have to", "shouldn't"], ans: "don't have to", exp: "Không cần thiết phải trả phí -> don't have to." },
      { type: "mcq", q: "The ground is completely flooded; it ______ rained heavily overnight.", options: ["must have", "should have", "can't have", "had to"], ans: "must have", exp: "Suy luận chắc chắn về quá khứ dựa trên bằng chứng hiện tại -> must have V3." },
      { type: "mcq", q: "Minh hasn't replied to the email yet. He ______ seen it.", options: ["mustn't have", "might not have", "shouldn't have", "can't"], ans: "might not have", exp: "Suy đoán có khả năng đã không xảy ra -> might not have V3." },
      { type: "mcq", q: "We printed fifty copies, but only ten people attended. We ______ printed so many.", options: ["mustn't have", "needn't have", "couldn't have", "had to"], ans: "needn't have", exp: "Đã làm một việc hóa ra không cần thiết -> needn't have V3." },
      { type: "fill", q: "Điền modal phù hợp: The presentation was brilliant. You ______ (should / attend) it.", ans: "should have attended", exp: "Lẽ ra đã nên tham dự -> should have attended." },
      { type: "fill", q: "Điền modal phù hợp: He was abroad on that date, so he ______ (can't / sign) the contract.", ans: "can't have signed", exp: "Chắc chắn không thể đã ký -> can't have signed." },
      { type: "fill", q: "Điền 1 từ: The last bus had left, so we ______ to take a taxi home.", ans: "had", exp: "Nghĩa vụ bắt buộc trong quá khứ dùng 'had to' -> had." },
      { type: "fill", q: "Điền 1 từ: Despite the server crash, engineers were ______ to recover all data.", ans: "able", exp: "Xoay xở làm được việc khó trong quá khứ dùng 'was/were able to' (không dùng could)." },
      { type: "fill", q: "Điền 1 từ: We still have forty minutes left. We ______ rush. (dùng modal 1 từ)", ans: "needn't", exp: "Không cần thiết phải vội -> needn't + V(nguyên thể)." }
    ]
  },
  {
    id: "g7",
    num: 7,
    badge: "Tuần 2 • Nền tảng",
    title: "Câu So sánh, Trạng từ mức độ & So/Such/Too/Enough",
    banAMethod: "Áp dụng tính đối xứng hai vế trong phép so sánh: Đối tượng A và Đối tượng B phải cùng đơn vị đo lường (dùng 'that of' cho số ít, 'those of' cho số nhiều). Kiểm tra vị trí 'enough': đứng SAU Adj nhưng TRƯỚC Noun.",
    summary: "Đây là chuyên đề xương sống của Writing Task 1. Việc kết hợp linh hoạt so sánh hơn, so sánh gấp bội và trạng từ định lượng giúp mô tả biểu đồ số liệu cực kỳ sắc nét.",
    formulas: [
      { name: "So sánh hơn + Mức độ & So sánh gấp bội", eq: "[far / significantly / slightly] + more Adj / Adj-er + than  |  twice / three times as Adj as", note: "Dùng 'that of / those of' để thay thế danh từ đã nhắc ở vế trước." },
      { name: "So sánh kép (Tỷ lệ thuận)", eq: "The + Adj-er / more Adj + S₁ + V₁, the + Adj-er / more Adj + S₂ + V₂", note: "VD: The higher the urban density, the greater the demand for public transit." },
      { name: "So / Such & Too / Enough", eq: "so + Adj/Adv + that  ≠  such + (a/an) + Adj + N + that  |  Adj + enough  ≠  enough + N", note: "enough đứng SAU tính từ (strong enough) nhưng TRƯỚC danh từ (enough funding)." }
    ],
    ieltsTip: "Trong Writing Task 1, tuyệt đối KHÔNG viết 'twice higher than' — hãy viết 'twice as high as' hoặc dùng động từ 'doubled'.",
    traps: [
      "Viết 'enough high' (sai trật tự -> phải là 'high enough').",
      "So sánh khập khiễng (The population of Hanoi is larger than Hai Phong -> thiếu 'that of')."
    ],
    questions: [
      { type: "mcq", q: "Solar electricity output in Germany was ______ that in Spain.", options: ["twice higher than", "twice as high as", "two times high as", "as twice high as"], ans: "twice as high as", exp: "Công thức so sánh gấp bội chuẩn: twice + as + Adj + as." },
      { type: "mcq", q: "The average salary in metropolitan areas is higher than ______ in rural provinces.", options: ["it", "those", "that", "which"], ans: "that", exp: "Thay thế cho danh từ số ít 'the average salary' -> that." },
      { type: "mcq", q: "It was ______ severe air pollution that schools had to close for three days.", options: ["so", "such", "such a", "too"], ans: "such", exp: "'Pollution' là danh từ không đếm được -> such + Adj + N (không dùng a/an)." },
      { type: "mcq", q: "Do not use that ladder; it is not ______.", options: ["enough sturdy to climb", "sturdy enough to climb it", "sturdy enough to climb", "too sturdy to climb"], ans: "sturdy enough to climb", exp: "Adj + enough + to V (không lặp tân ngữ 'it' ở cuối)." },
      { type: "mcq", q: "The ______ society relies on automation, the more important digital literacy becomes.", options: ["most", "more", "much", "many"], ans: "more", exp: "So sánh kép tỷ lệ thuận: The more..., the more..." },
      { type: "fill", q: "Điền 1 từ: The data file is too large ______ send via standard email.", ans: "to", exp: "too + Adj + to V -> to." },
      { type: "fill", q: "Điền 1 từ: We have not seen ______ a rapid technological shift in decades.", ans: "such", exp: "such + a/an + Adj + N -> such." },
      { type: "fill", q: "Điền dạng so sánh nhất: July was the ______ (hot) month recorded in the region.", ans: "hottest", exp: "Tính từ 1 âm tiết tận cùng 1 nguyên âm + 1 phụ âm gấp đôi phụ âm cuối -> hottest." },
      { type: "fill", q: "Điền 1 từ: The experimental setup is identical to, or the same ______ the previous test.", ans: "as", exp: "Cụm cố định: the same ... as -> as." },
      { type: "fill", q: "Điền 1 từ: Climate change is ______ more urgent than policymakers initially assumed. (nhấn mạnh 'nhiều')", ans: "far", exp: "Nhấn mạnh so sánh hơn dùng far / much / considerably -> far (hoặc much)." }
    ]
  },
  {
    id: "g8",
    num: 8,
    badge: "Tuần 3 • Nâng cao",
    title: "Mệnh đề Quan hệ & Rút gọn MĐ Quan hệ",
    banAMethod: "Phép thế đại số: MĐQH đóng vai trò như một tính từ bổ nghĩa cho Danh từ đứng ngay trước nó. Kiểm tra 2 điều kiện: (1) Có dấu phẩy hay không (có dấu phẩy -> CẤM 'that'); (2) Khi rút gọn: Chủ động -> V-ing, Bị động -> V3/ed.",
    summary: "Mệnh đề quan hệ giúp ghép hai câu đơn thành câu phức mạch lạc (tiêu chí bắt buộc để đạt Band 6.5+ Grammatical Range). Rút gọn MĐQH giúp văn phong học thuật cô đọng và chuyên nghiệp.",
    formulas: [
      { name: "Đại từ quan hệ & Quy tắc Dấu phẩy", eq: "Who (người) | Which (vật) | Whose (sở hữu) | Where (nơi chốn = in/at which)", note: "Sau dấu phẩy (MĐ không xác định): CẤM dùng THAT và không được lược bỏ đại từ." },
      { name: "Rút gọn MĐQH Chủ động vs Bị động", eq: "N + [who/which + V] -> N + V-ing  |  N + [which + be + V3] -> N + V3/ed", note: "VD: People living in cities (chủ động); Emissions produced by factories (bị động)." },
      { name: "Lượng từ + of whom / of which", eq: "all of / most of / neither of / none of + whom (người) / which (vật)", note: "Dùng để gộp câu thống kê cực hay trong Writing." }
    ],
    ieltsTip: "Sử dụng cấu trúc ', which + V(số ít)' ở cuối câu để nhận xét hệ quả của cả mệnh đề phía trước trong Writing Task 2 (VD: '..., which exacerbates urban congestion.').",
    traps: [
      "Dùng 'that' sau dấu phẩy hoặc sau giới từ (in that -> SAI, phải là in which).",
      "Giữ thừa đại từ tân ngữ ở cuối mệnh đề quan hệ (the book which I bought it -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "Plastic pollution, ______ is largely caused by single-use packaging, threatens marine life.", options: ["that", "which", "who", "what"], ans: "which", exp: "Sau dấu phẩy thay thế cho danh từ chỉ vật -> bắt buộc dùng which." },
      { type: "mcq", q: "Commuters ______ in suburban areas often spend hours in traffic.", options: ["live", "lived", "living", "are living"], ans: "living", exp: "Rút gọn MĐQH chủ động ('who live') -> V-ing (living)." },
      { type: "mcq", q: "The carbon emissions ______ by heavy industries have been strictly regulated.", options: ["producing", "produced", "produces", "produce"], ans: "produced", exp: "Rút gọn MĐQH bị động ('which are produced') -> V3/ed (produced)." },
      { type: "mcq", q: "The institute recruited five researchers, all of ______ hold doctoral degrees.", options: ["who", "whom", "which", "them"], ans: "whom", exp: "Sau giới từ 'of' chỉ người trong mệnh đề quan hệ -> whom." },
      { type: "mcq", q: "The industrial zone ______ the factory is located requires better waste treatment.", options: ["in that", "in which", "where in", "which"], ans: "in which", exp: "Giới từ + which (= where) -> in which." },
      { type: "fill", q: "Điền 1 từ: A mentor is an experienced advisor ______ guidance helps newcomers adapt.", ans: "whose", exp: "Đại từ quan hệ chỉ sở hữu đứng trước danh từ 'guidance' -> whose." },
      { type: "fill", q: "Điền 1 từ: Everything ______ happened during the experiment was recorded accurately.", ans: "that", exp: "Sau đại từ bất định 'Everything/All/Little' ưu tiên dùng that." },
      { type: "fill", q: "Điền 1 từ: Many students failed to attend the orientation, ______ caused confusion later.", ans: "which", exp: "Thay thế cho cả mệnh đề phía trước (sau dấu phẩy) -> which." },
      { type: "fill", q: "Điền dạng rút gọn: The samples ______ (collect) from the river were tested immediately.", ans: "collected", exp: "Rút gọn MĐQH bị động -> collected." },
      { type: "fill", q: "Điền 1 từ: Researchers are investigating the exact reason ______ the battery overheated.", ans: "why", exp: "Cụm 'the reason why' -> why." }
    ]
  },
  {
    id: "g9",
    num: 9,
    badge: "Tuần 3 • Nâng cao",
    title: "Câu Điều kiện (0, 1, 2, 3, Hỗn hợp & Đảo ngữ)",
    banAMethod: "Hàm điều kiện logic IF (P) => THEN (Q). Xác định miền giá trị thời gian của giả thiết P: Có thật ở hiện tại/tương lai (Loại 1), Trái thực tế hiện tại (Loại 2), Trái thực tế quá khứ (Loại 3). Khi đảo ngữ: bỏ 'If', đưa Should/Were/Had lên đầu.",
    summary: "Câu điều kiện là công cụ lập luận nhân - quả sắc bén nhất trong Writing Task 2 (dùng để chứng minh hậu quả nếu không hành động hoặc lợi ích của giải pháp).",
    formulas: [
      { name: "3 Loại Điều kiện chuẩn", eq: "L1: If + S + V(htđ), S + will/can + V  |  L2: If + S + V2/were, S + would + V  |  L3: If + S + had V3, S + would have V3", note: "Unless = If... not (Trừ khi)." },
      { name: "Đảo ngữ Điều kiện (Điểm cộng Band 7.0+)", eq: "L1: Should + S + V, S + will V  |  L2: Were + S + (to V), S + would V  |  L3: Had + S + V3, S + would have V3", note: "Bỏ 'If' và đảo trợ động từ lên đầu câu." },
      { name: "Từ nối điều kiện khác", eq: "Provided (that) / As long as (miễn là)  |  In case (phòng khi) + S + V(hiện tại đơn)", note: "Sau tất cả các từ này đều chia Hiện tại đơn cho ý tương lai (KHÔNG dùng will)." }
    ],
    ieltsTip: "Dùng mẫu câu 'Unless immediate action is taken, ...' hoặc 'Were governments to subsidize clean energy, ...' trong đoạn Body 2 của Writing Task 2 để tạo ấn tượng mạnh với giám khảo.",
    traps: [
      "Dùng 'will' ngay bên trong mệnh đề If / Unless / Provided that / In case.",
      "Dùng 'was' thay vì 'were' trong điều kiện giả định Loại 2 trang trọng."
    ],
    questions: [
      { type: "mcq", q: "If governments ______ heavily in renewable grids, carbon emissions will decline.", options: ["invest", "invested", "will invest", "had invested"], ans: "invest", exp: "Điều kiện Loại 1: Mệnh đề If chia Hiện tại đơn -> invest." },
      { type: "mcq", q: "If I ______ the policymaker, I would prioritize public transport over highways.", options: ["am", "was", "were", "had been"], ans: "were", exp: "Điều kiện Loại 2 giả định trang trọng dùng 'were'." },
      { type: "mcq", q: "______ stricter regulations are enforced, illegal deforestation will persist.", options: ["If", "Unless", "Provided", "In case"], ans: "Unless", exp: "Unless = If... not (Trừ khi các quy định nghiêm ngặt hơn được thực thi...)." },
      { type: "mcq", q: "______ the safety valve not been installed, the reactor would have overheated.", options: ["Had", "If", "Were", "Should"], ans: "Had", exp: "Đảo ngữ Điều kiện Loại 3: Had + S + (not) + V3." },
      { type: "mcq", q: "Always back up your progress file ______ your browser cache gets cleared.", options: ["unless", "in case", "provided", "as long as"], ans: "in case", exp: "Phòng khi dữ liệu bị xóa -> in case." },
      { type: "fill", q: "Chia động từ: If the team had checked the variables earlier, they ______ (avoid) the error.", ans: "would have avoided", exp: "Điều kiện Loại 3 -> would have + V3 (would have avoided)." },
      { type: "fill", q: "Điền 1 từ (Đảo ngữ L1): ______ the temperature exceed 80°C, the alarm will sound automatically.", ans: "Should", exp: "Đảo ngữ Điều kiện Loại 1: Should + S + V(nguyên thể)." },
      { type: "fill", q: "Điền 1 từ: Solar energy is viable as ______ as efficient battery storage is available.", ans: "long", exp: "as long as = miễn là." },
      { type: "fill", q: "Chia động từ: If cities had more green parks, residents ______ (experience) less stress.", ans: "would experience", exp: "Điều kiện Loại 2 -> would experience." },
      { type: "fill", q: "Điền 1 từ (Đảo ngữ L2): ______ I not occupied with work, I would attend the seminar.", ans: "Were", exp: "Đảo ngữ Điều kiện Loại 2: Were + S + not..." }
    ]
  },
  {
    id: "g10",
    num: 10,
    badge: "Tuần 3 • Nâng cao",
    title: "Liên từ nối câu & Mệnh đề trạng ngữ",
    banAMethod: "Phân loại từ nối theo kiểu dữ liệu đầu vào (Input Type): Liên từ nhận [S + V]; Giới từ nhận [Noun / V-ing]; Trạng từ nối đứng độc lập sau dấu chấm/chấm phẩy và trước dấu phẩy.",
    summary: "Điểm Coherence & Cohesion (Mạch lạc & Liên kết) chiếm 25% tổng điểm Writing. Sử dụng đúng từ nối theo cấu trúc ngữ pháp giúp bài viết logic chặt chẽ và không mắc lỗi nối câu.",
    formulas: [
      { name: "Nhượng bộ (Mặc dù)", eq: "Although / Even though + [S + V]  ≠  Despite / In spite of + [N / V-ing / the fact that S + V]", note: "CẤM viết 'Although..., but...' trong tiếng Anh." },
      { name: "Nguyên nhân & Mục đích", eq: "Because / Since + [S + V]  ≠  Due to / Because of + [N]  |  in order to / so as to + V", note: "so that + S + can/could/will/would + V." },
      { name: "Tương phản (Trong khi / Tuy nhiên)", eq: "S₁ + V₁, whereas / while S₂ + V₂  |  S₁ + V₁. However / Nevertheless, S₂ + V₂.", note: "'Whereas' cực kỳ hữu ích khi so sánh 2 số liệu đối lập trong Task 1." }
    ],
    ieltsTip: "Thay vì lạm dụng 'However' ở đầu mọi câu, hãy dùng 'whereas' để nối trực tiếp 2 mệnh đề tương phản trong cùng 1 câu phức.",
    traps: [
      "Dùng 'Despite + S + V' (thiếu 'the fact that').",
      "Dùng 'However' nối 2 mệnh đề chỉ bằng dấu phẩy (lỗi Comma Splice -> phải dùng dấu chấm hoặc chấm phẩy)."
    ],
    questions: [
      { type: "mcq", q: "______ the high upfront cost, many countries are investing in solar power.", options: ["Although", "Despite", "Because", "Whereas"], ans: "Despite", exp: "Theo sau là cụm danh từ 'the high upfront cost' -> Despite." },
      { type: "mcq", q: "______ digital tools boost productivity, they can also cause distraction.", options: ["Despite", "In spite of", "Although", "Due to"], ans: "Although", exp: "Theo sau là một mệnh đề đầy đủ (S + V) -> Although." },
      { type: "mcq", q: "Several flights were delayed ______ severe weather conditions.", options: ["because", "since", "due to", "although"], ans: "due to", exp: "Theo sau là cụm danh từ -> due to." },
      { type: "mcq", q: "Solar power produces zero emissions, ______ coal-fired plants release heavy pollutants.", options: ["however", "whereas", "despite", "therefore"], ans: "whereas", exp: "Nối 2 mệnh đề tương phản trong cùng 1 câu (sau dấu phẩy) -> whereas." },
      { type: "mcq", q: "The engineers double-checked all calculations ______ make any errors.", options: ["so as not to", "so not to", "in order not", "for not to"], ans: "so as not to", exp: "Cụm chỉ mục đích phủ định chuẩn: so as not to / in order not to + V." },
      { type: "fill", q: "Điền 1 từ: He continued studying ______ feeling exhausted after work.", ans: "despite", exp: "Despite + V-ing (1 từ) -> despite." },
      { type: "fill", q: "Điền 1 từ: She is practicing dictation daily so ______ she can achieve Band 7.0 in Listening.", ans: "that", exp: "so that + S + can + V -> that." },
      { type: "fill", q: "Điền 1 từ: Electric vehicles are eco-friendly; ______, charging infrastructure remains limited.", ans: "however", exp: "Đứng sau dấu chấm phẩy và trước dấu phẩy để chuyển ý tương phản -> however." },
      { type: "fill", q: "Điền 1 từ: ______ though the hypothesis seemed logical, experiments proved it wrong.", ans: "Even", exp: "Even though + S + V -> Even." },
      { type: "fill", q: "Điền 1 từ: We left early so that we ______ not miss the morning train.", ans: "would", exp: "Mệnh đề chính quá khứ 'left' -> so that + S + would/could not V -> would." }
    ]
  },
  {
    id: "g11",
    num: 11,
    badge: "Tuần 4 • Nâng cao",
    title: "Mạo từ (A/An/The/Zero) & Lượng từ (Quantifiers)",
    banAMethod: "Phân tập danh từ thành 2 tập rời nhau: Đếm được (Countable) và Không đếm được (Uncountable). Quy tắc cứng: Danh từ đếm được số ít KHÔNG BAO GIỜ đứng trần một mình (phải có a/an/the/this/my).",
    summary: "Lỗi mạo từ và nhầm lẫn giữa danh từ đếm được/không đếm được là lỗi phổ biến nhất khiến bài Writing dừng ở Band 5.5–6.0. Nắm chắc quy tắc lượng từ giúp mô tả chính xác số liệu trong cả Task 1 và Task 2.",
    formulas: [
      { name: "Mạo từ chuẩn & Khái quát", eq: "A/An (số ít chung) | The (xác định / duy nhất / the + Adj nhóm người) | Ø + N(s) / N(không đếm được) nói chung", note: "VD: The elderly (người cao tuổi), the environment, Ø education, Ø technology." },
      { name: "Lượng từ Đếm được vs Không đếm được", eq: "Many / Few / Number of + N(s)  |  Much / Little / Amount of + N(không đếm được)", note: "Few / Little = hầu như không (tiêu cực) ≠ A few / A little = một vài / một ít (tích cực)." },
      { name: "All / Whole / Both / Neither / None", eq: "the whole + N(số ít)  |  all (of) the + N(số nhiều)  |  None of + the N", note: "Không dùng 'No of...' -> phải dùng 'None of...'." }
    ],
    ieltsTip: "Trong Writing Task 1, luôn dùng 'the number of + N(đếm được số nhiều)' và 'the amount of + N(không đếm được)' (VD: the amount of electricity consumed).",
    traps: [
      "Thêm 's' hoặc 'an' vào danh từ không đếm được (an advice, informations, equipments, furnitures -> SAI).",
      "Viết 'the amount of people' (SAI -> phải là 'the number of people')."
    ],
    questions: [
      { type: "mcq", q: "The ______ of household electricity consumed during summer has risen sharply.", options: ["number", "amount", "many", "few"], ans: "amount", exp: "'Electricity' là danh từ không đếm được -> dùng 'amount'." },
      { type: "mcq", q: "There are very ______ job opportunities in remote villages, forcing youth to migrate.", options: ["a few", "few", "little", "a little"], ans: "few", exp: "'Opportunities' đếm được số nhiều + nghĩa tiêu cực 'hầu như không có' -> few." },
      { type: "mcq", q: "______ quality education is the foundation of sustainable economic growth.", options: ["A", "An", "The", "Ø (Không dùng mạo từ)"], ans: "Ø (Không dùng mạo từ)", exp: "Danh từ không đếm được 'education' mang nghĩa khái quát chung -> Không dùng mạo từ." },
      { type: "mcq", q: "Governments should allocate more healthcare resources to ______ elderly.", options: ["a", "the", "Ø", "an"], ans: "the", exp: "The + Tính từ chỉ một nhóm người trong xã hội -> the elderly." },
      { type: "mcq", q: "Due to a power outage, they could not complete ______ experiment.", options: ["all the", "the whole", "whole", "all of"], ans: "the whole", exp: "Trước danh từ đếm được số ít 'experiment' dùng 'the whole'." },
      { type: "fill", q: "Điền 1 từ: Could you provide ______ information about the admission requirements? (some / an)", ans: "some", exp: "'Information' không đếm được nên không dùng 'an' -> some." },
      { type: "fill", q: "Điền 1 từ: Two hypotheses were proposed, but ______ of them was supported by data. (không cái nào trong hai)", ans: "neither", exp: "Phủ định cho 2 đối tượng -> neither." },
      { type: "fill", q: "Điền 1 từ: He is ______ university lecturer in food science. (a / an)", ans: "a", exp: "'University' bắt đầu bằng âm phụ âm /ju:/ -> dùng 'a'." },
      { type: "fill", q: "Điền 1 từ: We must make the best use of the ______ time remaining before the exam. (little / few)", ans: "little", exp: "'Time' không đếm được -> little." },
      { type: "fill", q: "Điền 1 từ: ______ of the laboratory samples was contaminated. (None / No)", ans: "None", exp: "Trước 'of the + N' bắt buộc dùng None -> None." }
    ]
  },
  {
    id: "g12",
    num: 12,
    badge: "Tuần 4 • Nâng cao",
    title: "Giới từ cố định & Collocations IELTS",
    banAMethod: "Học giới từ theo cặp khóa-chìa (Collocation Pairs) và phân biệt toán tử tăng/giảm trong Task 1: Δy (chênh lệch) dùng 'BY'; tọa độ cuối y₂ dùng 'TO'; danh từ tăng/giảm dùng 'OF + Δy + IN + đối tượng'.",
    summary: "Giới từ trong tiếng Anh đi theo cụm cố định với Danh từ, Động từ và Tính từ. Sử dụng đúng giới từ giúp câu văn tự nhiên và tránh mất điểm ở các câu điền từ Gap-Fill.",
    formulas: [
      { name: "Toán tử Task 1: Tăng/Giảm BAO NHIÊU vs ĐẾN MỨC NÀO", eq: "increase BY [Δy]  |  increase TO [y₂]  |  an increase OF [Δy] IN [đối tượng]", note: "VD: rose from 20% to 50% = rose BY 30% / rose TO 50% / a rise OF 30% IN..." },
      { name: "Danh từ + Giới từ cố định", eq: "reason FOR | cause OF | solution TO | demand FOR | increase IN | impact ON", note: "Bộ 6 cụm danh từ + giới từ xuất hiện nhiều nhất trong IELTS." },
      { name: "Động từ / Tính từ + Giới từ", eq: "account FOR | result IN (gây ra) ≠ result FROM (do từ) | responsible FOR | detrimental TO", note: "Ngoại động từ KHÔNG dùng giới từ sau nó: discuss, enter, reach, answer, emphasize." }
    ],
    ieltsTip: "Học thuộc cặp đối lập 'result in' (dẫn đến kết quả) và 'result from' (bắt nguồn từ nguyên nhân) để lập luận nhân quả trong Writing Task 2.",
    traps: [
      "Viết 'discuss about the problem' (SAI -> discuss the problem).",
      "Nhầm 'increase to 20%' (tăng lên mức 20%) với 'increase by 20%' (tăng thêm 20%)."
    ],
    questions: [
      { type: "mcq", q: "Sales rose from 40 million to 65 million, meaning they increased ______ 25 million.", options: ["to", "by", "at", "in"], ans: "by", exp: "Chỉ phần chênh lệch (Δy = 25 million) dùng giới từ 'by'." },
      { type: "mcq", q: "Transportation accounted ______ nearly 30% of total carbon emissions.", options: ["to", "with", "for", "of"], ans: "for", exp: "Cụm cố định: account for = chiếm tỷ trọng." },
      { type: "mcq", q: "Excessive screen time can result ______ sleep disorders among teenagers.", options: ["from", "in", "to", "with"], ans: "in", exp: "result in + hậu quả = dẫn đến, gây ra." },
      { type: "mcq", q: "Engineers are developing a cost-effective solution ______ clean water scarcity.", options: ["of", "for", "to", "with"], ans: "to", exp: "Cụm chuẩn học thuật: a solution to a problem." },
      { type: "mcq", q: "Prolonged exposure to air pollution is detrimental ______ respiratory health.", options: ["for", "with", "to", "at"], ans: "to", exp: "detrimental to = có hại cho." },
      { type: "fill", q: "Điền 1 giới từ: There has been a substantial rise ______ the cost of urban housing.", ans: "in", exp: "a rise / increase / decline IN + đối tượng -> in." },
      { type: "fill", q: "Điền 1 giới từ: Scientists explained the main reason ______ the sudden temperature drop.", ans: "for", exp: "reason FOR something -> for." },
      { type: "fill", q: "Điền 1 giới từ: Developing countries should not rely solely ______ fossil fuels.", ans: "on", exp: "rely on / depend on -> on." },
      { type: "fill", q: "Điền 1 giới từ: Zurich is renowned ______ its high standard of living and efficient transit.", ans: "for", exp: "renowned for / famous for -> for." },
      { type: "fill", q: "Điền 1 giới từ: Critics blamed rapid urbanization ______ the loss of agricultural land.", ans: "for", exp: "blame A FOR B -> for." }
    ]
  },
  {
    id: "g13",
    num: 13,
    badge: "Tuần 4 • Nâng cao",
    title: "Câu Gián tiếp & Động từ tường thuật học thuật",
    banAMethod: "Biến đổi 3 tham số khi chuyển từ trực tiếp sang gián tiếp: (1) Lùi 1 bậc thì (nếu V_dẫn ở quá khứ); (2) Giữ nguyên trật tự S + V trong câu hỏi gián tiếp (KHÔNG đảo ngữ); (3) Phân nhóm V_tường thuật có tân ngữ trực tiếp (tell/inform/remind + O) vs có giới từ 'to' (explain/say + to O).",
    summary: "Câu gián tiếp và động từ tường thuật dùng để trích dẫn số liệu, quan điểm nghiên cứu trong Writing Task 2 và kể lại tình huống trong Speaking Part 2.",
    formulas: [
      { name: "Câu hỏi gián tiếp (Embedded Questions)", eq: "S + asked / wondered + wh-word / if / whether + S + V(lùi thì)", note: "KHÔNG đảo trợ động từ (asked where he lived -> ĐÚNG; asked where did he live -> SAI)." },
      { name: "Động từ tường thuật: Có O vs Không O", eq: "tell / inform / persuade / remind / notify + O + that  ≠  say / claim / argue / explain (to O) + that", note: "CẤM viết 'He explained me that' -> phải là 'He explained TO me that'." }
    ],
    ieltsTip: "Trong Writing Task 2, thay thế 'People say' bằng các động từ tường thuật học thuật ở thì Hiện tại đơn: 'Critics argue that...', 'Studies demonstrate that...', 'Proponents claim that...'.",
    traps: [
      "Viết 'He explained me the rule' (thiếu giới từ 'to': explained TO me).",
      "Đảo trợ động từ trong câu hỏi gián tiếp (Do you know what time does the train leave? -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "The supervisor asked me when I ______ submit the final thesis draft.", options: ["will", "would", "can", "shall"], ans: "would", exp: "Động từ dẫn 'asked' ở quá khứ -> lùi 'will' thành 'would'." },
      { type: "mcq", q: "The examiner asked the candidate why ______ to study abroad.", options: ["did she decide", "she decided", "had she decided", "does she decide"], ans: "she decided", exp: "Câu hỏi gián tiếp giữ nguyên trật tự S + V, không đảo trợ động từ." },
      { type: "mcq", q: "The professor ______ to the class that the deadline had been extended.", options: ["told", "explained", "informed", "persuaded"], ans: "explained", exp: "Chỉ có 'explain' đi với giới từ 'to' trước tân ngữ (explained to the class that)." },
      { type: "mcq", q: "Recent empirical studies demonstrate that regular exercise ______ cognitive function.", options: ["improved", "improves", "had improved", "would improve"], ans: "improves", exp: "Động từ dẫn 'demonstrate' ở hiện tại + chân lý khoa học -> giữ nguyên Hiện tại đơn." },
      { type: "mcq", q: "The coordinator reminded ______ to bring our identification cards.", options: ["us", "to us", "that us", "for us"], ans: "us", exp: "remind + O (trực tiếp, không có 'to') + to V -> us." },
      { type: "fill", q: "Điền 1 từ: Could you tell me ______ platform the express train departs from?", ans: "which", exp: "Câu hỏi gián tiếp: tell me which/what platform + S + V -> which (hoặc what)." },
      { type: "fill", q: "Điền 1 từ: Researchers wanted to know ______ the new material was durable or not.", ans: "whether", exp: "Cụm 'whether ... or not' -> whether." },
      { type: "fill", q: "Điền 1 từ: The nutritionist advised patients ______ reduce their daily sugar intake.", ans: "to", exp: "advise + O + to V -> to." },
      { type: "fill", q: "Điền 1 từ: We notified the administration ______ the equipment had been repaired.", ans: "that", exp: "notify + O + that-clause -> that." },
      { type: "fill", q: "Điền 1 từ: Opponents ______ that automation will increase structural unemployment. (lập luận/cho rằng)", ans: "argue", exp: "Động từ tường thuật học thuật phổ biến -> argue / claim." }
    ]
  },
  {
    id: "g14",
    num: 14,
    badge: "Tuần 4 • Nâng cao",
    title: "Đảo ngữ, Câu chẻ nhấn mạnh & Chủ ngữ giả (There/It)",
    banAMethod: "Khi trạng từ phủ định hoặc giới hạn (Not only, Never, Only by, Little) đứng đầu câu -> Kích hoạt phép biến đổi giống câu hỏi: Trợ động từ + S + V(nguyên thể). Dùng 'It is [X] that...' để nhấn mạnh biến số X.",
    summary: "Đây là nhóm cấu trúc ngữ pháp nâng cao giúp bài Writing Task 2 bứt phá lên Band 6.5–7.5 ở tiêu chí Grammatical Range & Accuracy.",
    formulas: [
      { name: "Đảo ngữ Phủ định & Giới hạn", eq: "Not only + Trợ V + S + V, but S + also + V  |  Only by + V-ing + Trợ V + S + V", note: "VD: Not only does cycling reduce emissions, but it also improves cardiovascular health." },
      { name: "Câu chẻ nhấn mạnh (Cleft Sentences)", eq: "It is / was + [Thành phần nhấn mạnh] + that / who + [Phần còn lại]", note: "VD: It is human industrial activity that accelerates climate change." },
      { name: "Chủ ngữ giả It vs There", eq: "It is + Adj + (for O) + to V  |  There is/are + N (chỉ sự tồn tại)", note: "Dùng 'It is widely acknowledged that...' để mở đầu đoạn văn khách quan." }
    ],
    ieltsTip: "Hãy cài sẵn 1 câu đảo ngữ 'Not only does...' và 1 câu chẻ 'It is ... that ...' vào bài Writing Task 2 của bạn để đảm bảo sự đa dạng cấu trúc câu.",
    traps: [
      "Quên đảo trợ động từ sau 'Not only' hoặc 'Only by' (Not only it reduces -> SAI).",
      "Dùng 'It has' thay cho 'There is/are' khi diễn đạt sự tồn tại (In Hanoi, it has many vehicles -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "Not only ______ carbon emissions, but public transit also eases traffic congestion.", options: ["it reduces", "does it reduce", "reduces it", "is it reduce"], ans: "does it reduce", exp: "Đảo ngữ với 'Not only' đầu câu: Not only + does + S + V(nguyên thể)." },
      { type: "mcq", q: "Only by adopting clean technologies ______ mitigate global warming.", options: ["humanity can", "can humanity", "do humanity can", "humanity will"], ans: "can humanity", exp: "'Only by + V-ing' đứng đầu câu -> đảo modal verb 'can' lên trước chủ ngữ 'humanity'." },
      { type: "mcq", q: "It is the lack of adequate sanitation ______ causes waterborne diseases.", options: ["who", "what", "that", "where"], ans: "that", exp: "Câu chẻ nhấn mạnh: It is [X] + that + V." },
      { type: "mcq", q: "The factory is located near a highway, so ______ must be significant noise.", options: ["it", "there", "this", "that"], ans: "there", exp: "Chỉ sự tồn tại của tiếng ồn -> There must be." },
      { type: "mcq", q: "So rapid ______ that traditional industries struggled to adapt.", options: ["the technological shift was", "was the technological shift", "did the technological shift", "the technological shift"], ans: "was the technological shift", exp: "Đảo ngữ với 'So + Adj' đầu câu: So rapid + was + S." },
      { type: "fill", q: "Điền 1 từ: Never before ______ artificial intelligence progressed at such an exponential rate.", ans: "has", exp: "Never before đầu câu (thì HTHT) -> đảo trợ động từ 'has' lên trước chủ ngữ." },
      { type: "fill", q: "Điền 1 từ: ______ is imperative for governments to invest in renewable infrastructure.", ans: "It", exp: "Chủ ngữ giả It: It is + Adj + for O + to V -> It." },
      { type: "fill", q: "Điền 1 từ: At no time ______ the company disclose the confidential data. (quá khứ)", ans: "did", exp: "At no time đầu câu + quá khứ đơn -> đảo trợ động từ 'did'." },
      { type: "fill", q: "Điền 1 từ: What developing nations need most ______ reliable access to clean energy.", ans: "is", exp: "Mệnh đề danh ngữ What-clause làm chủ ngữ số ít -> is." },
      { type: "fill", q: "Điền 1 từ: Little ______ researchers realize that the experiment would yield a breakthrough. (quá khứ)", ans: "did", exp: "Little đầu câu mang nghĩa phủ định + quá khứ -> đảo trợ động từ 'did'." }
    ]
  },
  {
    id: "g15",
    num: 15,
    badge: "Tuần 4 • Nâng cao",
    title: "Câu ước (Wish), Giả định (Subjunctive) & Had better / It's time",
    banAMethod: "Quy tắc lùi thì giả định: Mọi mong muốn trái thực tế đều lùi 1 bậc thì (Hiện tại -> V2/were; Quá khứ -> had V3). Riêng Thức Giả định (Subjunctive) sau 'essential/recommend/insist that' giữ nguyên V_nguyên thể không chia -s.",
    summary: "Chuyên đề này giúp bạn diễn đạt lời khuyên cấp thiết, yêu cầu chính sách trong Writing Task 2 và cảm xúc/tiếc nuối tự nhiên trong Speaking Part 2 & 3.",
    formulas: [
      { name: "Câu ước Wish & Giá như If only", eq: "Ước hiện tại: S + wish + S + V2/ed (were)  |  Ước quá khứ: S + wish + S + had + V3/ed", note: "Mong thay đổi bên ngoài: S + wish + S + would + V." },
      { name: "Thức Giả định (Present Subjunctive - Band 7.0+)", eq: "recommend / suggest / insist / demand / vital / essential + that + S + (should) + V(nguyên thể)", note: "Động từ giữ nguyên thể không chia -s cho ngôi thứ 3 số ít (VD: that every citizen obey)." },
      { name: "Had better / Would rather / It's time", eq: "S + had better (not) + V  |  S₁ + would rather + S₂ + V2/ed  |  It's (high) time + S + V2/ed", note: "Sau 'It's time + S' luôn chia Quá khứ giả định (V2/ed) dù mang nghĩa hiện tại." }
    ],
    ieltsTip: "Câu mở đầu kết bài Task 2 cực chuẩn: 'It is high time governments implemented stricter policies to curb emissions.' (dùng quá khứ giả định 'implemented').",
    traps: [
      "Chia thì hiện tại sau 'It's time we...' (It's time we go -> SAI, phải là 'It's time we went').",
      "Thêm -s vào động từ trong thức giả định (It is vital that he submits -> SAI, phải là 'submit')."
    ],
    questions: [
      { type: "mcq", q: "Many urban commuters wish they ______ closer to their workplaces.", options: ["live", "lived", "will live", "would live"], ans: "lived", exp: "Ước trái với thực tế hiện tại -> lùi về Quá khứ đơn (lived)." },
      { type: "mcq", q: "The project failed because we didn't test the prototype. I wish we ______ it earlier.", options: ["tested", "had tested", "would test", "have tested"], ans: "had tested", exp: "Tiếc nuối một việc đã không làm trong quá khứ -> wish + had + V3." },
      { type: "mcq", q: "It is essential that every manufacturer ______ international food safety standards.", options: ["follows", "follow", "followed", "will follow"], ans: "follow", exp: "Thức giả định (Subjunctive) sau 'It is essential that' dùng V nguyên thể không chia -s." },
      { type: "mcq", q: "Air quality has reached dangerous levels. It is high time authorities ______ action.", options: ["take", "took", "will take", "have taken"], ans: "took", exp: "Cấu trúc 'It is high time + S + V2/ed' (quá khứ giả định) -> took." },
      { type: "mcq", q: "The deadline is tomorrow morning. You had better ______ procrastinating now.", options: ["stop", "to stop", "stopping", "stopped"], ans: "stop", exp: "had better + V(nguyên thể không to) -> stop." },
      { type: "fill", q: "Chia động từ: I'd rather you ______ (not / share) these preliminary results yet.", ans: "didn't share", exp: "would rather + S₂ + V2/ed phủ định -> didn't share." },
      { type: "fill", q: "Điền 1 từ: Residents wish factories ______ stop releasing untreated smoke into the air.", ans: "would", exp: "Mong muốn hành vi bên ngoài thay đổi -> wish + S + would + V." },
      { type: "fill", q: "Chia động từ: Health experts recommend that each adult ______ (sleep) at least seven hours.", ans: "sleep", exp: "Subjunctive sau 'recommend that' -> V nguyên thể (sleep)." },
      { type: "fill", q: "Điền 1 từ: Good luck with your IELTS exam tomorrow! I ______ you achieve Band 6.5+. (wish / hope)", ans: "hope", exp: "Hy vọng điều có khả năng xảy ra ở tương lai dùng 'hope' (không dùng wish)." },
      { type: "fill", q: "Chia động từ: The committee demanded that the outdated regulation ______ (be) abolished.", ans: "be", exp: "Subjunctive bị động dùng nguyên thể 'be' -> be." }
    ]
  },
  {
    id: "g16",
    num: 16,
    badge: "Tuần 4 • Nâng cao",
    title: "Thể sai khiến & Phân biệt Used to / Be used to / Get used to",
    banAMethod: "Phân biệt theo loại từ đứng sau 'to': Nếu 'to' là dấu hiệu nguyên mẫu -> used to + V (thói quen cũ đã bỏ). Nếu 'to' là giới từ -> be/get used to + V-ing/Noun (đã quen / đang dần quen với việc gì).",
    summary: "Chuyên đề này giúp diễn đạt chính xác việc thuê dịch vụ chuyên môn (Thể sai khiến) và so sánh thói quen quá khứ với sự thích nghi hiện tại (cực kỳ hay dùng trong Speaking Part 1 & 2).",
    formulas: [
      { name: "Thể sai khiến (Causative Have / Get)", eq: "have / get + something + V3/ed (thuê ai làm gì / gặp sự cố ngoài ý muốn)", note: "VD: We had the solar panels installed. / Tourists sometimes have their wallets stolen." },
      { name: "Thói quen quá khứ vs Thích nghi hiện tại", eq: "used to + V(nguyên thể) [đã từng làm]  ≠  be / get used to + V-ing / N [quen với / dần quen với]", note: "Phủ định của used to: didn't use to + V (bỏ 'd')." }
    ],
    ieltsTip: "Trong Speaking Part 1 & 2, kết hợp 'I used to...' và 'Now I'm getting used to...' tạo sự đối chiếu thời gian tự nhiên và ghi điểm ngữ pháp.",
    traps: [
      "Viết 'I am used to live in a big city' (SAI -> phải là 'living in a big city').",
      "Viết 'didn't used to' hoặc 'Did you used to' (SAI -> phải bỏ 'd': didn't use to / Did you use to)."
    ],
    questions: [
      { type: "mcq", q: "When international students first arrive in the UK, many are not used to ______ on the left.", options: ["drive", "driving", "drove", "driven"], ans: "driving", exp: "be used to + V-ing -> driving." },
      { type: "mcq", q: "The university didn't build the lab itself; it ______ by a specialized contractor.", options: ["had built it", "had it built", "built it", "has it build"], ans: "had it built", exp: "Thể sai khiến quá khứ: had + O + V3/ed -> had it built." },
      { type: "mcq", q: "People ______ rely on paper maps, whereas nowadays everyone uses GPS navigation.", options: ["are used to", "used to", "get used to", "use to"], ans: "used to", exp: "Thói quen trong quá khứ không còn ở hiện tại -> used to + V." },
      { type: "mcq", q: "Several commuters ______ their bicycles stolen outside the station last month.", options: ["got", "had", "were", "both A and B"], ans: "both A and B", exp: "Cả 'got' và 'had' đều dùng được trong cấu trúc have/get + O + V3 cho sự cố." },
      { type: "mcq", q: "Did you ______ spend much time reading books when you were younger?", options: ["used to", "use to", "using to", "were used to"], ans: "use to", exp: "Câu hỏi quá khứ với trợ động từ Did: Did + S + use to + V." },
      { type: "fill", q: "Chia động từ: My laptop is running slowly. I need to get the battery ______ (replace).", ans: "replaced", exp: "get + O + V3/ed -> replaced." },
      { type: "fill", q: "Chia động từ: Engineers working in shifts quickly become used to ______ (manage) tight schedules.", ans: "managing", exp: "become/be used to + V-ing -> managing." },
      { type: "fill", q: "Điền 1 từ: There ______ to be farmland here before the industrial park was built.", ans: "used", exp: "There used to be -> used." },
      { type: "fill", q: "Chia động từ: Hospitals must have their diagnostic equipment ______ (calibrate) regularly.", ans: "calibrated", exp: "have + O + V3/ed -> calibrated." },
      { type: "fill", q: "Chia động từ: It took her several weeks to get used to ______ (study) in an all-English environment.", ans: "studying", exp: "get used to + V-ing -> studying." }
    ]
  },
  {
    id: "g17",
    num: 17,
    badge: "Tuần 4 • Nâng cao",
    title: "Mệnh đề Phân từ (Participle Clauses) & Cụm danh từ học thuật",
    banAMethod: "Điều kiện rút gọn 2 mệnh đề thành Mệnh đề phân từ: Bắt buộc S₁ = S₂ (cùng chủ ngữ!). Nếu S₁ thực hiện hành động -> V-ing (hoặc Having + V3 nếu xảy ra trước). Nếu S₁ chịu tác động -> V3/ed.",
    summary: "Mệnh đề phân từ giúp nối hai mệnh đề có quan hệ nguyên nhân - kết quả hoặc trình tự thời gian mà không cần dùng liên từ rườm rà, nâng cao đáng kể độ súc tích trong Writing.",
    formulas: [
      { name: "Mệnh đề phân từ đầu câu (Cùng chủ ngữ S)", eq: "V-ing..., S + V (chủ động)  |  V3/ed..., S + V (bị động)  |  Having + V3..., S + V (xảy ra trước)", note: "Phủ định đặt 'Not' ngay trước phân từ: Not having enough time, ..." },
      { name: "Tính từ phân từ (-ing vs -ed)", eq: "V-ing (bản chất gây ra: alarming, challenging)  ≠  V-ed (cảm xúc/trạng thái bị tác động: alarmed, overwhelmed)", note: "VD: The statistics are alarming -> Policymakers are alarmed." },
      { name: "Cụm danh từ học thuật (Nominalization)", eq: "Adj + Noun + Prepositional Phrase / Participle Clause", note: "VD: The rapid depletion of natural resources caused by overconsumption." }
    ],
    ieltsTip: "Mở đầu câu giải pháp trong Writing Task 2 bằng: 'Faced with mounting plastic waste, governments must...' hoặc 'Having recognized the risks, ...' để ghi điểm ngữ pháp nâng cao.",
    traps: [
      "Lỗi treo phân từ (Dangling Participle) khi 2 vế khác chủ ngữ: 'Walking down the street, a car hit him' (xe không thể đi bộ -> SAI)."
    ],
    questions: [
      { type: "mcq", q: "______ with severe water shortages, the city introduced strict conservation rules.", options: ["Facing", "Faced", "Having face", "To face"], ans: "Faced", exp: "Chủ ngữ 'the city' bị đối mặt với tình trạng thiếu nước (bị động) -> V3/ed (Faced)." },
      { type: "mcq", q: "______ completed the preliminary trials, the scientists published their findings.", options: ["Have", "Having", "Had", "Being"], ans: "Having", exp: "Hành động hoàn thành trước hành động chính -> Having + V3." },
      { type: "mcq", q: "The rate of tropical deforestation is so ______ that urgent action is needed.", options: ["alarmed", "alarming", "alarm", "alarmingly"], ans: "alarming", exp: "Mô tả tính chất đáng báo động của sự việc -> V-ing (alarming)." },
      { type: "mcq", q: "______ sufficient empirical data, the team postponed the product launch.", options: ["Not having", "Having not", "Not have", "Didn't have"], ans: "Not having", exp: "Phủ định của mệnh đề phân từ: Not + V-ing -> Not having." },
      { type: "mcq", q: "Which sentence is grammatically CORRECT?", options: ["Analyzing the chart, the figures rose sharply.", "While we analyzed the chart, the figures rose sharply.", "Analyzing the chart, a clear trend appeared.", "Analyzed the chart, we saw a clear trend."], ans: "While we analyzed the chart, the figures rose sharply.", exp: "Hai vế khác chủ ngữ ('we' vs 'the figures/trend') nên không được rút gọn thành V-ing đầu câu." },
      { type: "fill", q: "Chia dạng đúng: ______ (recognize) the urgency of climate change, many firms are going green.", ans: "Recognizing", exp: "Chủ ngữ 'many firms' chủ động nhận ra -> Recognizing." },
      { type: "fill", q: "Chia dạng đúng: Many urban residents feel ______ (overwhelm) by constant noise and traffic.", ans: "overwhelmed", exp: "Cảm xúc/trạng thái của con người -> V-ed (overwhelmed)." },
      { type: "fill", q: "Điền 1 từ: A new ______ treatment plant is under construction near the river. (xử lý nước: water / waters)", ans: "water", exp: "Danh từ đứng trước làm định ngữ luôn ở dạng số ít -> water." },
      { type: "fill", q: "Chia dạng đúng: ______ (design) specifically for mobile screens, the app loads instantaneously.", ans: "Designed", exp: "Nghĩa bị động (Được thiết kế cho màn hình di động) -> Designed." },
      { type: "fill", q: "Chia dạng đúng: On ______ (arrive) at the campus, international students attend an orientation.", ans: "arriving", exp: "Cấu trúc 'On + V-ing' (= Ngay khi vừa làm gì) -> arriving." }
    ]
  },
  {
    id: "g18",
    num: 18,
    badge: "Tuần 4 • Nâng cao",
    title: "Cụm động từ cốt lõi (Phrasal Verbs) & Câu hỏi đuôi",
    banAMethod: "Quy tắc vị trí biến tân ngữ với Phrasal Verbs tách được: Nếu O là Danh từ -> đặt giữa hoặc sau đều đúng (turn on the light = turn the light on). Nếu O là Đại từ (it, them, him) -> BẮT BUỘC kẹp giữa (turn IT on).",
    summary: "Cụm động từ (Phrasal Verbs) xuất hiện dày đặc trong hội thoại IELTS Listening (Section 1–3) và giúp câu trả lời Speaking nghe tự nhiên như người bản xứ.",
    formulas: [
      { name: "Trật tự Tân ngữ với Phrasal Verbs", eq: "V + Particle + Noun  =  V + Noun + Particle  |  NHƯNG: V + Pronoun (it/them) + Particle", note: "CẤM viết 'pick up it' hay 'turn off them'." },
      { name: "Phrasal Verbs học thuật & đời sống cốt lõi", eq: "carry out (thực hiện) | put off (trì hoãn) | bring about (gây ra) | cut down on (cắt giảm) | put up with (chịu đựng)", note: "Nắm chắc 15 cụm này giúp tăng điểm Lexical Resource trong Speaking." },
      { name: "Câu hỏi đuôi (Question Tags)", eq: "Mệnh đề khẳng định, trợ V phủ định + S?  |  Let's..., shall we?  |  I am..., aren't I?", note: "Mệnh đề có từ phủ định (never, hardly, nobody, little) -> câu hỏi đuôi khẳng định." }
    ],
    ieltsTip: "Trong Speaking Part 1 & 3, dùng các cụm như 'cut down on fast food', 'take up a new hobby', 'put up with traffic congestion' để tăng độ tự nhiên.",
    traps: [
      "Đặt đại từ tân ngữ sau tiểu từ (take off them -> SAI, phải là take them off).",
      "Dùng đuôi phủ định sau 'Nobody / Hardly / Never' (Nobody came, didn't they? -> SAI, phải là 'did they?')."
    ],
    questions: [
      { type: "mcq", q: "These safety goggles are fogging up. I need to ______ and clean them.", options: ["take off them", "take them off", "take off", "them take off"], ans: "take them off", exp: "Tân ngữ là đại từ 'them' bắt buộc phải kẹp giữa động từ và tiểu từ -> take them off." },
      { type: "mcq", q: "Governments cannot ______ transitioning to renewable energy any longer.", options: ["put off", "put out", "put up", "put away"], ans: "put off", exp: "put off = trì hoãn (postpone)." },
      { type: "mcq", q: "The research institute is ______ out a large-scale study on air quality.", options: ["making", "carrying", "taking", "bringing"], ans: "carrying", exp: "carry out a study / research / an experiment = tiến hành nghiên cứu." },
      { type: "mcq", q: "Many commuters are trying to ______ down on fuel expenses by using buses.", options: ["cut", "turn", "put", "break"], ans: "cut", exp: "cut down on = cắt giảm." },
      { type: "mcq", q: "Nobody noticed the error in the dataset before the meeting, ______?", options: ["didn't they", "did they", "didn't he", "did he"], ans: "did they", exp: "'Nobody' mang nghĩa phủ định + dùng đại từ 'they' cho câu hỏi đuôi -> did they?" },
      { type: "fill", q: "Điền 1 tiểu từ: The outdoor sports tournament was called ______ due to heavy rain. (hủy bỏ)", ans: "off", exp: "call off = hủy bỏ -> off." },
      { type: "fill", q: "Điền 1 từ: Let's review our flashcards for ten minutes first, ______ we?", ans: "shall", exp: "Câu hỏi đuôi của cấu trúc 'Let's...' luôn là 'shall we?'." },
      { type: "fill", q: "Điền 1 tiểu từ: Urban residents have to put ______ with high noise levels every day. (chịu đựng)", ans: "up", exp: "put up with = chịu đựng -> up." },
      { type: "fill", q: "Điền 1 tiểu từ: The aging power generator broke ______ during the peak summer demand.", ans: "down", exp: "break down = hỏng hóc (máy móc/xe cộ) -> down." },
      { type: "fill", q: "Điền 1 từ: I am on the right track for IELTS 6.5, ______ I?", ans: "aren't", exp: "Câu hỏi đuôi của 'I am' ở thể khẳng định là 'aren't I?'." }
    ]
  }
];
