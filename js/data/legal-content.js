const governmentText = (id) => 'https://vanban.chinhphu.vn/?docid=' + id + '&pageid=27160';
const wipoTreaty = (name) => 'https://www.wipo.int/en/web/treaties/ip/' + name + '/index';
const officialFeedback = 'https://banquyen.gov.vn/phan-anh-hoi-dap';
const intellectualProperty = governmentText(219876);
const copyrightGuide = governmentText(219630);
const penalties = governmentText(216404);
const copyrightLaw = ['Luật Sở hữu trí tuệ • 160/2026/VBHN-LQ-VPQH', 'Intellectual Property Law • 160/2026/VBHN-LQ-VPQH',
  'Quyền nhân thân, quyền tài sản, giới hạn quyền và các biện pháp bảo vệ quyền tác giả, quyền liên quan.',
  'Moral and economic rights, limitations, and measures protecting copyright and related rights.', intellectualProperty];

const legalGroups = [
  { id: 'xuat-ban', icon: 'legal-publishing', label: ['Pháp luật về hoạt động xuất bản', 'Publishing law'], documents: [
    ['Luật Xuất bản • 165/2026/VBHN-LQ-VPQH', 'Publishing Law • 165/2026/VBHN-LQ-VPQH', 'Bản hợp nhất về hoạt động xuất bản, bao gồm xuất bản và phát hành điện tử. Luật sửa đổi 17/2026/QH16 có hiệu lực từ ngày 01/03/2027.', 'Consolidated publishing law, including digital publishing and distribution. The 2026 amendment takes effect on 1 March 2027.', governmentText(219881)],
    ['Nghị định 195/2013/NĐ-CP', 'Decree 195/2013/NĐ-CP', 'Quy định chi tiết và biện pháp thi hành Luật Xuất bản. Đối chiếu các điều khoản còn hiệu lực.', 'Implementation of the Publishing Law. Check the provisions currently in force.', governmentText(172302)],
    ['Văn bản hợp nhất 04/VBHN-BTTTT', 'Consolidated text 04/VBHN-BTTTT', 'Bản hợp nhất Nghị định 195/2013/NĐ-CP về thi hành Luật Xuất bản.', 'Consolidated Decree 195/2013/NĐ-CP implementing the Publishing Law.', 'https://vbpl.moj.gov.vn/thanhtrachinhphu/Pages/vbpq-thuoctinh-hopnhat.aspx?ItemID=168026&dvid=327'],
    ['Văn bản hợp nhất 01/VBHN-BTTTT', 'Consolidated text 01/VBHN-BTTTT', 'Hướng dẫn hoạt động xuất bản, gồm xuất bản điện tử, định dạng và lưu chiểu.', 'Publishing guidance, including electronic publications, formats and legal deposit.', governmentText(210038)],
    ['Nghị định 18/2014/NĐ-CP', 'Decree 18/2014/NĐ-CP', 'Chế độ nhuận bút trong báo chí và xuất bản.', 'Royalties in journalism and publishing.', governmentText(172809)],
  ] },
  { id: 'quyen-tac-gia', icon: 'legal-copyright', label: ['Pháp luật về quyền tác giả và quyền liên quan', 'Copyright and related rights'], documents: [
    copyrightLaw,
    ['Luật 131/2025/QH15', 'Law 131/2025/QH15', 'Sửa đổi Luật Sở hữu trí tuệ, có hiệu lực từ ngày 01/04/2026.', 'Amends the Intellectual Property Law, effective 1 April 2026.', governmentText(216511)],
    ['Nghị định 17/2023/NĐ-CP', 'Decree 17/2023/NĐ-CP', 'Hướng dẫn xác lập, thực hiện và bảo vệ quyền tác giả, quyền liên quan.', 'Implementing provisions for copyright and related rights.', governmentText(207842)],
    ['Nghị định 134/2026/NĐ-CP', 'Decree 134/2026/NĐ-CP', 'Sửa đổi, bổ sung Nghị định 17/2023/NĐ-CP.', 'Amends Decree 17/2023/NĐ-CP.', governmentText(217833)],
    ['Văn bản hợp nhất 6154/2026/VBHN-NĐ-BVHTTDL', 'Consolidated text 6154/2026/VBHN-NĐ-BVHTTDL', 'Tra cứu quy định hướng dẫn về quyền tác giả và quyền liên quan sau sửa đổi.', 'Consolidated implementation guidance on copyright and related rights.', copyrightGuide],
  ] },
  { id: 'bao-ve', icon: 'legal-protection', label: ['Bảo vệ và xử lý hành vi xâm phạm bản quyền', 'Copyright protection and enforcement'], documents: [
    copyrightLaw,
    ['Nghị định 341/2025/NĐ-CP', 'Decree 341/2025/NĐ-CP', 'Hành vi vi phạm, xử phạt hành chính và biện pháp khắc phục về quyền tác giả, quyền liên quan.', 'Administrative offences, penalties and remedies for copyright and related rights.', penalties],
    ['Bộ luật Dân sự 2015 • 91/2015/QH13', 'Civil Code 2015 • 91/2015/QH13', 'Cơ sở về trách nhiệm dân sự, bảo vệ quyền dân sự và bồi thường thiệt hại.', 'Basis for civil liability, protection of civil rights and compensation for damages.', governmentText(183188)],
    ['Bộ luật Hình sự 2015 • 100/2015/QH13', 'Criminal Code 2015 • 100/2015/QH13', 'Tra cứu Điều 225 về xâm phạm quyền tác giả, quyền liên quan cùng các luật sửa đổi.', 'See Article 225 on copyright and related rights infringement together with subsequent amendments.', governmentText(183216)],
    ['Luật 86/2025/QH15', 'Law 86/2025/QH15', 'Sửa đổi, bổ sung một số điều của Bộ luật Hình sự.', 'Amends provisions of the Criminal Code.', governmentText(214583)],
  ] },
  { id: 'dieu-uoc', icon: 'legal-treaties', label: ['Điều ước quốc tế về quyền tác giả và quyền liên quan', 'International copyright and related rights treaties'], documents: [
    ['Công ước Berne', 'Berne Convention', 'Bảo hộ tác phẩm văn học và nghệ thuật.', 'Protection of literary and artistic works.', wipoTreaty('berne')],
    ['Hiệp định TRIPS', 'TRIPS Agreement', 'Tiêu chuẩn bảo hộ và thực thi quyền sở hữu trí tuệ trong thương mại.', 'Trade-related standards for intellectual property protection and enforcement.', 'https://www.wto.org/english/docs_e/legal_e/trips_e.htm'],
    ['Hiệp ước WIPO về quyền tác giả (WCT)', 'WIPO Copyright Treaty (WCT)', 'Bảo hộ quyền tác giả trong môi trường kỹ thuật số.', 'Copyright protection in the digital environment.', wipoTreaty('wct')],
    ['Hiệp ước WIPO về biểu diễn và bản ghi âm (WPPT)', 'WIPO Performances and Phonograms Treaty (WPPT)', 'Bảo hộ người biểu diễn và nhà sản xuất bản ghi âm.', 'Protection for performers and phonogram producers.', wipoTreaty('wppt')],
    ['Công ước Rome', 'Rome Convention', 'Quyền liên quan của người biểu diễn, nhà sản xuất bản ghi âm và tổ chức phát sóng.', 'Related rights of performers, phonogram producers and broadcasting organizations.', wipoTreaty('rome')],
    ['Công ước Geneva về bản ghi âm', 'Geneva Phonograms Convention', 'Bảo vệ nhà sản xuất bản ghi âm trước việc sao chép trái phép.', 'Protection of phonogram producers against unauthorized duplication.', wipoTreaty('phonograms')],
    ['Hiệp ước Marrakesh', 'Marrakesh Treaty', 'Tạo điều kiện tiếp cận tác phẩm đã xuất bản cho người gặp khó khăn khi đọc chữ in.', 'Facilitates access to published works for people with print disabilities.', wipoTreaty('marrakesh')],
    ['Công ước Brussels', 'Brussels Convention', 'Quy định về phân phối tín hiệu mang chương trình truyền qua vệ tinh.', 'Distribution of programme-carrying signals transmitted by satellite.', wipoTreaty('brussels')],
  ] },
];

const reportFaq = [
  {
    question: ['Tôi thấy một cuốn sách được chia sẻ miễn phí trên mạng. Tôi nên kiểm tra gì trước khi phản ánh?', 'What should I check before reporting a free book online?'],
    answer: ['Hãy tìm thông báo của tác giả hoặc nhà xuất bản về bản đọc thử, chương trình tặng sách hay kênh phát hành miễn phí. Nếu chưa xác định được, hãy gửi đường dẫn và mô tả điều khiến bạn nghi ngờ để người tiếp nhận kiểm tra.', 'Check whether the author or publisher has announced a preview, giveaway or free edition. If you are unsure, share the link and explain what raised your concern so the recipient can check.'],
    keywords: ['sách miễn phí', 'free book']
  },
  {
    question: ['Bài viết của tôi bị đăng lại. Tôi cần cung cấp những gì?', 'What should I include if my article was reposted?'],
    answer: ['Gửi đường dẫn bài gốc và bản đăng lại, kèm ngày đăng nếu có. Nếu chỉ một phần bị sao chép, hãy chỉ rõ đoạn văn hoặc hình ảnh trùng nhau để người đọc dễ đối chiếu.', 'Include links to the original and the repost, with publication dates if available. For partial copies, identify the matching passages or images.'],
    keywords: ['bị đăng lại', 'reposted']
  },
  {
    question: ['Nếu bài đăng đã bị xóa và tôi chỉ còn ảnh chụp màn hình thì sao?', 'What if the post was deleted and I only have a screenshot?'],
    answer: ['Bạn có thể để trống ô đường dẫn. Trong phần mô tả, hãy ghi tên trang hoặc tài khoản, thời điểm bạn thấy bài đăng và tên tác phẩm. Nhớ đính kèm ảnh chụp khi gửi email.', 'Leave the link field blank. Describe the page or account, when you saw the post and the title of the work. Attach the screenshot when you send the email.'],
    keywords: ['bài đăng đã bị xóa', 'ảnh chụp màn hình', 'screenshot']
  },
  {
    question: ['Cùng một tác phẩm xuất hiện trên nhiều trang, tôi có cần gửi nhiều lần không?', 'Do I need separate reports for the same work on several websites?'],
    answer: ['Bạn có thể gộp các trường hợp vào một email. Điền một liên kết vào ô đường dẫn, rồi liệt kê các liên kết còn lại trong nội dung email, mỗi dòng một địa chỉ kèm tên trang.', 'You can send one email. Enter one URL in the link field and list the other links in the email, one per line with the site name.'],
    keywords: ['nhiều trang', 'several websites']
  },
  {
    question: ['Vì sao tôi đã chọn tệp minh chứng nhưng không thấy tệp trong email?', 'Why is my selected file missing from the email?'],
    answer: ['Biểu mẫu chỉ kiểm tra định dạng và dung lượng tệp. Khi mở ứng dụng email, hãy bấm biểu tượng kẹp giấy để đính kèm lại tệp JPG, PNG hoặc PDF có dung lượng tối đa 10 MB.', 'The form only checks file type and size. In your email app, use the paperclip to attach the JPG, PNG or PDF file again. The size limit is 10 MB.'],
    keywords: ['tệp minh chứng', 'đính kèm', 'attachment']
  },
  {
    question: ['Bấm “Soạn email phản ánh” là đã gửi xong chưa?', 'Has my report been sent when I click “Prepare report email”?'],
    answer: ['Chưa. Hãy kiểm tra bản nháp, chọn “Mở ứng dụng email”, thêm minh chứng nếu có rồi bấm “Gửi”. Bạn có thể mở thư mục thư đã gửi để kiểm tra lại.', 'No. Review the draft, select “Open email app”, add any evidence and press Send. Check your Sent folder afterwards.'],
    keywords: ['soạn email', 'gửi xong', 'prepare report email']
  },
  {
    question: ['Nếu bỏ tên và email trong biểu mẫu, người nhận có biết địa chỉ email của tôi không?', 'Can the recipient see my email address if I omit my contact details?'],
    answer: ['Có. Tùy chọn này chỉ bỏ họ tên và email khỏi nội dung thư. Người nhận vẫn thấy địa chỉ của tài khoản dùng để gửi. Hãy kiểm tra cả chữ ký tự động và thông tin cá nhân trong ảnh trước khi gửi.', 'Yes. The option only removes your name and email from the message body. The recipient still sees the sending address. Check your automatic signature and screenshots for personal details before sending.'],
    keywords: ['bỏ tên', 'omit my contact details']
  }
];

const copyrightFaq = [
  { question: ['Phản ánh có ẩn danh được không?', 'Can I submit an anonymous report?'], answer: ['Bạn có thể bỏ trống tên và email liên hệ khi soạn phản ánh trên trang này. Ứng dụng email vẫn có thể hiển thị địa chỉ người gửi. Cổng phản ánh của Trung tâm Bản quyền số Việt Nam yêu cầu họ tên và ít nhất một cách liên hệ để xác minh và gửi kết quả.', 'You can omit your name and contact email from the draft here. Your email app may still show the sender address. The Vietnam Digital Copyright Center asks for your name and at least one way to contact you for verification and follow-up.'], keywords: ['ẩn danh', 'anonymous'], source: officialFeedback },
  { question: ['Bao lâu thì có phản hồi sau khi gửi?', 'How long does a response take?'], answer: ['Trung tâm Bản quyền số Việt Nam công bố xác nhận tiếp nhận trong vòng 24 giờ làm việc. Thời gian xử lý thường từ 7 đến 30 ngày làm việc, tùy vụ việc. Mốc này áp dụng cho kênh của Trung tâm.', 'The Vietnam Digital Copyright Center states that it acknowledges reports within 24 working hours. It usually takes 7 to 30 working days to process them, depending on the case. These timings apply to the Center’s reporting channel.'], keywords: ['bao lâu', 'phản hồi', 'thời gian xử lý', 'how long', 'response'], source: officialFeedback },
  { question: ['Cần chuẩn bị những giấy tờ gì khi phản ánh?', 'What evidence should I prepare?'], answer: ['Chuẩn bị mô tả vụ việc, đường dẫn hoặc ảnh chụp. Nếu bạn là chủ sở hữu quyền, hãy bổ sung giấy chứng nhận đăng ký hoặc tài liệu chứng minh quyền sở hữu khi có.', 'Prepare a description of the incident and links or screenshots. If you own the rights, include a registration certificate or other proof of ownership when available.'], keywords: ['giấy tờ', 'bằng chứng', 'minh chứng', 'hồ sơ phản ánh', 'evidence', 'documents'], source: officialFeedback },
  { question: ['Hành vi nào được xem là vi phạm bản quyền số?', 'What counts as digital copyright infringement?'], answer: ['Sao chép, phân phối hoặc truyền đạt tác phẩm khi chưa được phép có thể xâm phạm quyền tác giả. Cần xem quyền cụ thể, phạm vi cho phép và các ngoại lệ áp dụng.', 'Copying, distributing or communicating a work without permission may infringe copyright. Check the rights involved, the scope of permission and any applicable exceptions.'], keywords: ['vi phạm', 'xâm phạm', 'sao chép', 'gỡ bỏ', 'infringement', 'copying', 'takedown'], source: intellectualProperty },
  { question: ['Mức phạt đối với vi phạm bản quyền là bao nhiêu?', 'What penalties can apply to copyright infringement?'], answer: ['Mức phạt hành chính tùy hành vi và chủ thể vi phạm. Tra cứu Nghị định 341/2025/NĐ-CP. Nếu đủ yếu tố cấu thành tội phạm, Điều 225 Bộ luật Hình sự có thể áp dụng.', 'Administrative penalties vary by offence and responsible party. See Decree 341/2025/NĐ-CP. Article 225 of the Criminal Code may apply if the elements of a criminal offence are met.'], keywords: ['mức phạt', 'xử phạt', 'bao nhiêu tiền', 'penalt', 'fine'], source: penalties },
  { question: ['Tôi muốn đăng ký bảo hộ quyền tác giả cho tác phẩm thì làm thế nào?', 'How can I register copyright for my work?'], answer: ['Tác giả hoặc chủ sở hữu có thể nộp hồ sơ đề nghị cấp Giấy chứng nhận đăng ký quyền tác giả. Xem quy định về hồ sơ và thủ tục trong văn bản hướng dẫn hiện hành.', 'Authors or rights holders may apply for a copyright registration certificate. Consult the current implementing text for the procedure and required documents.'], keywords: ['đăng ký', 'chứng nhận', 'bảo hộ', 'regist'], source: copyrightGuide },
  { question: ['Thông tin cá nhân của tôi được bảo vệ như thế nào?', 'How is my personal information protected?'], answer: ['Trang này soạn bản nháp trong trình duyệt. Khi tiếp tục bằng ứng dụng email, bạn có thể xem lại thông tin trước khi tự gửi. Nếu dùng cổng chính thức, hãy đọc thông báo xử lý dữ liệu trên biểu mẫu của cổng.', 'This site prepares a draft in your browser. If you continue in your email app, you can review the information before sending it. If you use the official portal, read the data notice on its form.'], keywords: ['thông tin cá nhân', 'bảo mật', 'dữ liệu', 'privacy', 'personal information'], source: officialFeedback },
  ...reportFaq,
];

const wipoCreators = ['WIPO', 'https://www.wipo.int/en/web/wipo-magazine/articles/jean-michel-jarre-on-culture-creators-and-the-tech-industry-38979'];
const wipoDuffy = ['WIPO', 'https://www.wipo.int/en/web/wipo-magazine/articles/the-case-for-authors-rights-a-view-from-within-38791'];
const hugoSpeech = ['Wikisource', 'https://fr.wikisource.org/wiki/Actes_et_paroles/Depuis_l%E2%80%99exil/1878'];
const dailyQuotes = [
  ['Quyền của tác giả thực\u00a0chất là sự tôn trọng.', 'Authors’ rights are really about respect.', 'Baz Luhrmann', 'Đạo diễn điện ảnh', 'Film director', wipoCreators],
  ['Chúng ta sáng tác vì tình yêu dành cho công việc ấy, nhưng chúng ta cũng cần được trả công. Không thể chỉ sống bằng tình yêu.',
    'We write for the love of it, but we also need to be paid … we can’t just run on our love alone.',
    'Maureen Duffy', 'Nhà văn', 'Writer', wipoDuffy],
  ['Công nghệ số giúp việc sáng tạo và truyền tải nội dung trở nên dễ dàng hơn, nhưng cũng khiến việc sao chép, vi phạm bản quyền và phủ nhận quyền tác giả trở nên dễ dàng hơn.',
    'Digital tools make it easier to create and share work, but also to copy it without permission or deny the author recognition.',
    'Maureen Duffy', 'Nhà văn', 'Writer', wipoDuffy, true],
  ['Người viết sở hữu tác phẩm của mình là người viết tự do. Tước đi tài sản ấy cũng là tước đi sự độc lập của họ.',
    'A writer who owns their work is a free writer. Taking away that ownership also takes away their independence.',
    'Victor Hugo', 'Nhà văn, nhà thơ', 'Writer and poet', hugoSpeech],
  ['Hãy bảo vệ, sáng tạo và truyền tải. Tương lai của văn hóa phụ thuộc vào quyền của các tác giả.', 'Protect, invent, transmit. The future of culture depends on authors’ rights.', 'Antón Patiño', 'Họa sĩ', 'Painter', wipoCreators],
  ['Chúng ta viết sách để tiếp cận độc giả, nhưng cũng cần có nguồn thu xứng đáng để tiếp tục sáng tạo.',
    'We write books to reach readers, and we need fair compensation to keep creating.',
    'Maureen Duffy', 'Nhà văn', 'Writer', wipoDuffy, true],
];
