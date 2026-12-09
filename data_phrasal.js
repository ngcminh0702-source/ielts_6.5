/**
 * ============================================================================
 * IELTS 6.5 COMMAND CENTER — DATA MODULE: PHRASAL VERBS (100 CORE UNITS)
 * Repo: ngcminh0702-source/ielts_6.5
 * ============================================================================
 * Nguồn biên soạn: English Phrasal Verbs in Use — Intermediate
 * (Michael McCarthy & Felicity O'Dell, Cambridge — NotebookLM: Tài liệu IELTS).
 *
 * Tư duy Ban A: Giải mã Phrasal Verbs theo 8 Vector Tiểu từ (Particles) +
 * Quy tắc Tách được / Không tách được + Bảng ánh xạ từ đồng nghĩa học thuật (Paraphrase).
 */

window.PHRASAL_VECTORS_BAN_A = [
  { particle: "UP", vector: "↑ Tăng lên • Hoàn tất 100% • Xuất hiện", examples: "use up (dùng hết), set up (thành lập), come up with (nghĩ ra), bring up (đề cập)" },
  { particle: "DOWN", vector: "↓ Giảm xuống • Hỏng hóc • Ghi chép", examples: "cut down on (cắt giảm), break down (hỏng), turn down (từ chối), write down (ghi lại)" },
  { particle: "OUT", vector: "→ Ra ngoài • Cạn kiệt • Khám phá / Thực hiện", examples: "carry out (tiến hành), find out (tìm ra), run out of (cạn kiệt), work out (giải quyết)" },
  { particle: "OFF", vector: "✕ Rời đi • Hủy bỏ • Ngắt kết nối", examples: "put off (trì hoãn), call off (hủy bỏ), pay off (đền đáp), take off (cất cánh/tăng vọt)" },
  { particle: "ON", vector: "▶ Tiếp tục • Phụ thuộc • Bắt đầu đảm nhận", examples: "carry on (tiếp tục), rely on (phụ thuộc), take on (đảm nhận), move on (chuyển tiếp)" },
  { particle: "IN / INTO", vector: "↳ Đi vào • Điều tra • Tham gia", examples: "look into (điều tra), hand in (nộp bài), give in (nhượng bộ), fit in (hòa nhập)" },
  { particle: "OVER / THROUGH", vector: "↷ Xuyên suốt • Vượt qua • Kiểm soát", examples: "get over (vượt qua), go through (trải qua/xem kỹ), take over (tiếp quản), look over (rà soát)" },
  { particle: "BACK / AWAY", vector: "↩ Quay lại • Loại bỏ • Tránh né", examples: "cut back on (cắt giảm chi), hold back (kìm hãm), get away with (thoát tội), do away with (bãi bỏ)" }
];

window.PHRASAL_VERBS_DATA = [
  {
    id: "pv1",
    num: 1,
    badge: "Units 6–7 • Key Particle",
    title: "Tiểu từ UP (Hoàn tất 100%, Tăng trưởng & Khởi tạo)",
    logicNote: "Trong English Phrasal Verbs in Use (Units 6–7), UP mang 3 nghĩa cốt lõi: (1) Hướng lên/tăng (go up, speed up); (2) Hoàn thành sạch sẽ (use up, end up); (3) Xuất hiện/tạo mới (set up, come up with).",
    items: [
      { pv: "set up", grammar: "Tách được (Sep)", meaning: "Thành lập, thiết lập (công ty, hệ thống)", formalEq: "establish / found", example: "The institute set up a new laboratory to test food samples." },
      { pv: "come up with", grammar: "3 thành phần", meaning: "Nghĩ ra, đề xuất (ý tưởng, giải pháp)", formalEq: "devise / propose", example: "Engineers must come up with viable solutions to plastic waste." },
      { pv: "bring up", grammar: "Tách được (Sep)", meaning: "Nuôi dưỡng (con cái) / Đề cập (vấn đề)", formalEq: "raise / mention", example: "She brought up an important question during the seminar." },
      { pv: "use up", grammar: "Tách được (Sep)", meaning: "Dùng cạn kiệt, tiêu thụ hết", formalEq: "deplete / exhaust", example: "Rapid industrialization is using up global fossil fuel reserves." },
      { pv: "end up", grammar: "Không tách (Insep)", meaning: "Cuối cùng lại rơi vào kết cục nào đó", formalEq: "ultimately become", example: "Without strict recycling, tons of plastic end up in the ocean." },
      { pv: "give up", grammar: "Tách được (Sep)", meaning: "Từ bỏ (thói quen, nỗ lực)", formalEq: "abandon / quit", example: "He refused to give up his goal of achieving IELTS 6.5." },
      { pv: "make up", grammar: "Tách được (Sep)", meaning: "Chiếm tỷ lệ % / Bịa chuyện / Cấu thành", formalEq: "constitute / account for", example: "Renewable sources now make up 35% of the national grid." },
      { pv: "take up", grammar: "Tách được (Sep)", meaning: "Bắt đầu (sở thích) / Chiếm (thời gian, không gian)", formalEq: "start / occupy", example: "Many office workers take up badminton to stay healthy." },
      { pv: "keep up with", grammar: "3 thành phần", meaning: "Theo kịp (tốc độ, công nghệ)", formalEq: "stay abreast of", example: "Small businesses struggle to keep up with rapid AI developments." },
      { pv: "catch up with", grammar: "3 thành phần", meaning: "Bắt kịp (ai đó/tiến độ bị chậm)", formalEq: "reach the same level", example: "After missing a week, she studied hard to catch up with the class." }
    ]
  },
  {
    id: "pv2",
    num: 2,
    badge: "Units 8–9 • Key Particle",
    title: "Tiểu từ OUT & OFF (Thực hiện, Cạn kiệt & Hủy bỏ)",
    logicNote: "OUT diễn tả sự lộ ra bên ngoài, cạn sạch hoặc thực hiện trọn vẹn (carry out, find out, run out of). OFF diễn tả sự tách rời, trì hoãn hoặc hủy bỏ (put off, call off, pay off).",
    items: [
      { pv: "carry out", grammar: "Tách được (Sep)", meaning: "Tiến hành, thực hiện (nghiên cứu, khảo sát)", formalEq: "conduct / execute", example: "Scientists carried out extensive experiments to test the hypothesis." },
      { pv: "find out", grammar: "Tách được (Sep)", meaning: "Tìm ra, phát hiện thông tin", formalEq: "discover / ascertain", example: "Consumers want to find out where their food originates." },
      { pv: "point out", grammar: "Tách được (Sep)", meaning: "Chỉ ra, nhấn mạnh một thực tế", formalEq: "indicate / highlight", example: "Critics point out that high tuition fees worsen inequality." },
      { pv: "work out", grammar: "Tách được (Sep)", meaning: "Tính toán ra / Giải quyết / Tập thể dục", formalEq: "calculate / resolve", example: "We need to work out the exact cost of the solar project." },
      { pv: "run out of", grammar: "3 thành phần", meaning: "Cạn kiệt, hết sạch (tài nguyên, thời gian)", formalEq: "exhaust / deplete", example: "The world may run out of cheap oil within a few decades." },
      { pv: "turn out", grammar: "Không tách (Insep)", meaning: "Hóa ra là, kết quả là", formalEq: "prove to be", example: "The new traffic policy turned out to be highly effective." },
      { pv: "put off", grammar: "Tách được (Sep)", meaning: "Trì hoãn sang lúc khác", formalEq: "postpone / defer", example: "Governments must not put off addressing climate change." },
      { pv: "call off", grammar: "Tách được (Sep)", meaning: "Hủy bỏ (sự kiện, kế hoạch)", formalEq: "cancel", example: "The outdoor tournament was called off due to the storm." },
      { pv: "pay off", grammar: "Không tách (Insep)", meaning: "Mang lại thành quả xứng đáng / Trả hết nợ", formalEq: "yield results / settle", example: "Six months of daily dictation will definitely pay off." },
      { pv: "take off", grammar: "Không tách (Insep)", meaning: "Tăng vọt, thành công nhanh / Cất cánh", formalEq: "surge / flourish", example: "Online shopping took off rapidly after 2020." }
    ]
  },
  {
    id: "pv3",
    num: 3,
    badge: "Units 10–12 • Key Particle",
    title: "Tiểu từ DOWN, ON & OVER (Cắt giảm, Tiếp tục & Vượt qua)",
    logicNote: "DOWN = giảm thiểu, từ chối, hỏng hóc. ON = duy trì liên tục, phụ thuộc. OVER = vượt qua chướng ngại hoặc kiểm soát toàn bộ.",
    items: [
      { pv: "cut down on", grammar: "3 thành phần", meaning: "Cắt giảm lượng tiêu thụ", formalEq: "reduce / curtail", example: "Doctors advise patients to cut down on processed sugar." },
      { pv: "break down", grammar: "Không tách (Insep)", meaning: "Hỏng hóc (máy móc) / Phân hủy / Chia nhỏ vấn đề", formalEq: "malfunction / decompose", example: "Plastic waste takes centuries to break down naturally." },
      { pv: "turn down", grammar: "Tách được (Sep)", meaning: "Từ chối (lời đề nghị) / Vặn nhỏ âm lượng", formalEq: "reject / decline", example: "The city council turned down the proposal for a new highway." },
      { pv: "slow down", grammar: "Tách được (Sep)", meaning: "Làm chậm lại (tăng trưởng, tốc độ)", formalEq: "decelerate", example: "High inflation tends to slow down economic growth." },
      { pv: "rely on", grammar: "Không tách (Insep)", meaning: "Phụ thuộc vào, tin cậy vào", formalEq: "depend on", example: "Many developing nations still rely heavily on coal power." },
      { pv: "carry on", grammar: "Không tách (Insep)", meaning: "Tiếp tục làm gì đó", formalEq: "continue / persist", example: "Despite minor setbacks, researchers carried on with the trial." },
      { pv: "take on", grammar: "Tách được (Sep)", meaning: "Đảm nhận (trách nhiệm) / Tuyển dụng thêm", formalEq: "assume / recruit", example: "Tech companies are taking on more AI specialists this year." },
      { pv: "get over", grammar: "Không tách (Insep)", meaning: "Vượt qua (khó khăn, sốc văn hóa, bệnh tật)", formalEq: "overcome / recover from", example: "Local mentors help students get over culture shock quickly." },
      { pv: "take over", grammar: "Tách được (Sep)", meaning: "Tiếp quản, thay thế quyền kiểm soát", formalEq: "assume control / replace", example: "Automated robots have taken over many routine factory tasks." },
      { pv: "go over", grammar: "Không tách (Insep)", meaning: "Xem lại, rà soát cẩn thận", formalEq: "review / examine", example: "Always go over your essay to eliminate grammar mistakes." }
    ]
  },
  {
    id: "pv4",
    num: 4,
    badge: "Units 14 & 19 • Key Verbs",
    title: "Động từ gốc GET & TAKE (Tần suất cao nhất Speaking)",
    logicNote: "GET và TAKE kết hợp với các tiểu từ tạo ra bộ cụm động từ tự nhiên nhất trong IELTS Speaking Part 1–3 và Listening Section 1–2.",
    items: [
      { pv: "get rid of", grammar: "3 thành phần", meaning: "Loại bỏ hoàn toàn thứ không mong muốn", formalEq: "eliminate / eradicate", example: "Cities need effective policies to get rid of single-use plastics." },
      { pv: "get on with", grammar: "3 thành phần", meaning: "Hòa thuận với ai / Tiếp tục công việc", formalEq: "have a good relationship", example: "She gets on very well with all her laboratory colleagues." },
      { pv: "get across", grammar: "Tách được (Sep)", meaning: "Truyền đạt rõ ràng ý tưởng cho người khác hiểu", formalEq: "convey / communicate", example: "Diagrams help scientists get complex ideas across clearly." },
      { pv: "get by", grammar: "Không tách (Insep)", meaning: "Xoay xở đủ sống (tiền bạc / ngoại ngữ)", formalEq: "manage / survive", example: "With a tight student budget, it is hard to get by in London." },
      { pv: "get away with", grammar: "3 thành phần", meaning: "Làm sai nhưng thoát phạt", formalEq: "escape punishment for", example: "Factories must not get away with polluting local rivers." },
      { pv: "take into account", grammar: "Cụm cố định", meaning: "Cân nhắc, tính đến yếu tố nào đó", formalEq: "consider / factor in", example: "Policymakers must take environmental costs into account." },
      { pv: "take part in", grammar: "3 thành phần", meaning: "Tham gia vào (hoạt động, giải đấu)", formalEq: "participate in", example: "Over fifty players took part in the badminton tournament." },
      { pv: "take place", grammar: "Không tách (Insep)", meaning: "Diễn ra, xảy ra (sự kiện có kế hoạch)", formalEq: "occur / happen", example: "The international climate summit will take place in November." },
      { pv: "take advantage of", grammar: "Cụm cố định", meaning: "Tận dụng tối đa cơ hội / lợi thế", formalEq: "utilize / exploit", example: "Students should take advantage of free digital libraries." },
      { pv: "take after", grammar: "Không tách (Insep)", meaning: "Giống ai đó trong gia đình (tính cách/ngoại hình)", formalEq: "resemble", example: "He takes after his mother in his analytical approach to study." }
    ]
  },
  {
    id: "pv5",
    num: 5,
    badge: "Units 17–18 • Key Verbs",
    title: "Động từ gốc PUT & MAKE (Diễn đạt Hành động & Lập luận)",
    logicNote: "PUT mang ý nghĩa đặt/chuyển vị trí hoặc trạng thái (put up with, put forward). MAKE mang ý nghĩa tạo ra, bù đắp hoặc hiểu được (make up for, make out).",
    items: [
      { pv: "put up with", grammar: "3 thành phần", meaning: "Chịu đựng (tiếng ồn, tắc đường, bất công)", formalEq: "tolerate / endure", example: "Urban residents have to put up with heavy traffic every day." },
      { pv: "put forward", grammar: "Tách được (Sep)", meaning: "Đề xuất, đưa ra (ý kiến, giả thuyết)", formalEq: "propose / submit", example: "The researchers put forward a new theory on sleep retention." },
      { pv: "put aside", grammar: "Tách được (Sep)", meaning: "Dành dụm (tiền, thời gian) / Gác sang một bên", formalEq: "save / reserve", example: "You should put aside two hours daily for IELTS preparation." },
      { pv: "put down to", grammar: "3 thành phần", meaning: "Quy nguyên nhân là do cái gì", formalEq: "attribute to", example: "Experts put the rise in obesity down to sedentary lifestyles." },
      { pv: "put out", grammar: "Tách được (Sep)", meaning: "Dập tắt (lửa) / Phát hành (thông báo)", formalEq: "extinguish / issue", example: "Firefighters worked for hours to put out the forest fire." },
      { pv: "make up for", grammar: "3 thành phần", meaning: "Bù đắp cho (thiếu sót, tổn thất)", formalEq: "compensate for", example: "High Reading scores can make up for a lower Writing band." },
      { pv: "make out", grammar: "Tách được (Sep)", meaning: "Nghe rõ / Nhìn rõ / Hiểu được điều khó thấy", formalEq: "discern / distinguish", example: "In fast speech, it is hard to make out weak forms like 'for'." },
      { pv: "make use of", grammar: "Cụm cố định", meaning: "Tận dụng, sử dụng hiệu quả", formalEq: "utilize", example: "Solar farms make use of vast, uninhabited desert areas." },
      { pv: "make sense of", grammar: "Cụm cố định", meaning: "Hiểu rõ bản chất của vấn đề phức tạp", formalEq: "comprehend", example: "Formulas help science students make sense of English grammar." },
      { pv: "make room for", grammar: "Cụm cố định", meaning: "Nhường chỗ cho (công trình mới — Task 1 Map)", formalEq: "make way for", example: "The old warehouse was demolished to make room for a park." }
    ]
  },
  {
    id: "pv6",
    num: 6,
    badge: "Units 13, 15, 20 • Key Verbs",
    title: "Động từ gốc COME, GO & TURN (Biến đổi & Phát sinh)",
    logicNote: "Nhóm động từ diễn tả sự tình cờ phát hiện (come across), trải qua quá trình (go through), và thay đổi trạng thái (turn into).",
    items: [
      { pv: "come across", grammar: "Không tách (Insep)", meaning: "Tình cờ bắt gặp (từ mới, tài liệu, người)", formalEq: "encounter by chance", example: "When you come across an unfamiliar word, save it to SRS." },
      { pv: "come down to", grammar: "3 thành phần", meaning: "Quy chung lại, cốt lõi nằm ở", formalEq: "boil down to", example: "Success in IELTS ultimately comes down to daily consistency." },
      { pv: "come about", grammar: "Không tách (Insep)", meaning: "Xảy ra, hình thành như thế nào", formalEq: "occur / arise", example: "How did the shift toward remote working come about?" },
      { pv: "go through", grammar: "Không tách (Insep)", meaning: "Trải qua (khó khăn) / Kiểm tra kỹ từng mục", formalEq: "experience / examine", example: "Newcomers often go through a period of culture shock." },
      { pv: "go ahead with", grammar: "3 thành phần", meaning: "Tiến hành thực hiện kế hoạch đã định", formalEq: "proceed with", example: "The government decided to go ahead with the high-speed rail." },
      { pv: "go down", grammar: "Không tách (Insep)", meaning: "Giảm xuống (giá cả, số lượng)", formalEq: "decrease / decline", example: "The price of solar panels has gone down dramatically." },
      { pv: "go up", grammar: "Không tách (Insep)", meaning: "Tăng lên (chi phí, nhiệt độ)", formalEq: "increase / rise", example: "Living expenses in major cities continue to go up every year." },
      { pv: "turn into", grammar: "Không tách (Insep)", meaning: "Biến thành, chuyển hóa thành", formalEq: "transform into", example: "The historic center was turned into a pedestrian zone." },
      { pv: "turn up", grammar: "Không tách (Insep)", meaning: "Xuất hiện, có mặt / Tăng âm lượng", formalEq: "appear / arrive", example: "Only half of the invited guests turned up at the seminar." },
      { pv: "turn to", grammar: "Không tách (Insep)", meaning: "Tìm đến sự giúp đỡ / Chuyển sang giải pháp khác", formalEq: "resort to / consult", example: "Many countries are turning to renewable power for energy security." }
    ]
  },
  {
    id: "pv7",
    num: 7,
    badge: "Units 16 & 21 • Academic Core",
    title: "Động từ gốc BRING, LOOK & SET (Nhân quả & Nghiên cứu)",
    logicNote: "Bộ cụm động từ học thuật cốt lõi cực mạnh cho IELTS Writing Task 2 và Reading (bring about = cause, look into = investigate).",
    items: [
      { pv: "bring about", grammar: "Tách được (Sep)", meaning: "Gây ra, mang lại (sự thay đổi lớn)", formalEq: "cause / trigger", example: "Artificial intelligence has brought about a paradigm shift in work." },
      { pv: "bring in", grammar: "Tách được (Sep)", meaning: "Ban hành (luật mới) / Mang lại (doanh thu)", formalEq: "introduce / enact", example: "Authorities should bring in stricter laws on industrial waste." },
      { pv: "bring down", grammar: "Tách được (Sep)", meaning: "Làm giảm xuống (lạm phát, chi phí, khí thải)", formalEq: "lower / reduce", example: "Mass production helped bring down the cost of electric cars." },
      { pv: "look into", grammar: "Không tách (Insep)", meaning: "Điều tra, nghiên cứu kỹ lưỡng", formalEq: "investigate / examine", example: "Scientists are looking into alternative battery storage methods." },
      { pv: "look forward to", grammar: "3 thành phần (+V-ing)", meaning: "Mong đợi điều gì trong tương lai", formalEq: "anticipate", example: "I am looking forward to achieving Band 6.5 next year." },
      { pv: "look up to", grammar: "3 thành phần", meaning: "Ngưỡng mộ, kính trọng ai đó", formalEq: "admire / respect", example: "Young researchers look up to mentors with strong integrity." },
      { pv: "look after", grammar: "Không tách (Insep)", meaning: "Chăm sóc (trẻ em, người già, sức khỏe)", formalEq: "care for / tend to", example: "In extended families, grandparents often look after young children." },
      { pv: "set off", grammar: "Không tách (Insep)", meaning: "Khởi hành chuyến đi / Kích hoạt (chuỗi phản ứng)", formalEq: "depart / trigger", example: "We set off at 6 AM to avoid morning traffic congestion." },
      { pv: "set out", grammar: "Không tách (Insep)", meaning: "Trình bày rõ mục tiêu / Bắt đầu thực hiện kế hoạch", formalEq: "outline / aim to", example: "The report sets out clear guidelines for food safety compliance." },
      { pv: "set back", grammar: "Tách được (Sep)", meaning: "Làm trì trệ, cản trở tiến độ", formalEq: "delay / hinder", example: "Funding cuts severely set back the renewable grid project." }
    ]
  },
  {
    id: "pv8",
    num: 8,
    badge: "Units 31–36 • Work & Study",
    title: "Chủ đề Công việc, Học tập & Thi cử (IELTS Part 1–3)",
    logicNote: "Tổng hợp từ cụm bài Work, Business, Studying & Exams trong sách — xuất hiện dày đặc trong Listening Section 3 và Speaking.",
    items: [
      { pv: "hand in", grammar: "Tách được (Sep)", meaning: "Nộp bài (bài tập, báo cáo, đơn)", formalEq: "submit", example: "Students must hand in their research proposals by Friday." },
      { pv: "drop out of", grammar: "3 thành phần", meaning: "Bỏ học giữa chừng / Rút khỏi khóa học", formalEq: "withdraw from", example: "Rising tuition fees force some students to drop out of college." },
      { pv: "fall behind", grammar: "Không tách (Insep)", meaning: "Bị tụt lại phía sau tiến độ", formalEq: "lag behind", example: "If you skip daily reviews, you will quickly fall behind." },
      { pv: "brush up on", grammar: "3 thành phần", meaning: "Ôn lại, trau dồi lại kiến thức đã học", formalEq: "refresh / revise", example: "I need to brush up on conditional sentences before the test." },
      { pv: "figure out", grammar: "Tách được (Sep)", meaning: "Tìm ra lời giải, hiểu ra cách vận hành", formalEq: "solve / determine", example: "It took engineers two days to figure out the software bug." },
      { pv: "burn out", grammar: "Không tách (Insep)", meaning: "Kiệt sức vì làm việc/học tập quá tải", formalEq: "become exhausted", example: "Working late without rest causes many professionals to burn out." },
      { pv: "lay off", grammar: "Tách được (Sep)", meaning: "Sa thải nhân viên (do cắt giảm kinh tế)", formalEq: "dismiss / make redundant", example: "During a recession, companies may be forced to lay off staff." },
      { pv: "step down", grammar: "Không tách (Insep)", meaning: "Từ chức, rời vị trí lãnh đạo", formalEq: "resign", example: "The chief executive decided to step down after ten years." },
      { pv: "deal with", grammar: "Không tách (Insep)", meaning: "Giải quyết, xử lý (vấn đề, khách hàng)", formalEq: "handle / address", example: "Authorities need a comprehensive plan to deal with air pollution." },
      { pv: "back up", grammar: "Tách được (Sep)", meaning: "Sao lưu dữ liệu / Ủng hộ bằng bằng chứng", formalEq: "support / corroborate", example: "Always back up your arguments in Task 2 with clear examples." }
    ]
  },
  {
    id: "pv9",
    num: 9,
    badge: "Units 37–46 • Money, Tech & Society",
    title: "Chủ đề Tài chính, Công nghệ & Xã hội Hiện đại",
    logicNote: "Bộ Phrasal Verbs thực chiến cho các đề tài Kinh tế, Tiêu dùng, Mạng Internet và Chính sách xã hội.",
    items: [
      { pv: "cut back on", grammar: "3 thành phần", meaning: "Cắt giảm mạnh chi tiêu / ngân sách", formalEq: "reduce spending on", example: "Families often cut back on leisure travel during high inflation." },
      { pv: "save up", grammar: "Tách được (Sep)", meaning: "Tiết kiệm tiền dần cho mục tiêu lớn", formalEq: "accumulate savings", example: "Young couples have to save up for years to afford a mortgage." },
      { pv: "pay back", grammar: "Tách được (Sep)", meaning: "Hoàn trả lại tiền đã vay", formalEq: "repay", example: "Graduates sometimes spend a decade paying back student loans." },
      { pv: "run up", grammar: "Tách được (Sep)", meaning: "Tích lũy khoản nợ / hóa đơn lớn", formalEq: "accumulate (debts)", example: "Impulsive online shopping can make consumers run up huge debts." },
      { pv: "log in / out", grammar: "Không tách (Insep)", meaning: "Đăng nhập / Đăng xuất hệ thống", formalEq: "sign in / sign out", example: "Users must use two-factor authentication to log in securely." },
      { pv: "scroll through", grammar: "Không tách (Insep)", meaning: "Lướt màn hình (mạng xã hội, tin tức)", formalEq: "browse", example: "Many teenagers spend hours scrolling through short videos at night." },
      { pv: "phase out", grammar: "Tách được (Sep)", meaning: "Loại bỏ dần dần theo lộ trình (xe xăng, than đá)", formalEq: "gradually abolish", example: "Several European nations plan to phase out petrol cars by 2035." },
      { pv: "do away with", grammar: "3 thành phần", meaning: "Bãi bỏ hoàn toàn (quy định lỗi thời)", formalEq: "abolish / eliminate", example: "Digital ticketing has done away with paper boarding passes." },
      { pv: "crack down on", grammar: "3 thành phần", meaning: "Trấn áp, xử lý mạnh tay (tội phạm, ô nhiễm)", formalEq: "enforce strict penalties", example: "Governments must crack down on illegal industrial dumping." },
      { pv: "stand up for", grammar: "3 thành phần", meaning: "Bảo vệ, lên tiếng ủng hộ (quyền lợi, môi trường)", formalEq: "defend / advocate", example: "Consumer groups stand up for transparent food labeling." }
    ]
  },
  {
    id: "pv10",
    num: 10,
    badge: "Units 47–65 • Health, Travel & Academic",
    title: "Chủ đề Sức khỏe, Di chuyển & Paraphrase Học thuật",
    logicNote: "Nhóm Phrasal Verbs tần suất cao trong Reading & Listening học thuật, giúp bạn bắt nhịp Paraphrase nhanh trong phòng thi.",
    items: [
      { pv: "come down with", grammar: "3 thành phần", meaning: "Bắt đầu mắc bệnh nhẹ (cảm, cúm)", formalEq: "contract (an illness)", example: "Elderly people easily come down with winter respiratory infections." },
      { pv: "pass away", grammar: "Không tách (Insep)", meaning: "Qua đời (cách nói trang trọng)", formalEq: "die", example: "Life expectancy has risen, so fewer people pass away prematurely." },
      { pv: "build up", grammar: "Tách được (Sep)", meaning: "Tích tụ dần / Xây dựng (sức bền, lòng tin)", formalEq: "accumulate / develop", example: "Toxic microplastics can build up in marine food chains." },
      { pv: "wear off", grammar: "Không tách (Insep)", meaning: "Giảm dần tác dụng (thuốc, sự hào hứng)", formalEq: "fade / diminish", example: "Once the honeymoon excitement wears off, culture shock begins." },
      { pv: "check in / out", grammar: "Không tách (Insep)", meaning: "Làm thủ tục nhận/trả phòng, lên máy bay", formalEq: "register / depart", example: "Passengers should check in at least two hours before departure." },
      { pv: "hold up", grammar: "Tách được (Sep)", meaning: "Làm tắc nghẽn, gây chậm trễ giao thông", formalEq: "delay / obstruct", example: "Roadworks on the main bridge held up morning commuters." },
      { pv: "stem from", grammar: "Không tách (Insep)", meaning: "Bắt nguồn từ (nguyên nhân gốc rễ)", formalEq: "originate from / result from", example: "Many urban health problems stem from poor air quality." },
      { pv: "account for", grammar: "Không tách (Insep)", meaning: "Chiếm tỷ lệ % / Giải thích nguyên nhân", formalEq: "constitute / explain", example: "Agriculture accounts for roughly 70% of global freshwater use." },
      { pv: "result in", grammar: "Không tách (Insep)", meaning: "Dẫn đến, gây ra hệ quả", formalEq: "lead to / cause", example: "Chronic sleep deprivation can result in impaired concentration." },
      { pv: "sum up", grammar: "Tách được (Sep)", meaning: "Tóm tắt lại ý chính", formalEq: "summarize / conclude", example: "To sum up, balanced public investment ensures sustainable growth." }
    ]
  }
];
