/**
 * ============================================================================
 * IELTS 6.5 COMMAND CENTER — DATA MODULE: READING LAB (8 ACADEMIC PASSAGES)
 * Repo: ngcminh0702-source/ielts_6.5
 * ============================================================================
 * Nguồn biên soạn: Complete IELTS 5.0–6.5 (Units 1–8), Collins Reading for IELTS,
 * The Official Cambridge Guide to IELTS (NotebookLM: Tài liệu IELTS).
 * Thiết kế theo tư duy Ban A: Quét từ khóa định vị (Scanning), Bảng ánh xạ
 * Paraphrase, và Logic mệnh đề Bool phân biệt TRUE / FALSE / NOT GIVEN.
 */

window.READING_PLAYBOOK_BAN_A = [
  {
    step: "Bước 1: Đọc Câu hỏi & Khoanh Từ khóa Neo (30 giây)",
    title: "Chọn Từ khóa Cố định (Tên riêng, Năm, Số liệu, Thuật ngữ)",
    desc: "Không đọc dịch cả bài từ đầu đến cuối! Đọc câu hỏi trước, gạch chân từ khóa khó bị biến đổi (số liệu, danh từ riêng, thuật ngữ chuyên ngành) để định vị đúng tọa độ đoạn văn trong 10 giây."
  },
  {
    step: "Bước 2: Ánh xạ Paraphrase (Đồng nghĩa Biến hình)",
    title: "Tìm biểu thức tương đương thay vì tìm từ y hệt",
    desc: "IELTS luôn đổi vỏ ngôn từ: 'prohibited' -> 'not permitted'; 'a third' -> '33%'; 'elderly residents' -> 'older people'. So khớp nghĩa của cả cụm danh từ/động từ."
  },
  {
    step: "Bước 3: Thuật toán Logic Bool cho T/F/NG & Y/N/NG",
    title: "TRUE (A = B) • FALSE (A ≠ B) • NOT GIVEN (A ∩ B = ∅)",
    desc: "TRUE: Bài đọc khẳng định trùng khớp mệnh đề câu hỏi. FALSE: Bài đọc nêu thông tin TRÁI NGƯỢC trực tiếp (phủ định). NOT GIVEN: Không có dữ kiện chứng minh đúng hay sai — cấm tự suy diễn!"
  },
  {
    step: "Bước 4: Kỷ luật 20 Phút/Bài & Nạp Từ mới sang SRS",
    title: "Đạt Aim ≥ 75% (tương đương Band 7.0 Reading)",
    desc: "Bấm đồng hồ 20 phút/bài để rèn tốc độ thi thật. Bấm trực tiếp vào các từ học thuật trong bài đọc để nghe phát âm và lưu thẳng vào kho SRS của vocab.html."
  }
];

window.READING_8_DATA = [
  {
    id: "r1",
    source: "Complete IELTS 5.0–6.5 • Unit 1",
    level: "Nền tảng 5.5",
    timeLimitMin: 15,
    title: "Culture Shock & Adapting to a New Environment",
    paragraphs: [
      "Moving to a foreign country to pursue higher education or career opportunities is an exciting milestone, yet many newcomers experience a psychological phenomenon known as culture shock. Rather than being a clinical medical illness, culture shock refers to the feelings of disorientation, anxiety, and frustration that arise when an individual is suddenly immersed in an unfamiliar cultural environment without their usual social support network.",
      "Psychologists generally divide cultural adaptation into four distinct stages. The first is the 'honeymoon phase', during which everything in the host country appears fascinating, welcoming, and novel. However, once the initial excitement fades after a few weeks, individuals enter the 'negotiation phase'. At this stage, minor daily inconveniences—such as language barriers, unfamiliar academic expectations, or different public transport systems—can trigger homesickness and irritability.",
      "Over time, most sojourners progress to the 'adjustment phase', where they begin to understand local customs, establish predictable daily routines, and develop effective problem-solving strategies. Finally, in the 'mastery phase', individuals feel comfortable functioning in the new culture while retaining their own cultural identity. Universities can significantly accelerate this adaptation process by organizing orientation seminars and pairing international students with experienced local mentors."
    ],
    paraphrases: [
      { qWord: "severe medical disease", textWord: "Rather than being a clinical medical illness (Phủ định trực tiếp)", logicNote: "FALSE (A ≠ B)" },
      { qWord: "find the host country interesting", textWord: "everything in the host country appears fascinating and novel", logicNote: "TRUE (A = B)" },
      { qWord: "fail to reach the mastery phase", textWord: "Không đề cập tỷ lệ thất bại ở giai đoạn cuối", logicNote: "NOT GIVEN (A ∩ B = ∅)" },
      { qWord: "adapt more quickly", textWord: "accelerate this adaptation process", logicNote: "TRUE (Paraphrase động từ)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Culture shock is classified by doctors as a severe medical disease.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 1 ghi rõ: 'Rather than being a clinical medical illness, culture shock refers to...' -> Trái ngược trực tiếp với mệnh đề câu hỏi nên là FALSE."
      },
      {
        type: "mcq",
        q: "2. During the honeymoon phase, newcomers find the host country interesting.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 2: 'during which everything in the host country appears fascinating, welcoming, and novel' -> Khớp nghĩa nên là TRUE."
      },
      {
        type: "mcq",
        q: "3. Most international students fail to reach the mastery phase.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Đoạn 3 chỉ nêu 'most sojourners progress to the adjustment phase', hoàn toàn không nhắc tới tỷ lệ thất bại ở mastery phase -> NOT GIVEN."
      },
      {
        type: "mcq",
        q: "4. Local mentors can help international students adapt more quickly.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Câu cuối đoạn 3: 'Universities can significantly accelerate this adaptation process by... pairing international students with experienced local mentors' -> TRUE."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: During the negotiation phase, daily difficulties such as language ______ can cause homesickness.",
        ans: "barriers",
        exp: "Đoạn 2: 'minor daily inconveniences—such as language barriers...' -> barriers."
      }
    ]
  },
  {
    id: "r2",
    source: "Complete IELTS 5.0–6.5 • Unit 2",
    level: "Nền tảng 5.5",
    timeLimitMin: 15,
    title: "Organic Food: Farming Methods, Nutrition & Ecology",
    paragraphs: [
      "Over the past two decades, consumer demand for organic food has surged across industrialized nations. Organic agriculture relies on ecological processes, biodiversity, and natural cycles adapted to local conditions, rather than the use of synthetic fertilizers, chemical pesticides, or genetically modified organisms. Proponents argue that these traditional methods preserve long-term soil fertility and prevent groundwater contamination.",
      "A central debate among nutritionists is whether organic produce is substantially healthier than conventionally grown food. Several large-scale scientific reviews have found that while organic crops contain lower pesticide residues and slightly higher levels of certain antioxidants, the overall differences in vitamin and mineral content are relatively minor. Consequently, public health authorities emphasize that eating plenty of fruits and vegetables—whether organic or conventional—is far more important than the farming method.",
      "Nevertheless, environmental scientists highlight clear ecological benefits. Organic farms typically support thirty percent higher biodiversity, including vital pollinators such as bees and butterflies, compared to conventional farms. However, the main barrier to widespread adoption remains lower crop yields and higher retail prices, which limit access for low-income households."
    ],
    paraphrases: [
      { qWord: "prohibits genetically modified organisms", textWord: "rather than the use of... genetically modified organisms", logicNote: "TRUE (A = B)" },
      { qWord: "twice as many vitamins", textWord: "overall differences in vitamin and mineral content are relatively minor", logicNote: "FALSE (A ≠ B)" },
      { qWord: "attract more pollinating insects", textWord: "thirty percent higher biodiversity, including vital pollinators such as bees", logicNote: "TRUE (A = B)" },
      { qWord: "governments plan to subsidize", textWord: "Không nhắc tới kế hoạch trợ giá của chính phủ", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Organic farming prohibits the use of genetically modified organisms.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 1: 'rather than the use of synthetic fertilizers, chemical pesticides, or genetically modified organisms' -> TRUE."
      },
      {
        type: "mcq",
        q: "2. Organic vegetables contain twice as many vitamins as conventional ones.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 2: 'the overall differences in vitamin and mineral content are relatively minor' -> Trái ngược với 'twice as many' nên là FALSE."
      },
      {
        type: "mcq",
        q: "3. Organic farms attract more pollinating insects than conventional farms.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 3: 'Organic farms typically support thirty percent higher biodiversity, including vital pollinators such as bees and butterflies' -> TRUE."
      },
      {
        type: "mcq",
        q: "4. Governments plan to subsidize organic food prices next year.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Đoạn 3 chỉ nhắc giá bán lẻ cao là rào cản, không đề cập bất kỳ kế hoạch trợ giá nào -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: Lower crop ______ and higher prices prevent low-income families from buying organic food.",
        ans: "yields",
        exp: "Đoạn 3: 'remains lower crop yields and higher retail prices' -> yields."
      }
    ]
  },
  {
    id: "r3",
    source: "Complete IELTS 5.0–6.5 • Unit 3",
    level: "Nền tảng 6.0",
    timeLimitMin: 18,
    title: "Language Acquisition: Why Don't Babies Talk Like Adults?",
    paragraphs: [
      "Within the first two years of life, human infants accomplish a remarkable intellectual feat: they acquire the foundations of their native language without formal instruction. While adults often struggle for years to master a foreign grammar system, toddlers absorb complex sentence structures effortlessly simply by listening to and interacting with caregivers in daily life.",
      "Linguists have discovered that babies are born as 'citizens of the world', capable of distinguishing all eight hundred sounds used across human languages. However, by around ten months of age, the infant brain undergoes a process known as neural pruning. It becomes highly specialized in recognizing the specific phonemes of the language spoken at home, while gradually losing the ability to hear subtle sound distinctions from unfamiliar foreign languages.",
      "Furthermore, the physical anatomy of a newborn's vocal tract initially resembles that of non-human primates, preventing them from articulating clear vowels. As the larynx descends during the first year and motor control improves, babies progress from cooing and babbling to producing their first meaningful words around their first birthday."
    ],
    paraphrases: [
      { qWord: "only hear parents' native language", textWord: "capable of distinguishing all eight hundred sounds used across human languages", logicNote: "NO / FALSE (A ≠ B)" },
      { qWord: "better at native sounds at 10 months", textWord: "specialized in recognizing the specific phonemes of the language spoken at home", logicNote: "YES / TRUE (A = B)" },
      { qWord: "vocal tract prevents clear vowels", textWord: "preventing them from articulating clear vowels", logicNote: "YES / TRUE (A = B)" },
      { qWord: "bilingual babies speak later", textWord: "Không đề cập trẻ song ngữ nói muộn hơn", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Newborns can only hear the sounds of their parents' native language.",
        options: ["YES", "NO", "NOT GIVEN"],
        ans: "NO",
        exp: "Đoạn 2: 'capable of distinguishing all eight hundred sounds used across human languages' -> Trái ngược hoàn toàn nên là NO."
      },
      {
        type: "mcq",
        q: "2. At ten months old, babies become better at recognizing native language sounds.",
        options: ["YES", "NO", "NOT GIVEN"],
        ans: "YES",
        exp: "Đoạn 2: 'by around ten months of age... becomes highly specialized in recognizing the specific phonemes of the language spoken at home' -> YES."
      },
      {
        type: "mcq",
        q: "3. A newborn's vocal tract prevents them from pronouncing clear vowels.",
        options: ["YES", "NO", "NOT GIVEN"],
        ans: "YES",
        exp: "Đoạn 3: 'physical anatomy of a newborn's vocal tract... preventing them from articulating clear vowels' -> YES."
      },
      {
        type: "mcq",
        q: "4. Bilingual babies start speaking six months later than monolingual babies.",
        options: ["YES", "NO", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Bài đọc không hề so sánh tốc độ biết nói giữa trẻ song ngữ và đơn ngữ -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: Around ten months of age, the baby's brain goes through a process called neural ______.",
        ans: "pruning",
        exp: "Đoạn 2: 'undergoes a process known as neural pruning' -> pruning."
      }
    ]
  },
  {
    id: "r4",
    source: "Complete IELTS 5.0–6.5 • Unit 4",
    level: "Nền tảng 6.0",
    timeLimitMin: 18,
    title: "The World Wide Web from Its Origins at CERN",
    paragraphs: [
      "Although many people use the terms 'Internet' and 'World Wide Web' interchangeably, they refer to two distinct technologies. The Internet is the global physical network of interconnected computers and fiber-optic cables, which originated from a 1960s military and academic research project. By contrast, the World Wide Web is an information-sharing software system built on top of the Internet.",
      "The Web was invented in 1989 by British computer scientist Tim Berners-Lee while working at CERN, the European physics laboratory in Switzerland. At the time, thousands of researchers at CERN used incompatible computer systems, making it frustratingly difficult to share experimental data. Berners-Lee proposed a universal hypertext system that linked documents together via clickable links.",
      "Crucially, Berners-Lee and CERN decided in 1993 to make the underlying Web protocols royalty-free and open to everyone. Had they patented the technology for commercial profit, the Web might have fragmented into competing private networks rather than becoming the ubiquitous global platform we rely on today."
    ],
    paraphrases: [
      { qWord: "exact same system", textWord: "refer to two distinct technologies", logicNote: "FALSE (A ≠ B)" },
      { qWord: "help CERN scientists share data", textWord: "difficult to share experimental data. Berners-Lee proposed a universal hypertext system", logicNote: "TRUE (A = B)" },
      { qWord: "charged a licensing fee in 1993", textWord: "make the underlying Web protocols royalty-free and open to everyone", logicNote: "FALSE (A ≠ B)" },
      { qWord: "earned a Nobel Prize", textWord: "Không đề cập giải Nobel", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. The Internet and the World Wide Web are the exact same system.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 1: 'they refer to two distinct technologies' -> FALSE."
      },
      {
        type: "mcq",
        q: "2. Tim Berners-Lee created the Web to help CERN scientists share data.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 2: 'difficult to share experimental data. Berners-Lee proposed a universal hypertext system...' -> TRUE."
      },
      {
        type: "mcq",
        q: "3. CERN charged companies a licensing fee to use Web protocols in 1993.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 3: 'make the underlying Web protocols royalty-free and open to everyone' (miễn phí bản quyền) -> FALSE."
      },
      {
        type: "mcq",
        q: "4. Tim Berners-Lee earned a Nobel Prize for inventing the Web.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Bài đọc không đề cập đến giải thưởng Nobel -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: The Internet is a physical network consisting of linked computers and fiber-optic ______.",
        ans: "cables",
        exp: "Đoạn 1: 'interconnected computers and fiber-optic cables' -> cables."
      }
    ]
  },
  {
    id: "r5",
    source: "Complete IELTS 5.0–6.5 • Unit 5",
    level: "Tăng tốc 6.5",
    timeLimitMin: 20,
    title: "Out of Africa: Concentrated Solar Power from the Sahara",
    paragraphs: [
      "The Sahara Desert receives more solar radiation in a few hours than humanity consumes in an entire year. Recognizing this vast potential, engineers have proposed constructing large-scale Concentrated Solar Power (CSP) plants across North Africa to supply clean electricity both locally and to Europe via undersea high-voltage cables.",
      "Unlike conventional photovoltaic panels that convert sunlight directly into electricity, CSP plants use thousands of curved mirrors to focus solar rays onto a central receiver. This heats a fluid to extreme temperatures, producing steam that drives conventional turbines. A major technical advantage of CSP is that thermal energy can be stored in molten salt tanks, enabling plants to generate electricity even after sunset.",
      "Despite its technical feasibility, the project faces substantial economic and political hurdles. Building thousands of kilometers of long-distance transmission grids requires massive upfront capital investment, and European governments have increasingly prioritized domestic wind and solar farms to maintain energy independence."
    ],
    paraphrases: [
      { qWord: "mirrors to heat liquid and produce steam", textWord: "curved mirrors to focus solar rays... heats a fluid... producing steam", logicNote: "TRUE (A = B)" },
      { qWord: "cannot produce electricity during the night", textWord: "enabling plants to generate electricity even after sunset", logicNote: "FALSE (A ≠ B)" },
      { qWord: "high construction costs slowed down", textWord: "requires massive upfront capital investment", logicNote: "TRUE (A = B)" },
      { qWord: "imported from South America", textWord: "Không đề cập nguồn nhập khẩu muối nóng chảy", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. CSP plants use mirrors to heat liquid and produce steam.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 2: 'curved mirrors to focus solar rays onto a central receiver. This heats a fluid... producing steam' -> TRUE."
      },
      {
        type: "mcq",
        q: "2. CSP plants cannot produce any electricity during the night.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 2: 'thermal energy can be stored in molten salt tanks, enabling plants to generate electricity even after sunset' -> FALSE."
      },
      {
        type: "mcq",
        q: "3. High construction costs have slowed down the Sahara solar project.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 3: 'faces substantial economic... hurdles. Building thousands of kilometers... requires massive upfront capital investment' -> TRUE."
      },
      {
        type: "mcq",
        q: "4. Molten salt tanks are imported from South America.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Bài đọc không nhắc tới xuất xứ của bể muối nóng chảy -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: European nations have focused on domestic renewable farms to preserve energy ______.",
        ans: "independence",
        exp: "Câu cuối đoạn 3: 'to maintain energy independence' -> independence."
      }
    ]
  },
  {
    id: "r6",
    source: "Collins Reading for IELTS • Unit 1",
    level: "Tăng tốc 6.5",
    timeLimitMin: 20,
    title: "The Changing Structure of Modern Families",
    paragraphs: [
      "Over the past half-century, rapid urbanization and economic shifts have transformed family structures worldwide. In many industrialized societies, the traditional extended family—where three or more generations lived under one roof—has largely been replaced by smaller nuclear families consisting solely of parents and their dependent children.",
      "One major consequence of this demographic shift is the changing role of childcare and eldercare. When extended relatives lived nearby, grandparents routinely looked after young children while parents worked. Today, dual-income couples increasingly rely on commercial daycare centers, while elderly relatives often reside in specialized retirement communities.",
      "Sociologists note that while smaller households offer greater personal autonomy and career mobility, they can also weaken traditional kinship support networks. To counter this, many modern urban communities are designing co-housing projects that combine private apartments with shared communal spaces."
    ],
    paraphrases: [
      { qWord: "extended families more common than nuclear", textWord: "extended family... has largely been replaced by smaller nuclear families", logicNote: "FALSE (A ≠ B)" },
      { qWord: "use paid childcare services", textWord: "rely on commercial daycare centers", logicNote: "TRUE (A = B)" },
      { qWord: "restore community interaction while keeping privacy", textWord: "combine private apartments with shared communal spaces", logicNote: "TRUE (A = B)" },
      { qWord: "funded entirely by the government", textWord: "Không nhắc tới nguồn tài trợ của retirement communities", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Extended families are now more common than nuclear families in industrialized cities.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 1: 'extended family... has largely been replaced by smaller nuclear families' -> FALSE."
      },
      {
        type: "mcq",
        q: "2. Working parents today often use paid childcare services.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 2: 'dual-income couples increasingly rely on commercial daycare centers' -> TRUE."
      },
      {
        type: "mcq",
        q: "3. Co-housing projects aim to restore community interaction while keeping privacy.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 3: 'combine private apartments with shared communal spaces' -> TRUE."
      },
      {
        type: "mcq",
        q: "4. Retirement communities are funded entirely by the government.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Bài không đề cập retirement communities do ai tài trợ -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: Smaller households provide greater career mobility and personal ______.",
        ans: "autonomy",
        exp: "Đoạn 3: 'offer greater personal autonomy and career mobility' -> autonomy."
      }
    ]
  },
  {
    id: "r7",
    source: "Complete IELTS 5.0–6.5 • Unit 7",
    level: "Thực chiến 7.0",
    timeLimitMin: 20,
    title: "Urban Heat Islands & Green Infrastructure Solutions",
    paragraphs: [
      "As global urbanization accelerates, meteorologists have documented a phenomenon known as the Urban Heat Island (UHI) effect, whereby metropolitan areas experience significantly higher temperatures than surrounding rural regions. This temperature disparity—often reaching three to five degrees Celsius—occurs because asphalt roads, concrete buildings, and dark rooftops absorb and retain solar heat far more efficiently than natural vegetation.",
      "Elevated urban temperatures carry serious environmental and public health consequences. During summer heatwaves, higher ambient heat drives a surge in air-conditioning usage, straining municipal power grids and increasing greenhouse gas emissions from fossil-fuel power plants. Simultaneously, vulnerable populations, particularly the elderly and those with cardiovascular conditions, face heightened risks of heat exhaustion.",
      "To mitigate the UHI effect, urban planners are integrating green infrastructure into city design. Installing vegetated 'green roofs', expanding urban tree canopies, and replacing dark pavement with reflective 'cool materials' can substantially lower surface temperatures. Studies in major European cities indicate that increasing urban tree coverage by twenty percent can reduce peak summer temperatures by up to two degrees Celsius."
    ],
    paraphrases: [
      { qWord: "cooler than rural areas", textWord: "experience significantly higher temperatures than surrounding rural regions", logicNote: "FALSE (A ≠ B)" },
      { qWord: "concrete absorbs more heat than plants", textWord: "concrete buildings... absorb and retain solar heat far more efficiently than natural vegetation", logicNote: "TRUE (A = B)" },
      { qWord: "increasing tree cover by 20% lowers peak heat", textWord: "increasing urban tree coverage by twenty percent can reduce peak summer temperatures", logicNote: "TRUE (A = B)" },
      { qWord: "mandatory by law in all European cities", textWord: "Không đề cập luật bắt buộc lắp đặt mái nhà xanh", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Metropolitan areas are generally cooler than surrounding rural areas.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 1: 'experience significantly higher temperatures than surrounding rural regions' -> FALSE."
      },
      {
        type: "mcq",
        q: "2. Concrete structures absorb more solar heat than natural plants.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 1: 'concrete buildings... absorb and retain solar heat far more efficiently than natural vegetation' -> TRUE."
      },
      {
        type: "mcq",
        q: "3. Green roofs are now mandatory by law across all European cities.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Đoạn 3 chỉ nêu nghiên cứu tại các thành phố châu Âu về tán cây xanh, không đề cập luật bắt buộc -> NOT GIVEN."
      },
      {
        type: "mcq",
        q: "4. Expanding urban tree coverage by 20% can reduce peak summer temperatures.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Câu cuối đoạn 3: 'increasing urban tree coverage by twenty percent can reduce peak summer temperatures by up to two degrees Celsius' -> TRUE."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: Higher summer heat causes a surge in air-conditioning demand, putting pressure on power ______.",
        ans: "grids",
        exp: "Đoạn 2: 'straining municipal power grids' -> grids."
      }
    ]
  },
  {
    id: "r8",
    source: "Complete IELTS 5.0–6.5 • Unit 8",
    level: "Thực chiến 7.0",
    timeLimitMin: 20,
    title: "Biomimicry: Engineering Solutions Inspired by Nature",
    paragraphs: [
      "Biomimicry is an interdisciplinary design approach that studies nature's time-tested patterns and strategies to solve complex human engineering challenges. Rather than extracting raw materials from organisms, biomimetic engineers emulate biological structures and processes that have been refined through billions of years of evolutionary selection.",
      "One celebrated example involves Japan's Shinkansen bullet train. Early high-speed models generated deafening sonic booms whenever they exited tunnels at three hundred kilometers per hour, violating strict residential noise regulations. Chief engineer Eiji Nakatsu, an avid birdwatcher, redesigned the train's nose cone to mimic the streamlined beak of the kingfisher, a bird that dives into water with virtually no splash. The modification eliminated tunnel booms while reducing electricity consumption by fifteen percent.",
      "Similarly, architects in Zimbabwe modeled the Eastgate Centre office complex on the self-cooling mounds constructed by African termites. By incorporating a network of passive ventilation shafts that draw cool night air in and expel warm air through the roof, the building maintains a comfortable internal temperature without conventional air conditioning, cutting energy costs by nearly ninety percent."
    ],
    paraphrases: [
      { qWord: "extracting physical materials from animals", textWord: "Rather than extracting raw materials from organisms, biomimetic engineers emulate biological structures", logicNote: "FALSE (A ≠ B)" },
      { qWord: "kingfisher beak reduced noise and power use", textWord: "eliminated tunnel booms while reducing electricity consumption by fifteen percent", logicNote: "TRUE (A = B)" },
      { qWord: "Eastgate Centre avoids conventional AC", textWord: "maintains a comfortable internal temperature without conventional air conditioning", logicNote: "TRUE (A = B)" },
      { qWord: "Eiji Nakatsu won an international architecture award", textWord: "Không đề cập giải thưởng kiến trúc", logicNote: "NOT GIVEN (A ∩ B = ∅)" }
    ],
    questions: [
      {
        type: "mcq",
        q: "1. Biomimicry focuses on extracting raw physical materials directly from animals.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "FALSE",
        exp: "Đoạn 1: 'Rather than extracting raw materials from organisms, biomimetic engineers emulate biological structures' -> FALSE."
      },
      {
        type: "mcq",
        q: "2. Redesigning the bullet train's front after a kingfisher beak lowered both noise and energy consumption.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 2: 'eliminated tunnel booms while reducing electricity consumption by fifteen percent' -> TRUE."
      },
      {
        type: "mcq",
        q: "3. The Eastgate Centre regulates its indoor temperature without standard air conditioning.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "TRUE",
        exp: "Đoạn 3: 'maintains a comfortable internal temperature without conventional air conditioning' -> TRUE."
      },
      {
        type: "mcq",
        q: "4. Eiji Nakatsu won an international architecture prize for his train design.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        ans: "NOT GIVEN",
        exp: "Không đề cập giải thưởng nào của kỹ sư Eiji Nakatsu -> NOT GIVEN."
      },
      {
        type: "fill",
        q: "5. Điền 1 từ từ bài đọc: The Eastgate Centre was inspired by self-cooling mounds built by African ______.",
        ans: "termites",
        exp: "Đoạn 3: 'self-cooling mounds constructed by African termites' -> termites."
      }
    ]
  }
];
