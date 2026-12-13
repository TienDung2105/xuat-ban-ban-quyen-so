function aboutPageContent() {
  const chapters = [
    ['gioi-thieu', t('Giới thiệu chung', 'Overview')],
    ['ton-chi', t('Tôn chỉ và mục đích', 'Principles and goals')],
    ['su-menh', t('Sứ mệnh và tầm nhìn', 'Mission and vision')],
    ['nhiem-vu', t('Chức năng và nhiệm vụ', 'What we do')],
    ['gia-tri', t('Giá trị cốt lõi', 'Core values')],
    ['thong-diep', t('Thông điệp của chúng tôi', 'Our message')],
  ];
  const chapter = (index, body) => {
    const [id, title] = chapters[index];
    return `<section id="${id}" class="about-section"><h2><span>0${index + 1}</span> ${title}</h2>${body}</section>`;
  };
  const goals = [t('Cung cấp nguồn thông tin có hệ thống, chuyên sâu và có giá trị tham khảo về bảo vệ bản quyền nội dung số trong lĩnh vực xuất bản tại Việt Nam.',
      'Provide an in-depth reference on digital copyright in Vietnamese publishing.'), t('Phản ánh thực trạng, nhận diện những nguy cơ, thách thức và bất cập trong hoạt động bảo vệ bản quyền nội dung số.',
      'Identify risks, challenges and gaps in copyright protection.'), t('Nâng cao nhận thức và hiểu biết của cộng đồng về quyền tác giả, quyền sở hữu trí tuệ và bảo vệ bản quyền nội dung số trong lĩnh vực xuất bản.',
      'Help readers understand copyright and intellectual property in digital publishing.'), t('Góp phần bảo vệ quyền và lợi ích hợp pháp của tác giả, nhà xuất bản, đơn vị phát hành và các chủ thể quyền; góp phần xây dựng môi trường xuất bản số minh bạch, lành mạnh và bền vững.',
      'Protect authors, publishers, distributors and other rights holders and promote fair, transparent publishing.'), t('Khuyến khích thói quen tiếp cận, sử dụng và chia sẻ các sản phẩm xuất bản một cách hợp pháp, văn minh và có trách nhiệm; tạo sự cân bằng giữa quyền tiếp cận tri thức của cộng đồng và quyền lợi chính đáng của những người sáng tạo.',
      'Encourage responsible and lawful access, use and sharing while balancing public access with creators’ rights.'), t('Thúc đẩy sự kết nối, trao đổi thông tin và chia sẻ kinh nghiệm giữa tác giả, đơn vị xuất bản, chuyên gia và cộng đồng.',
      'Connect authors, publishers, experts and readers so they can share their experience.'), t('Hỗ trợ người dùng tiếp cận các kiến thức, công cụ và giải pháp nhằm chủ động phòng ngừa, nhận diện và xử lý hành vi xâm phạm bản quyền.',
      'Help users find the tools and knowledge to prevent, identify and address infringement.')];
  const duties = [
    [t('Cung cấp thông tin',
      'Information'), t('Cập nhật, tổng hợp và hệ thống hóa thông tin liên quan đến bản quyền nội dung số, thực trạng vi phạm bản quyền, chính sách pháp luật và những vấn đề đặt ra đối với ngành xuất bản trong quá trình chuyển đổi số.',
      'Report on digital rights, infringement, legislation and the challenges publishers face as they adopt digital technology.')],
    [t('Phổ biến kiến thức',
      'Education'), t('Cung cấp kiến thức về quyền tác giả, quyền sở hữu trí tuệ, các hình thức vi phạm bản quyền và những nguyên tắc sử dụng nội dung số hợp pháp, giúp độc giả hiểu đúng và chủ động thực hiện trách nhiệm của mình.',
      'Explain intellectual property, common forms of infringement and the principles of lawful use so readers can act responsibly.')],
    [t('Truyền thông và nâng cao nhận thức',
      'Public awareness'), t('Lan tỏa thông điệp tôn trọng bản quyền thông qua các hình thức truyền thông đa phương tiện, góp phần thay đổi nhận thức, thái độ và hành vi của cộng đồng đối với các sản phẩm xuất bản số.',
      'Use multimedia to show how everyday choices affect digital creators and encourage respect for copyright.')],
    [t('Giới thiệu giải pháp bảo vệ bản quyền',
      'Copyright solutions'), t('Chia sẻ những phương thức, công nghệ và kinh nghiệm trong việc bảo vệ, quản lý và khai thác bản quyền nội dung số; đồng thời giới thiệu các mô hình xuất bản và phân phối nội dung hợp pháp.',
      'Share tools and practical experience in rights management, protection and licensing, including legal distribution models.')],
    [t('Kết nối và lan tỏa giá trị',
      'Community'), t('Hướng tới xây dựng không gian kết nối giữa tác giả, nhà xuất bản, đơn vị phát hành, chuyên gia và độc giả, khuyến khích sự chia sẻ kiến thức, kinh nghiệm và trách nhiệm chung trong công tác bảo vệ bản quyền.',
      'Bring authors, publishers, distributors, experts and readers together to exchange ideas and share responsibility for protecting copyright.')],
  ];
  const values = [
    [t('Tôn trọng',
      'Respect'), t('Tôn trọng quyền tác giả, quyền sở hữu trí tuệ và thành quả lao động sáng tạo.',
      'Respect authors’ rights, intellectual property and creative work.')],
    [t('Chính xác',
      'Accuracy'), t('Đề cao tính khách quan, minh bạch và độ tin cậy của thông tin.',
      'Provide objective, transparent and reliable information.')],
    [t('Trách nhiệm',
      'Responsibility'), t('Thúc đẩy ý thức và trách nhiệm của mỗi cá nhân, tổ chức khi tham gia môi trường số.',
      'Encourage individuals and organizations to act responsibly online.')],
    [t('Sáng tạo',
      'Creativity'), t('Khuyến khích đổi mới tư duy, ứng dụng công nghệ và phát triển các giải pháp bảo vệ bản quyền.',
      'Explore new ideas and technologies for protecting copyright.')],
    [t('Bền vững',
      'Sustainability'), t('Hướng đến sự phát triển lâu dài của ngành xuất bản trên cơ sở hài hòa lợi ích giữa người sáng tạo, đơn vị xuất bản và cộng đồng.',
      'Balance the long-term interests of creators, publishers and readers.')],
  ];

  return `<div class="about-page">
    <h1>${t('Về chúng tôi', 'About us')}</h1>
    <nav aria-label="${t('Mục lục', 'Contents')}">${chapters.map(([id, title], i) =>
      `<a href="#${id}">${i + 1}. ${i === 5 ? t('Thông điệp', 'Message') : title.replace(' và ', ' &amp; ')}</a>`).join('')}</nav>
    ${chapter(0, `<div class="about-opening">
      <div><p>${t('Trong bối cảnh chuyển đổi số diễn ra mạnh mẽ, hoạt động xuất bản đang đứng trước những cơ hội phát triển mới, đồng thời cũng phải đối mặt với không ít thách thức trong công tác bảo vệ bản quyền nội dung số. Sự phát triển của công nghệ giúp tri thức được lan tỏa nhanh chóng, nhưng cũng làm gia tăng nguy cơ sao chép, phát tán và khai thác trái phép các sản phẩm xuất bản trên môi trường số.',
      'Digital publishing opens new ways to share knowledge. It also makes it easier to copy, distribute and use published works without permission.')}</p><p>${t('<strong>Xuất bản &amp; Bản quyền số</strong> là website thông tin chuyên đề về bảo vệ bản quyền nội dung số trong lĩnh vực xuất bản tại Việt Nam, được xây dựng với mong muốn nâng cao nhận thức cộng đồng, bảo vệ những giá trị sáng tạo, khuyến khích thói quen tôn trọng bản quyền và góp phần thúc đẩy sự phát triển lành mạnh, bền vững của ngành xuất bản trong kỷ nguyên số.',
      '<strong>Publishing &amp; Digital Copyright</strong> covers the protection of digital publishing rights in Vietnam. We encourage readers to respect copyright, support creators and help Vietnamese publishing grow sustainably.')}</p></div>
      <div class="about-emblem" aria-hidden="true">
        <svg viewBox="0 0 473 64">
          <defs>
            <path id="book-left" d="M32 59 Q140 38 210 5"/>
            <path id="book-right" d="M231 5 Q323 45 423 59"/>
          </defs>
          <text><textPath href="#book-left" textLength="175">${t('XUẤT BẢN &amp;', 'PUBLISHING &amp;')}</textPath></text>
          <text><textPath href="#book-right" textLength="200">${t('BẢN QUYỀN SỐ', 'DIGITAL COPYRIGHT')}</textPath></text>
        </svg>
        <img src="assets/images/about-book.webp" alt="" width="473" height="432"></div>
      <blockquote>${t('Chúng tôi tin rằng mỗi tác phẩm không chỉ là một sản phẩm tri thức, mà còn là kết tinh của thời gian, tâm huyết, trí tuệ và công sức sáng tạo. Bảo vệ bản quyền chính là bảo vệ những giá trị ấy, đồng thời tạo động lực để tri thức tiếp tục được sản sinh và lan tỏa.',
      'Every work reflects the time, care, thought and effort of its creator. Protecting copyright values that work and gives people a reason to keep creating and sharing knowledge.')}</blockquote>
    </div>`)}
    ${chapter(1, `<div class="about-purpose">
      <div class="about-wordmark"><span>${t('Xuất bản', 'Publishing')}</span> <b>&amp;</b> <span>${t('Bản quyền số', 'Digital copyright')}</span></div>
      <p>${t('Website Xuất bản & Bản quyền số hoạt động với tôn chỉ tôn trọng quyền sở hữu trí tuệ, đề cao giá trị sáng tạo, lan tỏa văn hóa sử dụng nội dung có bản quyền và thúc đẩy sự phát triển bền vững của ngành xuất bản Việt Nam trên môi trường số.',
      'Publishing & Digital Copyright promotes respect for intellectual property, creativity, licensed content and the sustainable growth of digital publishing in Vietnam.')}</p><p>${t('Thông qua việc cung cấp thông tin, phổ biến kiến thức và nâng cao nhận thức xã hội, website hướng đến những mục đích sau:',
      'Through reporting and education, we aim to')}</p>
      <ul>${goals.map(goal => `<li>${goal}</li>`).join('')}</ul>
    </div>`)}
    ${chapter(2, `<div class="about-mission">
      <div><h3>${t('Sứ mệnh', 'Mission')}</h3><p>${t('Đưa kiến thức về bản quyền đến gần hơn với cộng đồng; chuyển hóa thông tin và nhận thức thành những hành động thiết thực trong việc tôn trọng, bảo vệ và sử dụng hợp pháp các sản phẩm xuất bản số.',
      'Make copyright easier to understand and show readers how to respect, protect and use digital publications legally.')}</p><p>${t('Thông qua hoạt động truyền thông, phổ biến kiến thức, chia sẻ giải pháp và kết nối cộng đồng, website mong muốn góp phần bảo vệ thành quả lao động trí tuệ, khuyến khích sáng tạo và xây dựng môi trường xuất bản số lành mạnh, công bằng và có trách nhiệm.',
      'By sharing knowledge and practical solutions, we support creators and help build a fair and responsible digital publishing community.')}</p></div>
      <div><h3>${t('Tầm nhìn', 'Vision')}</h3><p>${t('Trở thành một địa chỉ thông tin chuyên đề có uy tín và giá trị tham khảo về bảo vệ bản quyền nội dung số trong lĩnh vực xuất bản tại Việt Nam; từng bước phát triển thành không gian kết nối tri thức, kinh nghiệm và giải pháp giữa các chủ thể trong hệ sinh thái xuất bản số.',
      'Become a trusted source on digital copyright in Vietnamese publishing where authors, publishers and readers can exchange knowledge, experience and solutions.')}</p><p>${t('Website hướng đến một tương lai nơi bản quyền được tôn trọng, tri thức được lan tỏa hợp pháp, công nghệ được ứng dụng hiệu quả và các giá trị sáng tạo được bảo vệ một cách bền vững.',
      'We envision a future where people respect copyright, share knowledge legally, use technology effectively and protect creative work for generations.')}</p></div>
    </div>`)}
    ${chapter(3, `<p class="about-purpose">${t('<strong>Xuất bản &amp; Bản quyền số</strong> được định hướng trở thành một kênh thông tin, truyền thông và phổ biến kiến thức chuyên đề, tập trung vào các chức năng và nhiệm vụ chính:',
      '<strong>Publishing &amp; Digital Copyright</strong> focuses on five areas of reporting and public education.')}</p>
      <ol class="about-duties">${duties.map(([title, text], i) =>
        `<li><span aria-hidden="true">${i + 1}</span><h3>${title}</h3>${text}</li>`).join('')}</ol>`)}
    ${chapter(4, `<dl class="about-values">${values.map(([title, text]) =>
      `<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>`)}
    ${chapter(5, `<div class="about-message">
      <h3><span>${t('<i>B</i>ảo vệ bản quyền', 'Protect copyright')}</span> <span>${t('<i>K</i>ết nối tri thức', 'Share knowledge')}</span></h3>
      <p>${t('Mỗi hành động sử dụng nội dung có bản quyền không chỉ thể hiện sự tuân thủ pháp luật, mà còn là sự trân trọng đối với những người đã dành tâm huyết để tạo nên các giá trị tri thức cho cộng đồng.',
      'Using licensed content shows respect for the people who devoted their time and energy to creating knowledge for everyone.')}</p><p>${t('<strong>Xuất bản &amp; Bản quyền số</strong> mong muốn đồng hành cùng cộng đồng trong hành trình xây dựng một môi trường số nơi tri thức được sẻ chia một cách có trách nhiệm, sự sáng tạo được bảo vệ và những giá trị văn hóa được tiếp nối qua các thế hệ.',
      '<strong>Publishing &amp; Digital Copyright</strong> works with the community to share knowledge responsibly, protect creativity and pass cultural values on to future generations.')}</p>
    </div>`)}
  </div>`;
}
