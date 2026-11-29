export interface TopicIntro {
  vietnameseName: string;
  summary: string;
}

/** Vietnamese names and one-line summaries for the 12 system topics, keyed by topicId. */
export const topicIntros: Record<string, TopicIntro> = {
  interviews: {
    vietnameseName: "Phỏng vấn & làm việc với khách hàng",
    summary:
      "Những cụm từ giúp bạn tự giới thiệu, trình bày dự án, trả lời câu hỏi phỏng vấn và trao đổi với khách hàng nước ngoài một cách chuyên nghiệp."
  },
  work: {
    vietnameseName: "Công việc & kinh doanh",
    summary:
      "Cụm từ dùng hằng ngày nơi công sở: họp hành, báo cáo tiến độ, giao việc, góp ý và thương lượng với đồng nghiệp hoặc đối tác."
  },
  health: {
    vietnameseName: "Sức khỏe & lối sống",
    summary:
      "Cách nói về triệu chứng khi đi khám, thói quen tập luyện, giấc ngủ, chế độ ăn và chuyện giữ gìn sức khỏe tinh thần."
  },
  travel: {
    vietnameseName: "Du lịch & đi lại",
    summary:
      "Cụm từ cần thiết ở sân bay, khách sạn, khi hỏi đường, đặt vé, đi taxi và xử lý các sự cố thường gặp lúc đi du lịch."
  },
  food: {
    vietnameseName: "Ăn uống, nhà hàng & quán cà phê",
    summary: "Cách gọi món, hỏi thành phần, đặt bàn, khen hoặc phàn nàn về món ăn và trò chuyện trong bữa ăn."
  },
  tech: {
    vietnameseName: "Khoa học & công nghệ",
    summary:
      "Cụm từ cho dân IT và người làm sản phẩm: thảo luận kiến trúc, review code, AI và LLM, triển khai hệ thống và báo lỗi."
  },
  money: {
    vietnameseName: "Tiền bạc & mua sắm",
    summary: "Cách nói về giá cả, mặc cả, thanh toán, đổi trả hàng và quản lý chi tiêu cá nhân."
  },
  communication: {
    vietnameseName: "Giao tiếp & bày tỏ quan điểm",
    summary:
      "Những cụm giúp bạn đồng ý, phản đối lịch sự, đưa ra ý kiến, xin làm rõ và giữ cuộc trò chuyện diễn ra suôn sẻ."
  },
  daily: {
    vietnameseName: "Đời sống hằng ngày & giao lưu",
    summary: "Cụm từ dùng khi chào hỏi, bắt chuyện, rủ bạn bè đi chơi, kể chuyện trong ngày và nói chuyện phiếm."
  },
  society: {
    vietnameseName: "Con người & xã hội",
    summary: "Cách miêu tả tính cách, các mối quan hệ và bàn về những vấn đề xã hội quen thuộc."
  },
  environment: {
    vietnameseName: "Môi trường & thiên nhiên",
    summary: "Cụm từ để nói về ô nhiễm, biến đổi khí hậu, bảo vệ môi trường và cảnh quan thiên nhiên."
  },
  weather: {
    vietnameseName: "Thời tiết & khí hậu",
    summary: "Cách mô tả thời tiết, dự báo, mùa trong năm và mở đầu câu chuyện bằng chủ đề thời tiết như người bản xứ."
  }
};

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideArticle {
  /** Short label used in cards and links. */
  shortName: string;
  title: string;
  description: string;
  heading: string;
  paragraphs: string[];
  stepsHeading: string;
  steps: string[];
  faqs: GuideFaq[];
  /** The practice tool this guide sends readers to. */
  practicePath: string;
  practiceLabel: string;
}

export type GuideSlug = "shadowing" | "phan-xa" | "dien-tu" | "youtube";

/** The /huong-dan hub: what Speaking Chunks are and how EchoChunk works. */
export const guideHub: Omit<GuideArticle, "shortName" | "practicePath" | "practiceLabel"> = {
  title: "Hướng dẫn học nói tiếng Anh theo cụm (Speaking Chunks)",
  description:
    "Speaking Chunks là gì, vì sao học theo cụm giúp nói trôi chảy hơn, và cách luyện Shadowing, phản xạ 5 giây, điền từ cùng EchoChunk.",
  heading: "Học nói tiếng Anh theo cụm, không học từ đơn lẻ",
  paragraphs: [
    "Nhiều người học tiếng Anh nhiều năm, biết hàng nghìn từ vựng nhưng khi cần nói lại bị khựng, phải dịch từng chữ trong đầu. Lý do là não đang lưu từ vựng rời rạc, trong khi người bản xứ nói bằng các khối có sẵn như “walk you through”, “get back to you” hay “agree to disagree”. Những khối này gọi là Speaking Chunks.",
    "EchoChunk là công cụ miễn phí giúp bạn học đúng những khối đó. Mỗi cụm từ đều đi kèm một câu ví dụ thực tế, bản dịch tiếng Việt và phiên âm IPA chuẩn Mỹ. Bạn không chỉ đọc mà phải nói thành tiếng: nghe giọng mẫu, nhại lại, để trình duyệt chấm phát âm, rồi ôn lại đúng lúc sắp quên nhờ thuật toán lặp lại ngắt quãng (Spaced Repetition).",
    "Kho hiện có hơn 360 cụm từ thông dụng chia theo 12 chủ đề, từ phỏng vấn xin việc, họp hành, công nghệ cho tới du lịch và đời sống hằng ngày. Bạn cũng có thể tự thêm cụm từ của riêng mình."
  ],
  stepsHeading: "Một buổi luyện 15 phút gợi ý",
  steps: [
    "Chọn một chủ đề bạn cần nhất, ví dụ phỏng vấn hoặc công việc.",
    "Shadowing 10 câu để quen cách phát âm và ngữ điệu.",
    "Làm 5 câu điền từ để tự nhớ lại cụm từ trong ngữ cảnh.",
    "Kết thúc bằng 5 câu phản xạ để ép não nói ra mà không dịch."
  ],
  faqs: [
    {
      question: "Speaking Chunks là gì?",
      answer:
        "Là các cụm từ người bản xứ dùng như một khối cố định, gồm collocation, phrasal verb và mẫu câu. Học theo cụm giúp bạn nói nhanh hơn vì không phải ghép từng từ lại với nhau."
    },
    {
      question: "EchoChunk có miễn phí không?",
      answer:
        "Có. Bạn dùng được mọi chế độ luyện tập ngay trên trình duyệt, không cần cài đặt. Đăng nhập Google chỉ để đồng bộ tiến độ giữa các thiết bị."
    },
    {
      question: "Tôi cần trình độ nào để bắt đầu?",
      answer: "Các cụm từ được gắn nhãn từ A2 đến B2, phù hợp với người đã có nền tảng cơ bản và muốn nói trôi chảy hơn."
    },
    {
      question: "Tôi có thể thêm cụm từ của riêng mình không?",
      answer:
        "Có. Bấm “Thêm Chunk”, nhập cụm từ, nghĩa, câu ví dụ và bản dịch. Hệ thống có thể tự sinh phiên âm IPA cho bạn."
    }
  ]
};

/** One article per practice mode, served at /huong-dan/[guideSlug]. */
export const guideArticles: Record<GuideSlug, GuideArticle> = {
  shadowing: {
    shortName: "Shadowing",
    title: "Shadowing tiếng Anh là gì? Cách luyện Shadowing hiệu quả",
    description:
      "Shadowing là kỹ thuật nghe và nhại lại câu nói của người bản xứ. Hướng dẫn từng bước luyện Shadowing với giọng chuẩn Mỹ và chấm phát âm từng từ.",
    heading: "Shadowing tiếng Anh là gì và luyện thế nào cho hiệu quả?",
    paragraphs: [
      "Shadowing là kỹ thuật nghe một câu nói của người bản xứ rồi nhại lại gần như ngay lập tức, bắt chước cả tốc độ, trọng âm, nối âm và ngữ điệu. Thay vì học thuộc lòng, bạn đang luyện cho cơ miệng quen với cách tiếng Anh thực sự được nói.",
      "Trong EchoChunk, mỗi lượt Shadowing là một câu ví dụ chứa một Speaking Chunk. Bạn nghe giọng đọc chuẩn Mỹ ở tốc độ 1.0x hoặc 0.75x, bật mic và nói lại. Hệ thống nhận diện giọng nói ngay trên trình duyệt và tô màu từng từ: xanh là đúng, đỏ là sai hoặc bị nuốt, vàng là từ thừa. Bấm vào từ bất kỳ để xem phiên âm IPA và nghe riêng từ đó.",
      "Vì luôn luyện trong một câu hoàn chỉnh, bạn nhớ cả cụm từ lẫn tình huống dùng nó. Đó là khác biệt lớn so với việc lặp lại từng từ đơn lẻ."
    ],
    stepsHeading: "Cách luyện Shadowing mỗi ngày",
    steps: [
      "Nghe câu mẫu một lần ở tốc độ chậm 0.75x để bắt hết các âm.",
      "Nghe lại ở tốc độ 1.0x, chú ý chỗ nhấn và chỗ nối âm.",
      "Bật mic, nói theo và xem những từ bị tô đỏ.",
      "Luyện riêng các từ sai rồi nói lại cả câu cho tới khi đạt trên 90%."
    ],
    faqs: [
      {
        question: "Shadowing mỗi ngày bao lâu là đủ?",
        answer:
          "Khoảng 10–15 phút mỗi ngày, đều đặn, hiệu quả hơn một buổi dài mỗi tuần. Mục tiêu hằng ngày mặc định trong EchoChunk là 20 câu."
      },
      {
        question: "Có cần tai nghe hay micro rời không?",
        answer: "Không bắt buộc. Micro của điện thoại hoặc laptop là đủ, miễn là bạn luyện ở chỗ tương đối yên tĩnh."
      }
    ],
    practicePath: "/",
    practiceLabel: "Bắt đầu luyện Shadowing"
  },
  "phan-xa": {
    shortName: "Phản xạ 5 giây",
    title: "Cách luyện phản xạ nói tiếng Anh trong 5 giây",
    description:
      "Rèn phản xạ nói tiếng Anh không dịch nhẩm: nhìn câu tiếng Việt và nói câu tiếng Anh trong 5 giây, 10 giây hoặc chế độ Zen.",
    heading: "Luyện phản xạ nói tiếng Anh trong 5 giây",
    paragraphs: [
      "Khó khăn lớn nhất khi giao tiếp không phải là thiếu từ, mà là mất quá nhiều thời gian dịch nhẩm từ tiếng Việt sang tiếng Anh. Chế độ Phản xạ được thiết kế để rút ngắn khoảng thời gian đó.",
      "Bạn nhìn một câu tiếng Việt và phải nói hoặc gõ câu tiếng Anh tương ứng trước khi đồng hồ chạy hết. Có ba mức áp lực: 5 giây để rèn phản xạ tức thì, 10 giây để kịp sắp xếp câu, và chế độ Zen không giới hạn thời gian khi mới bắt đầu. Sau mỗi câu, bạn so sánh với đáp án và tự đánh giá mức độ nhớ để hệ thống xếp lịch ôn lại.",
      "Các câu trong chế độ này đều xoay quanh một Speaking Chunk. Khi đã quen, bạn sẽ thấy cụm từ tự bật ra mà không cần nghĩ."
    ],
    stepsHeading: "Cách luyện phản xạ",
    steps: [
      "Bắt đầu với chế độ Zen để làm quen với câu và cụm từ.",
      "Chuyển sang 10 giây khi đã trả lời đúng phần lớn câu.",
      "Thử thách 5 giây với các chủ đề bạn hay dùng nhất trong công việc.",
      "Đánh giá thật lòng (Again / Hard / Good / Easy) để lịch ôn tập chính xác."
    ],
    faqs: [
      {
        question: "Nói sai có sao không?",
        answer:
          "Không sao. Sai rồi xem đáp án chính là lúc trí nhớ được củng cố mạnh nhất. Hãy chọn “Again” để câu đó quay lại sớm hơn."
      },
      {
        question: "Nên trả lời bằng giọng nói hay gõ phím?",
        answer: "Ưu tiên nói thành tiếng vì mục tiêu là phản xạ nói. Gõ phím phù hợp khi bạn đang ở nơi công cộng."
      }
    ],
    practicePath: "/phan-xa",
    practiceLabel: "Bắt đầu luyện phản xạ"
  },
  "dien-tu": {
    shortName: "Điền từ",
    title: "Luyện nghe và điền từ vào chỗ trống theo cụm từ tiếng Anh",
    description:
      "Bài tập nhớ chủ động: nghe câu tiếng Anh và điền cụm Speaking Chunk còn thiếu để ghi nhớ cụm từ trong ngữ cảnh thật.",
    heading: "Luyện nghe và điền từ vào chỗ trống theo cụm",
    paragraphs: [
      "Đây là bài tập nhớ chủ động (active recall). Một câu tiếng Anh hoàn chỉnh được ẩn đi đúng cụm từ cần học, chỉ để lại dấu [ ? ]. Bạn nghe câu, đọc bản dịch tiếng Việt và gợi ý ngữ cảnh, rồi gõ hoặc nói cụm còn thiếu.",
      "Việc phải tự lấy cụm từ ra khỏi trí nhớ khó hơn nhiều so với việc nhìn và nhận ra nó. Chính sự khó đó khiến cụm từ được nhớ lâu hơn. Vì cụm từ luôn nằm trong câu, bạn cũng học luôn cách nó kết hợp với các từ xung quanh.",
      "Nhấn Enter để kiểm tra. Hệ thống chấm kết quả, hiện câu hoàn chỉnh và phát giọng đọc mẫu để bạn nghe lại cách nói đúng."
    ],
    stepsHeading: "Cách làm bài điền từ",
    steps: [
      "Nghe cả câu trước khi nhìn chỗ trống.",
      "Dựa vào bản dịch và ngữ cảnh để đoán cụm từ.",
      "Gõ hoặc nói câu trả lời rồi nhấn Enter.",
      "Đọc to câu hoàn chỉnh một lần để ghi nhớ bằng cả miệng và tai."
    ],
    faqs: [
      {
        question: "Bài điền từ khác Shadowing thế nào?",
        answer:
          "Shadowing luyện phát âm và ngữ điệu khi đã có sẵn câu. Điền từ luyện khả năng tự nhớ ra cụm từ khi cần dùng, gần với tình huống nói thật hơn."
      }
    ],
    practicePath: "/dien-tu",
    practiceLabel: "Bắt đầu luyện điền từ"
  },
  youtube: {
    shortName: "Học qua YouTube",
    title: "Cách học tiếng Anh qua video YouTube với phụ đề karaoke",
    description:
      "Chọn đoạn video YouTube 1–2 phút, luyện nghe từng câu với phụ đề karaoke, bắt nối âm và nhại theo giọng người nói.",
    heading: "Học tiếng Anh qua video YouTube với phụ đề karaoke",
    paragraphs: [
      "Dán đường dẫn một video YouTube bạn thích, chọn một đoạn ngắn khoảng 1–2 phút và luyện theo từng câu. Phụ đề chạy theo kiểu karaoke giúp bạn thấy chính xác từ nào đang được nói, kể cả những âm bị nối hoặc nuốt mà nghe thường rất khó bắt.",
      "Bạn có thể lặp lại từng câu, xem nghĩa và phiên âm của từ mới, rồi bật mic nhại theo giọng người nói trong video. Học từ nội dung mình thật sự quan tâm giúp việc luyện nghe và nói đỡ nhàm chán hơn nhiều."
    ],
    stepsHeading: "Lộ trình luyện một đoạn video",
    steps: [
      "Nghe cả đoạn một lần mà không nhìn phụ đề.",
      "Bật phụ đề song ngữ để hiểu nghĩa và tra các từ mới.",
      "Lặp lại từng câu để bắt nối âm.",
      "Nhại theo từng câu rồi thử nói lại cả đoạn."
    ],
    faqs: [
      {
        question: "Video nào phù hợp để luyện?",
        answer:
          "Nên chọn video có người nói rõ ràng, tốc độ vừa phải và có phụ đề tiếng Anh, như các bài TED, vlog hoặc phỏng vấn ngắn."
      }
    ],
    practicePath: "/youtube",
    practiceLabel: "Mở phòng học YouTube"
  }
};

export const guideSlugs = Object.keys(guideArticles) as GuideSlug[];

export function getGuidePath(guideSlug: GuideSlug): string {
  return `/huong-dan/${guideSlug}`;
}
