const careersData = [
    {
        id: "software-sys",
        name: "Phát triển phần mềm và Hệ thống",
        group: "tech",
        groupLabel: "Công nghệ và Dữ liệu",
        fitFor: "Người thích xây dựng sản phẩm số, tư duy logic rõ ràng và làm việc với hệ thống.",
        tasks: "Thiết kế, lập trình ứng dụng, kiểm thử, tối ưu hiệu năng và duy trì hệ thống vận hành.",
        skills: "Tư duy giải quyết vấn đề, thuật toán, đọc tài liệu kỹ thuật, phối hợp làm việc nhóm.",
        environment: "Doanh nghiệp phần mềm, đội sản phẩm số, mô hình linh hoạt theo dự án.",
        outlook: "Nhu cầu ổn định ở các tổ chức chuyển đổi số, tài chính và dịch vụ trực tuyến.",
    },
    {
        id: "ai-data",
        name: "Trí tuệ nhân tạo và Khoa học dữ liệu",
        group: "tech",
        groupLabel: "Công nghệ và Dữ liệu",
        fitFor: "Người mạnh về tư duy định lượng, thích tìm quy luật từ dữ liệu và bài toán dự báo.",
        tasks: "Thu thập, làm sạch dữ liệu, xây dựng mô hình phân tích và ứng dụng AI vào thực tế.",
        skills: "Toán thống kê, tư duy dữ liệu, lập trình, tư duy kiểm chứng giả thuyết.",
        environment: "Phòng phân tích dữ liệu, bộ phận R&D, doanh nghiệp ứng dụng công nghệ số.",
        outlook: "Phát triển mạnh khi doanh nghiệp ra quyết định dựa trên dữ liệu và tự động hóa.",
    },
    {
        id: "sec-iot",
        name: "An toàn thông tin và IoT",
        group: "tech",
        groupLabel: "Công nghệ và Dữ liệu",
        fitFor: "Người cẩn trọng, thích bảo vệ hệ thống hoặc kết nối cảm biến với thiết bị thực tế.",
        tasks: "Giám sát bảo mật hệ thống, xử lý sự cố mạng, lập trình thiết bị IoT và truyền dữ liệu.",
        skills: "Tư duy hệ thống, tính kỷ luật, khả năng tìm lỗi chi tiết và giữ bình tĩnh khi xử lý sự cố.",
        environment: "Hạ tầng mạng, doanh nghiệp thiết bị thông minh, trung tâm vận hành hệ thống.",
        outlook: "Quan trọng cùng sự mở rộng của thiết bị kết nối và yêu cầu bảo vệ dữ liệu.",
    },

    {
        id: "aerospace",
        name: "Kỹ thuật Hàng không",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không và Khoa học ứng dụng",
        fitFor: "Người mê Vật lý bay, khí động học, kết cấu chính xác và làm việc theo chuẩn an toàn cao.",
        tasks: "Phân tích khí động học, kết cấu tàu bay, bảo dưỡng kỹ thuật và kiểm tra tiêu chuẩn an toàn.",
        skills: "Cơ học, nhiệt học, toán kỹ thuật, tính tỉ mỉ cao và tuân thủ quy trình nghiêm ngặt.",
        environment: "Đơn vị kỹ thuật hàng không, cơ khí chính xác, phòng mô phỏng và bảo dưỡng.",
        outlook: "Đặc thù cao, gắn với vận tải hàng không, bảo dưỡng kỹ thuật và công nghiệp chính xác.",
    },
    {
        id: "mech-auto-semi",
        name: "Cơ khí, Tự động hóa và Bán dẫn",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không và Khoa học ứng dụng",
        fitFor: "Người thích cơ chế vận hành vật lý, máy móc, dây chuyền tự động hoặc linh kiện vi mạch.",
        tasks: "Thiết kế chi tiết cơ khí, lập trình điều khiển tự động, kiểm thử thiết bị hoặc quy trình bán dẫn.",
        skills: "Nền tảng Toán Lý vững, tư duy mô hình hóa, đọc bản vẽ kỹ thuật và thực hành phòng lab.",
        environment: "Nhà máy sản xuất, xưởng tự động hóa, phòng thí nghiệm và doanh nghiệp kỹ thuật.",
        outlook: "Gắn với sản xuất công nghiệp hiện đại, tự động hóa và chuỗi cung ứng công nghệ lõi.",
    },
    {
        id: "math-phys-quant",
        name: "Toán ứng dụng, Vật lý và Phân tích định lượng",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không và Khoa học ứng dụng",
        fitFor: "Người yêu thích con số, quy luật tự nhiên, mô hình toán học và đánh giá rủi ro định lượng.",
        tasks: "Xây dựng mô hình tính toán, phân tích dữ liệu định lượng, đánh giá rủi ro và tối ưu bài toán.",
        skills: "Tư duy trừu tượng, xác suất thống kê, lập luận chặt chẽ và độ chính xác cao.",
        environment: "Viện nghiên cứu, khối phân tích rủi ro tài chính, mô phỏng và dự báo.",
        outlook: "Nền tảng rộng để đi sâu vào nghiên cứu, mô hình hóa hoặc phân tích định lượng.",
    },

    {
        id: "fin-bank-acc",
        name: "Tài chính, Ngân hàng và Kế toán",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính và Vận hành",
        fitFor: "Người cẩn thận với con số, thích quản lý dòng tiền, đánh giá hiệu quả tài chính và tuân thủ chuẩn mực.",
        tasks: "Quản trị tài chính, phân tích tín dụng, lập báo cáo kế toán, kiểm soát chi phí và dòng tiền.",
        skills: "Tư duy số liệu, tính chính xác, hiểu biết quy định tài chính và khả năng lập kế hoạch.",
        environment: "Ngân hàng, công ty tài chính, kiểm toán, phòng tài chính kế toán doanh nghiệp.",
        outlook: "Ổn định và luôn cần thiết cho mọi tổ chức có hoạt động tài chính, đầu tư và kế toán.",
    },
    {
        id: "biz-mkt-ecom",
        name: "Kinh doanh, Marketing và Thương mại điện tử",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính và Vận hành",
        fitFor: "Người thích thị trường, hành vi mua sắm, bán hàng, xây dựng thương hiệu và tối ưu doanh thu.",
        tasks: "Nghiên cứu thị trường, lập kế hoạch kinh doanh, triển khai chiến dịch marketing và bán hàng số.",
        skills: "Giao tiếp, nắm bắt xu hướng, đọc chỉ số kinh doanh, linh hoạt và thuyết phục.",
        environment: "Doanh nghiệp thương mại, sàn thương mại điện tử, công ty tiêu dùng và agency.",
        outlook: "Rộng mở ở nhiều ngành hàng, đòi hỏi cập nhật liên tục kênh bán và hành vi khách hàng.",
    },
    {
        id: "logistics-scm",
        name: "Logistics và Quản trị chuỗi cung ứng",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính và Vận hành",
        fitFor: "Người giỏi điều phối, thích tối ưu thời gian, chi phí và dòng chảy hàng hóa từ đầu đến cuối.",
        tasks: "Điều phối vận tải, quản lý kho bãi, xuất nhập khẩu, dự báo nhu cầu và tối ưu chuỗi cung ứng.",
        skills: "Tư duy vận hành hệ thống, đàm phán, xử lý tình huống phát sinh và ngoại ngữ nghiệp vụ.",
        environment: "Doanh nghiệp logistics, xuất nhập khẩu, cảng, kho vận và chuỗi sản xuất phân phối.",
        outlook: "Gắn trực tiếp với giao thương, xuất nhập khẩu và hệ thống phân phối hàng hóa.",
    },

    {
        id: "law",
        name: "Luật",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục, Sức khỏe và Xã hội",
        fitFor: "Người thích lập luận chặt chẽ, đọc hiểu văn bản quy phạm, tranh luận có căn cứ và bảo vệ quyền lợi.",
        tasks: "Nghiên cứu quy định pháp luật, soạn thảo hợp đồng, tư vấn tuân thủ và giải quyết tranh chấp.",
        skills: "Tư duy logic pháp lý, đọc hiểu sâu, viết lập luận rõ ràng, cẩn trọng và khách quan.",
        environment: "Văn phòng luật, pháp chế doanh nghiệp, cơ quan hành chính, tư pháp và trọng tài.",
        outlook: "Cần thiết khi doanh nghiệp và giao dịch xã hội ngày càng chú trọng tuân thủ pháp luật.",
    },
    {
        id: "education",
        name: "Giáo dục và đào tạo",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục, Sức khỏe và Xã hội",
        fitFor: "Người kiên nhẫn, thích giải thích vấn đề phức tạp thành dễ hiểu và đồng hành cùng sự tiến bộ của người khác.",
        tasks: "Soạn giáo án, giảng dạy chuyên môn, thiết kế bài giảng, đánh giá năng lực và hướng dẫn học tập.",
        skills: "Truyền đạt mạch lạc, sự kiên nhẫn, khả năng quan sát người học và cập nhật phương pháp dạy.",
        environment: "Trường học các cấp, trung tâm đào tạo, bộ phận đào tạo nội bộ của tổ chức.",
        outlook: "Bền vững cùng nhu cầu giáo dục phổ thông, đại học, ngoại ngữ, kỹ năng và đào tạo nghề.",
    },
    {
        id: "psych-social",
        name: "Tâm lý học và công tác xã hội",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục, Sức khỏe và Xã hội",
        fitFor: "Người biết lắng nghe, thấu cảm sâu sắc, quan tâm tới sức khỏe tinh thần và hỗ trợ cộng đồng.",
        tasks: "Tham vấn tâm lý, hỗ trợ phát triển cá nhân, thiết kế chương trình cộng đồng và đánh giá tác động xã hội.",
        skills: "Lắng nghe chủ động, giữ ranh giới nghề nghiệp, tư duy phân tích hành vi và sự đồng cảm.",
        environment: "Trường học, trung tâm tham vấn, tổ chức cộng đồng, bệnh viện hoặc bộ phận nhân sự.",
        outlook: "Được quan tâm nhiều hơn khi nhu cầu chăm sóc tinh thần và hỗ trợ xã hội ngày càng rõ nét.",
    },
    {
        id: "healthcare-bio",
        name: "Y Dược và Khoa học sức khỏe",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục, Sức khỏe và Xã hội",
        fitFor: "Người chịu áp lực tốt, cực kỳ cẩn trọng, thích khoa học sự sống và muốn chăm sóc sức khỏe con người.",
        tasks: "Chẩn đoán, điều trị, dược lâm sàng, xét nghiệm hoặc chăm sóc sức khỏe theo phác đồ chuyên môn.",
        skills: "Trí nhớ và học tập cường độ cao, độ chính xác tuyệt đối, đạo đức nghề nghiệp và sự bền bỉ.",
        environment: "Bệnh viện, phòng khám, nhà thuốc, trung tâm y tế hoặc phòng nghiên cứu dược phẩm.",
        outlook: "Nhu cầu thiết yếu và lâu dài, đòi hỏi quá trình đào tạo bài bản và gắn bó chuyên sâu.",
    },

    {
        id: "arch-space",
        name: "Kiến trúc",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc và Truyền thông",
        fitFor: "Người có tư duy không gian ba chiều, thẩm mỹ và thích kiến tạo công trình hoặc không gian sống.",
        tasks: "Lên ý tưởng kiến trúc, thiết kế mặt bằng nội thất, dựng phối cảnh và phối hợp thi công.",
        skills: "Tư duy không gian, thẩm mỹ, vẽ kỹ thuật, phần mềm dựng hình và phối hợp hiện trường.",
        environment: "Công ty kiến trúc, studio nội thất, đơn vị phát triển công trình và không gian.",
        outlook: "Gắn với đô thị hóa, cải tạo không gian sống, thương mại và công trình bền vững.",
    },
    {
        id: "graphic-uiux",
        name: "Thiết kế đồ họa",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc và Truyền thông",
        fitFor: "Người nhạy bén với màu sắc, bố cục, giao diện số và thích tạo ra sản phẩm vừa đẹp vừa dễ dùng.",
        tasks: "Thiết kế nhận diện hình ảnh, giao diện web/app, luồng tương tác người dùng và hệ thống thiết kế.",
        skills: "Thẩm mỹ thị giác, thấu cảm người dùng, công cụ thiết kế và khả năng bảo vệ giải pháp.",
        environment: "Công ty sản phẩm số, brand studio, agency thiết kế hoặc làm việc theo dự án.",
        outlook: "Ổn định ở các sản phẩm số và thương hiệu chú trọng trải nghiệm thị giác lẫn tương tác.",
    },
    {
        id: "media-content",
        name: "Truyền thông số",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc và Truyền thông",
        fitFor: "Người thích kể chuyện, làm video, viết bài, bắt nhịp xu hướng và kết nối thông tin với công chúng.",
        tasks: "Lên ý tưởng chiến dịch truyền thông, viết kịch bản, quay dựng nội dung và quản lý kênh.",
        skills: "Kể chuyện, biên tập ngôn ngữ, sản xuất nội dung đa kênh và linh hoạt xử lý tình huống.",
        environment: "Tòa soạn số, kênh nội dung, agency truyền thông, phòng truyền thông tổ chức.",
        outlook: "Đa dạng cơ hội nhưng cạnh tranh cao, yêu cầu rèn tư duy nội dung và kỹ năng thực chiến sớm.",
    }
];

const groupMeta = {
    tech: {
        title: "Công nghệ và Dữ liệu",
        summary: "Thiên về xây dựng hệ thống số, xử lý dữ liệu và giải pháp kỹ thuật gắn với phần mềm/thiết bị."
    },
    eng: {
        title: "Kỹ thuật, Hàng không và Khoa học ứng dụng",
        summary: "Thiên về nền tảng Toán Lý, cơ chế vật lý, kỹ thuật chuyên sâu, hàng không và phân tích định lượng."
    },
    biz: {
        title: "Kinh tế, Tài chính và Vận hành",
        summary: "Thiên về dòng tiền, thị trường, kinh doanh, chuỗi cung ứng và tối ưu hiệu quả vận hành."
    },
    social: {
        title: "Pháp luật, Giáo dục, Sức khỏe và Xã hội",
        summary: "Thiên về quy chuẩn pháp lý, đào tạo, con người, cộng đồng và chăm sóc sức khỏe."
    },
    creative: {
        title: "Thiết kế, Kiến trúc và Truyền thông",
        summary: "Thiên về không gian, thẩm mỹ, giao diện, kể chuyện và truyền tải thông điệp tới người xem."
    }
};

function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(`tab-${tabId}`).classList.add('active');
    if (btnElement) btnElement.classList.add('active');
}

const wizardQuestions10 = [
    {
        q: "1. Lướt TikTok, YouTube hay Reels lúc rảnh, kiểu video nào dễ làm bạn dừng lại xem hết nhất?",
        options: [
            { group: "tech", text: "Mẹo hay trên điện thoại, máy tính hoặc mấy thứ giúp làm việc nhanh gọn hơn." },
            { group: "eng", text: "Quá trình người ta chế tạo đồ vật, giải thích về máy móc hay thiên nhiên." },
            { group: "biz", text: "Chuyện kinh doanh, cách người ta kiếm tiền, bán hàng hoặc quản lý chi tiêu." },
            { group: "social", text: "Chuyện tâm lý, cách ứng xử giữa người với người hoặc mấy vụ tranh luận đời sống." },
            { group: "creative", text: "Decor phòng, phối đồ, vẽ vời, quay dựng phim ảnh đẹp mắt." }
        ]
    },
    {
        q: "2. Lỡ đi lạc ở một khu phố lạ hoặc trung tâm thương mại lớn, bạn thường tìm đường ra kiểu gì?",
        options: [
            { group: "tech", text: "Mở ngay bản đồ trên điện thoại, định vị xem mình đang đứng ở đâu rồi đi theo chỉ dẫn." },
            { group: "social", text: "Quay sang hỏi bảo vệ hoặc người đi đường gần đó cho nhanh và đỡ tốn thời gian." },
            { group: "eng", text: "Nhìn biển chỉ dẫn, sơ đồ lối đi và nhớ lại hướng lúc nãy mình vừa rẽ vào." },
            { group: "creative", text: "Để ý mấy cửa hàng, bảng hiệu hoặc góc trang trí nổi bật để nhận ra dấu vết quen." },
            { group: "biz", text: "Tìm lối gần cửa ra vào chính hoặc khu đông người qua lại nhất." }
        ]
    },
    {
        q: "3. Khi đọc thấy một tin đồn hay drama đang rầm rộ trên mạng xã hội, phản ứng của bạn là gì?",
        options: [
            { group: "social", text: "Đặt mình vào vị trí người trong cuộc để hiểu vì sao họ lại hành xử như vậy." },
            { group: "eng", text: "Tìm nguồn gốc thông tin, đối chiếu bằng chứng xem thật giả thế nào rồi mới tin." },
            { group: "biz", text: "Nhìn xem ai đang được lợi hoặc mất gì sau câu chuyện ồn ào này." },
            { group: "tech", text: "Lần theo dòng thời gian từng mốc sự kiện để ghép lại toàn bộ diễn biến." },
            { group: "creative", text: "Chú ý tới mấy ảnh chế, video bắt trend hoặc cách mọi người kể lại câu chuyện đó." }
        ]
    },
    {
        q: "4. Đi xem phim ở rạp hoặc xem một buổi biểu diễn trực tiếp một mình, bạn thường thích chọn chỗ ngồi ra sao?",
        options: [
            { group: "eng", text: "Chỗ giữa trung tâm để góc nhìn thẳng, âm thanh và hình ảnh cân đối nhất." },
            { group: "creative", text: "Chỗ nhìn bao quát được cả sân khấu, ánh sáng lẫn không gian xung quanh." },
            { group: "tech", text: "Chỗ gần lối đi, dễ ra vào và đặt đồ đạc gọn mà không vướng ai." },
            { group: "social", text: "Không thích đi một mình, sẽ rủ thêm bạn đi cùng hoặc ngồi những chỗ đông vui." },
            { group: "biz", text: "Hạng ghế có mức giá hợp lý nhất so với trải nghiệm nhận được." }
        ]
    },
    {
        q: "5. Đi mua một món đồ hơi đắt tiền một chút, bạn hay cân nhắc điều gì đầu tiên?",
        options: [
            { group: "biz", text: "Giá này có hời không, dùng được bao lâu và có đáng bỏ tiền ra không." },
            { group: "creative", text: "Kiểu dáng, màu sắc nhìn có ưng mắt và hợp gu của mình không." },
            { group: "eng", text: "Chất liệu có chắc chắn, bền bỉ và hoạt động ổn định không." },
            { group: "tech", text: "Có tính năng gì tiện lợi, thông minh giúp mình đỡ tốn công hơn không." },
            { group: "social", text: "Người thân hay bạn bè dùng rồi đánh giá thế nào, có an toàn không." }
        ]
    },
    {
        q: "6. Lúc làm bài tập nhóm ở trường, kiểu thành viên nào làm bạn mệt mỏi nhất?",
        options: [
            { group: "eng", text: "Làm qua loa cho xong, sai số hay thiếu chi tiết cũng tặc lưỡi bỏ qua." },
            { group: "social", text: "Tự ý làm theo ý mình mà không hỏi ý kiến hay tôn trọng cả nhóm." },
            { group: "creative", text: "Cứ bắt làm y chang mẫu cũ năm ngoái, không cho thử ý tưởng mới." },
            { group: "biz", text: "Họp bàn mãi mà không ai chịu chốt việc và không rõ bao giờ xong." },
            { group: "tech", text: "Cứ làm thủ công rườm rà trong khi có cách làm nhanh hơn gấp mấy lần." }
        ]
    },
    {
        q: "7. Khi ngồi vào một quán cà phê hoặc thư viện để học bài, bạn hay chọn chỗ như thế nào?",
        options: [
            { group: "creative", text: "Chỗ có ánh sáng đẹp, decor dễ chịu để ngồi có cảm hứng hơn." },
            { group: "tech", text: "Chỗ gần ổ cắm điện, Wi-Fi mạnh và bàn đủ rộng để bày đồ dùng." },
            { group: "eng", text: "Góc yên tĩnh, ít tiếng ồn và ngồi vững chãi để tập trung sâu." },
            { group: "social", text: "Chỗ dễ nhìn mọi thứ, có người xung quanh hoặc nhắn rủ thêm bạn ra ngồi cùng." },
            { group: "biz", text: "Chỗ thuận tiện đi lại, gọi nước nhanh và không bị giới hạn thời gian ngồi." }
        ]
    },
    {
        q: "8. Bình thường bạn hay ghi nhớ và sắp xếp lịch học, việc cần làm theo cách nào?",
        options: [
            { group: "tech", text: "Dùng app nhắc việc, lịch trên điện thoại hoặc bảng theo dõi tự động." },
            { group: "creative", text: "Dùng sổ tay, bút highlight nhiều màu hoặc dán giấy note cho sinh động." },
            { group: "biz", text: "Ưu tiên việc nào quan trọng hoặc gấp nhất thì làm trước cho kịp deadline." },
            { group: "eng", text: "Chia thời gian theo từng khung giờ cố định và làm đúng theo trình tự." },
            { group: "social", text: "Nhắc chéo với bạn bè hoặc học cùng nhau để có người đôn đốc." }
        ]
    },
    {
        q: "9. Khi phải tự đưa ra một quyết định quan trọng cho bản thân, bạn hay dựa vào đâu?",
        options: [
            { group: "eng", text: "Những gì thực tế đã chứng minh rõ ràng, chắc ăn và ít rủi ro." },
            { group: "biz", text: "Xem đường nào mở ra nhiều cơ hội tốt và xứng đáng với công sức bỏ ra." },
            { group: "creative", text: "Cảm giác hào hứng của bản thân xem mình có thực sự thích làm điều đó không." },
            { group: "social", text: "Xem lựa chọn đó có hợp tình hợp lý và tốt cho những người xung quanh không." },
            { group: "tech", text: "Sắp xếp mọi thứ theo trình tự logic xem đường đi nào trơn tru nhất." }
        ]
    },
    {
        q: "10. Tự nhiên nhận được một tin nhắn nhờ vả gấp lúc đang bận, bạn thường xử lý sao?",
        options: [
            { group: "social", text: "Hỏi kỹ xem họ đang cần gấp tới mức nào rồi cố gắng thu xếp hỗ trợ." },
            { group: "tech", text: "Xem việc đó có làm nhanh trên máy/ điện thoại được không rồi gửi lại luôn." },
            { group: "eng", text: "Kiểm tra lại thông tin người gửi đưa có đủ và chính xác chưa rồi mới làm." },
            { group: "biz", text: "Cân nhắc xem có ảnh hưởng tới lịch trình hiện tại của mình không trước khi nhận." },
            { group: "creative", text: "Cố gắng làm hoàn hảo, không muốn gửi đại một sản phẩm sơ sài dù hơi gấp." }
        ]
    }
];

let currentQIndex = 0;
const userAnswers = new Array(wizardQuestions10.length).fill(null);

function renderCurrentQuestion() {
    const qObj = wizardQuestions10[currentQIndex];
    const total = wizardQuestions10.length;
    const box = document.getElementById("single-question-box");
    const progressText = document.getElementById("quiz-progress-text");
    const progressBar = document.getElementById("quiz-progress-bar");
    const prevBtn = document.getElementById("btn-prev-q");
    const nextBtn = document.getElementById("btn-next-q");

    if (!box) return;

    progressText.textContent = `${currentQIndex + 1} / ${total}`;
    progressBar.style.width = `${((currentQIndex + 1) / total) * 100}%`;

    prevBtn.disabled = currentQIndex === 0;
    nextBtn.textContent = currentQIndex === total - 1 ? "Xem kết quả" : "Tiếp theo";

    const selectedIdx = userAnswers[currentQIndex];
    const optionLetters = ["A", "B", "C", "D", "E"];

    box.innerHTML = `
        <h3 class="single-q-title">${qObj.q}</h3>
        <div class="choice-list">
            ${qObj.options.map((opt, idx) => {
                const isChecked = selectedIdx === idx;
                return `
                    <label class="choice-item ${isChecked ? "selected" : ""}" onclick="selectChoice(${idx})">
                        <input type="radio" name="wizard_choice" value="${idx}" ${isChecked ? "checked" : ""}>
                        <span><strong>${optionLetters[idx]}.</strong> ${opt.text}</span>
                    </label>
                `;
            }).join("")}
        </div>
    `;
}

function selectChoice(optionIdx) {
    userAnswers[currentQIndex] = optionIdx;
    renderCurrentQuestion();
}

function prevQuestion() {
    if (currentQIndex > 0) {
        currentQIndex--;
        renderCurrentQuestion();
    }
}

function nextQuestion() {
    if (userAnswers[currentQIndex] === null) {
        alert("Bạn hãy chọn một phương án trước khi sang câu tiếp theo nhé.");
        return;
    }

    if (currentQIndex < wizardQuestions10.length - 1) {
        currentQIndex++;
        renderCurrentQuestion();
    } else {
        showWizardResult();
    }
}

function showWizardResult() {
    const scores = { tech: 0, eng: 0, biz: 0, social: 0, creative: 0 };

    wizardQuestions10.forEach((qObj, idx) => {
        const chosenIdx = userAnswers[idx];
        if (chosenIdx !== null && qObj.options[chosenIdx]) {
            const grp = qObj.options[chosenIdx].group;
            scores[grp] += 1;
        }
    });

    const totalQuestions = wizardQuestions10.length;

    const rankedGroups = Object.entries(scores)
        .filter(([, val]) => val > 0)
        .sort((a, b) => b[1] - a[1]);

    const [topGroup] = rankedGroups[0];
    const secondGroup = rankedGroups[1] ? rankedGroups[1][0] : null;

    const scorePillsHtml = rankedGroups.map(([key, val]) => {
        const pct = Math.round((val / totalQuestions) * 100);
        return `
            <div class="score-pill">
                <div><strong>${groupMeta[key].title}</strong></div>
                <div>${val}/${totalQuestions} câu (${pct}%)</div>
            </div>
        `;
    }).join("");

    const primaryCareers = careersData.filter(c => c.group === topGroup);
    const secondaryCareers = secondGroup
        ? careersData.filter(c => c.group === secondGroup).slice(0, 2)
        : [];

    const recommendedList = [...primaryCareers, ...secondaryCareers];

    const orientCardsHtml = [
        ...primaryCareers.map(c => `
            <div class="orient-card">
            <h4>${c.name} <span class="badge">Phù hợp</span></h4>
            <p><strong>Phù hợp vì:</strong> ${c.fitFor}</p>
            <p><strong>Năng lực cốt lõi:</strong> ${c.skills}</p>
        </div>
        `),
    
        ...secondaryCareers.map(c => `
        <div class="orient-card">
            <h4>${c.name} <span class="badge badge-denim">Đáng cân nhắc</span></h4>
            <p><strong>Phù hợp vì:</strong> ${c.fitFor}</p>
            <p><strong>Năng lực cốt lõi:</strong> ${c.skills}</p>
        </div>
        `)
    ].join("");

    const uniRecommendHtml = recommendedList.map(c => `
        <div class="uni-block">
            <div><strong>${c.name}:</strong> ${c.vnUnis}</div>
        </div>
    `).join("");

    const resultBox = document.getElementById("quiz-result");
    resultBox.innerHTML = `
        <h3>Hồ sơ nổi bật: ${groupMeta[topGroup].title}</h3>
        <p style="margin-top: 6px;">${groupMeta[topGroup].summary}</p>

        <div class="score-bar-list">${scorePillsHtml}</div>

       <h4 class="orient-section-title">Định hướng ngành nghề đề xuất để bạn xem xét tiếp:</h4>
        ${orientCardsHtml}

        <div style="margin-top: 18px;">
            <button type="button" class="btn-secondary" onclick="restartWizard()">Làm lại từ câu 1</button>
        </div>
    `;
    resultBox.classList.remove("hidden");
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function restartWizard() {
    currentQIndex = 0;
    userAnswers.fill(null);
    document.getElementById("quiz-result").classList.add("hidden");
    renderCurrentQuestion();
}

function initCompareSelects() {
    const select1 = document.getElementById('compare-select-1');
    const select2 = document.getElementById('compare-select-2');

    careersData.forEach((career, index) => {
        select1.innerHTML += `<option value="${career.id}" ${index === 0 ? 'selected' : ''}>${career.name}</option>`;
        select2.innerHTML += `<option value="${career.id}" ${index === 3 ? 'selected' : ''}>${career.name}</option>`;
    });
}

function renderCareers() {
    const filter = document.getElementById('career-filter').value;
    const careerList = document.getElementById('career-list');

    const filtered = filter === 'all'
        ? careersData
        : careersData.filter(c => c.group === filter);

    careerList.innerHTML = filtered.map(career => `
        <div class="item-card">
            <span class="badge">${career.groupLabel}</span>
            <h3>${career.name}</h3>
            <p><strong>Hợp với ai:</strong> ${career.fitFor}</p>
            <p><strong>Công việc chính:</strong> ${career.tasks}</p>
            <p><strong>Kỹ năng cần có:</strong> ${career.skills}</p>
            <p><strong>Môi trường:</strong> ${career.environment}</p>
            <p><strong>Triển vọng:</strong> ${career.outlook}</p>
        </div>
    `).join('');
}

function compareCareers() {
    const id1 = document.getElementById('compare-select-1').value;
    const id2 = document.getElementById('compare-select-2').value;
    const c1 = careersData.find(c => c.id === id1);
    const c2 = careersData.find(c => c.id === id2);

    const compareResult = document.getElementById('compare-result');
    compareResult.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Tiêu chí phân tích</th>
                    <th>${c1.name}</th>
                    <th>${c2.name}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Nhóm định hướng</strong></td>
                    <td>${c1.groupLabel}</td>
                    <td>${c2.groupLabel}</td>
                </tr>
                <tr>
                    <td><strong>Phù hợp với kiểu người</strong></td>
                    <td>${c1.fitFor}</td>
                    <td>${c2.fitFor}</td>
                </tr>
                <tr>
                    <td><strong>Nội dung công việc</strong></td>
                    <td>${c1.tasks}</td>
                    <td>${c2.tasks}</td>
                </tr>
                <tr>
                    <td><strong>Kỹ năng yêu cầu</strong></td>
                    <td>${c1.skills}</td>
                    <td>${c2.skills}</td>
                </tr>
                <tr>
                    <td><strong>Môi trường làm việc</strong></td>
                    <td>${c1.environment}</td>
                    <td>${c2.environment}</td>
                </tr>
                <tr>
                    <td><strong>Triển vọng và thị trường</strong></td>
                    <td>${c1.outlook}</td>
                    <td>${c2.outlook}</td>
                </tr>
            </tbody>
        </table>
    `;
    compareResult.classList.remove('hidden');
}

// 4. GỢI Ý TRƯỜNG ĐẠI HỌC VIỆT NAM
const vnRegionLabels = {
    bac: "Miền Bắc",
    trung: "Miền Trung",
    nam: "Miền Nam"
};

const vnUniCatalog = {
    "software-sys": {
        bac: [
            { name: "Trường đại học Công nghệ - ĐHQGHN", loc: "Hà Nội" },
            { name: "Đại học Bách khoa Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Công nghệ Bưu chính Viễn thông", loc: "Hà Nội" },
            { name: "Trường đại học Công nghiệp Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Giao thông vận tải", loc: "Hà Nội" },
            { name: "Học viện Kỹ thuật Quân sự", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường Đại học Sư phạm Kỹ thuật – Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường Đại học Khoa học – Đại học Huế", loc: "Huế" },
            { name: "Trường Đại học Bách Khoa - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Duy Tân", loc: "Đà Nẵng" },
            { name: "Trường đại học FPT Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Đại học Quy Nhơn", loc: "Bình Định" }
        ],
        nam: [
            { name: "Trường Đại học Công nghệ Thông tin – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Bách khoa – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Khoa học Tự nhiên – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Sư phạm Kỹ thuật TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Tôn Đức Thắng", loc: "TP.HCM" },
            { name: "Đại học Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "ai-data": {
        bac: [
            { name: "Đại học Bách khoa Hà Nội", loc: "Hà Nội" },
            { name: "Đại học Kinh tế quốc dân", loc: "Hà Nội" },
            { name: "Trường đại học Khoa học tự nhiên - ĐHQGHN", loc: "Hà Nội" },
            { name: "Trường đại học Công nghệ - ĐHQGHN", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường Đại Học Khoa Học - Đại học Huế", loc: "Huế" },
            { name: "Trường Đại học Bách Khoa - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Khoa Kỹ thuật và Công nghệ - Đại học Huế", loc: "Huế" }
        ],
        nam: [
            { name: "Trường Đại học Khoa học Tự nhiên – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Công nghệ Thông tin – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Bách khoa – ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Đại học Kinh tế TP.HCM", loc: "TP.HCM & Vĩnh Long" },
            { name: "Đại học Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "sec-iot": {
        bac: [
            { name: "Học viện Kỹ thuật Mật mã", loc: "Hà Nội" },
            { name: "Đại họcBách khoa Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Công nghệ Bưu chính Viễn thông", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường đại học Bách khoa - ĐH Đà Nẵng", loc: "Đà Nẵng" },
            { name: "ĐH Công nghệ Thông tin và Truyền thông Việt - Hàn", loc: "Đà Nẵng" }
        ],
        nam: [
            { name: "ĐH Công nghệ Thông tin - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Sư phạm Kỹ thuật TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "aerospace": {
        bac: [
            { name: "ĐH Công nghệ - ĐHQGHN", loc: "Hà Nội" },
            { name: "ĐH Bách khoa Hà Nội", loc: "Hà Nội" }
        ],
        trung: [
            { name: "ĐH Bách khoa - ĐH Đà Nẵng (cơ khí - động lực liên quan)", loc: "Đà Nẵng" }
        ],
        nam: [
            { name: "ĐH Bách khoa - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Học viện Hàng không Việt Nam", loc: "TP.HCM" }
        ]
    },
    "mech-auto-semi": {
        bac: [
            { name: "ĐH Bách khoa Hà Nội", loc: "Hà Nội" },
            { name: "ĐH Công nghiệp Hà Nội", loc: "Hà Nội" },
            { name: "ĐH Kỹ thuật Công nghiệp - ĐH Thái Nguyên", loc: "Thái Nguyên" },
            { name: "ĐH Sao Đỏ", loc: "Hải Dương" }
        ],
        trung: [
            { name: "ĐH Vinh", loc: "Nghệ An" },
            { name: "ĐH Bách khoa - ĐH Đà Nẵng", loc: "Đà Nẵng" },
            { name: "ĐH Sư phạm Kỹ thuật - ĐH Đà Nẵng", loc: "Đà Nẵng" },
            { name: "ĐH Nha Trang", loc: "Khánh Hòa" }
        ],
        nam: [
            { name: "ĐH Bách khoa - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Sư phạm Kỹ thuật TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Công nghiệp TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "math-phys-quant": {
        bac: [
            { name: "ĐH Khoa học Tự nhiên - ĐHQGHN", loc: "Hà Nội" },
            { name: "ĐH Bách khoa Hà Nội", loc: "Hà Nội" },
            { name: "ĐH Sư phạm Hà Nội", loc: "Hà Nội" }
        ],
        trung: [
            { name: "ĐH Khoa học - ĐH Huế", loc: "Huế" },
            { name: "ĐH Quy Nhơn", loc: "Bình Định" }
        ],
        nam: [
            { name: "ĐH Khoa học Tự nhiên - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Kinh tế TP.HCM (UEH)", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "fin-bank-acc": {
        bac: [
            { name: "ĐH Kinh tế Quốc dân", loc: "Hà Nội" },
            { name: "ĐH Ngoại thương", loc: "Hà Nội & Quảng Ninh" },
            { name: "Học viện Tài chính", loc: "Hà Nội" },
            { name: "Học viện Ngân hàng", loc: "Hà Nội & Bắc Ninh" },
            { name: "ĐH Kinh tế và Quản trị Kinh doanh - ĐH Thái Nguyên", loc: "Thái Nguyên" }
        ],
        trung: [
            { name: "ĐH Kinh tế - ĐH Huế", loc: "Huế" },
            { name: "ĐH Kinh tế - ĐH Đà Nẵng", loc: "Đà Nẵng" },
            { name: "ĐH Quy Nhơn", loc: "Bình Định" },
            { name: "ĐH Đà Lạt", loc: "Lâm Đồng" }
        ],
        nam: [
            { name: "ĐH Kinh tế TP.HCM (UEH)", loc: "TP.HCM & Vĩnh Long" },
            { name: "ĐH Tài chính - Marketing", loc: "TP.HCM" },
            { name: "ĐH Ngân hàng TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" },
            { name: "ĐH Trà Vinh", loc: "Trà Vinh" }
        ]
    },
    "biz-mkt-ecom": {
        bac: [
            { name: "ĐH Kinh tế Quốc dân", loc: "Hà Nội" },
            { name: "ĐH Thương mại", loc: "Hà Nội" },
            { name: "ĐH Ngoại thương", loc: "Hà Nội" },
            { name: "ĐH Kinh tế - ĐHQGHN", loc: "Hà Nội" }
        ],
        trung: [
            { name: "ĐH Kinh tế - ĐH Huế", loc: "Huế" },
            { name: "ĐH Kinh tế - ĐH Đà Nẵng", loc: "Đà Nẵng" },
            { name: "ĐH Nha Trang", loc: "Khánh Hòa" }
        ],
        nam: [
            { name: "ĐH Kinh tế TP.HCM (UEH)", loc: "TP.HCM" },
            { name: "ĐH Tài chính - Marketing", loc: "TP.HCM" },
            { name: "ĐH Mở TP.HCM", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "logistics-scm": {
        bac: [
            { name: "Trường đại học Hàng hải Việt Nam", loc: "Hải Phòng" },
            { name: "Đại học Kinh tế Quốc dân", loc: "Hà Nội" },
            { name: "Trường đại học Ngoại thương", loc: "Hà Nội" },
            { name: "Trường đại học Giao thông Vận tải", loc: "Hà Nội" },
            { name: "Trường đại học Thương mại", loc: "Hải Phòng" },
            { name: "Học viện Tài chính", loc: "Hải Phòng" },
            { name: "Trường đại học Công nghiệp Hà Nội", loc: "Hải Phòng" }
        ],
        trung: [
            { name: "Trường đại học Kinh tế - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Bách khoa - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Quy Nhơn", loc: "Bình Định" }
        ],
        nam: [
            { name: "Trường đại học Giao thông Vận tải TP.HCM", loc: "TP.HCM" },
            { name: "Đại học Kinh tế TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Bách khoa - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Quốc tế - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường Đại học Ngoại thương (Cơ sở 2)", loc: "TP.HCM" },
            { name: "Trường Đại Học Giao Thông Vận Tải (Cơ sở 2)", loc: "TP.HCM" },
            { name: "Trường Đại Học Bà Rịa – Vũng Tàu", loc: "Bà Rịa Vũng Tàu" },
            { name: "Đại Học Cần Thơ", loc: "Cần Thơ" },
        ]
    },
    "law": {
        bac: [
            { name: "Trường đại học Luật Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Luật - ĐHQGHN", loc: "Hà Nội" },
            { name: "Học viện Tòa án", loc: "Hà Nội" },
            { name: "Học viện Ngoại giao", loc: "Hà Nội" },
            { name: "trường đại học Kiểm Sát Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Nội Vụ Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Biên Phòng", loc: "Hà Nội" },
            { name: "Trường đại học thủ đô Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Khoa học - Đại học Thái Nguyên", loc: "Thái Nguyên" },
            { name: "Trường đại học Thái Bình", loc: "Thái Bình" }
        ],
        trung: [
            { name: "Đại học Vinh", loc: "Nghệ An" },
            { name: "Trường đại học Luật - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Kinh tế - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Đại học Hà Tĩnh", loc: "Hà Tĩnh" },
            { name: "Trường đại học Quy Nhơn", loc: "Bình Định" },
            { name: "Trường đại học Đà Lạt", loc: "Lâm Đồng" }
        ],
        nam: [
            { name: "Trường đại học Luật TPHCM", loc: "TP.HCM" },
            { name: "Trường đại học Kinh tế - Luật - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Đại học Cần Thơ", loc: "Cần Thơ" },
            { name: "Trường đại học Sài Gòn", loc: "TP.HCM" },
            { name: "Trường đại học Tôn Đức Thắng", loc: "TP.HCM" },
            { name: "Trường Đại học An Giang - ĐHQG TP.HCM", loc: "An Giang" }
        ]
    },
    "education": {
        bac: [
            { name: "Trường đại học Sư phạm Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Giáo dục - ĐHQGHN", loc: "Hà Nội" },
            { name: "Trường đại học Sư phạm - Đại học Thái Nguyên", loc: "Thái Nguyên" },
            { name: "Trường đại học Hải Phòng", loc: "Hải Phòng" },
            { name: "Trường đại học thủ đô Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Sư phạm Hà Nội 2", loc: "Vĩnh Phúc" }
        ],
        trung: [
            { name: "Đại học Vinh", loc: "Nghệ An" },
            { name: "Trường đại học Sư phạm Kỹ thuật Vinh", loc: "Nghệ An" },
            { name: "Trường đại học Sư phạm Kỹ thuật - Đại học Đà Nẵng", loc: "Nghệ An" },
            { name: "Trường đại học Phú Yên", loc: "Phú Yên" },
            { name: "Trường đại học Sư phạm - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Sư phạm - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Quy Nhơn", loc: "Bình Định" },
            { name: "Trường đại học Tây Nguyên", loc: "Đắk Lắk" },
            { name: "Trường đại học Đà Lạt", loc: "Lâm Đồng" }
        ],
        nam: [
            { name: "Trường đại học Sư phạm TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Sài Gòn", loc: "TP.HCM" },
            { name: "Đại Học Cần Thơ", loc: "Cần Thơ" },
            { name: "Trường đại học Đồng Tháp", loc: "Đồng Tháp" },
            { name: "Trường Đại học Sư phạm Thể dục Thể thao TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Kiên Giang", loc: "Kiên Giang" },
            { name: "Trường Đại học An Giang - ĐHQG TP.HCM", loc: "An Giang" }
        ]
    },
    "psych-social": {
        bac: [
            { name: "Trường đại học Y Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Khoa học Xã hội và Nhân văn - ĐHQGHN", loc: "Hà Nội" },
            { name: "Trường đại học Sư phạm Hà Nội", loc: "Hà Nội" },
            { name: "Trường Đại học Thủ Đô Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Phụ Nữ Việt Nam", loc: "Hà Nội" },
            { name: "Học viện Thanh thiếu niên Việt Nam", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường Y Dược - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Sư phạm - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Khoa học - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Yersin Đà Lạt", loc: "Lâm Đồng" },
            { name: "Trường đại học Đà Lạt", loc: "Lâm Đồng" }
        ],
        nam: [
            { name: "Trường đại học Khoa học Xã hội và Nhân văn - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Sư phạm TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Mở TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Sài Gòn", loc: "TP.HCM" },
            { name: "Đại học RMIT", loc: "TP.HCM" },
            { name: "Trường đại Học Y Dược Cần Thơ", loc: "Cần Thơ" }
        ]
    },
    "healthcare-bio": {
        bac: [
            { name: "Trường đại học Y Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Quân y", loc: "Hà Nội" },
            { name: "Trường đại học Dược Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Y Dược - ĐHQGHN", loc: "Hà Nội" },
            { name: "Học viện Y Dược Học Cổ Truyền Việt Nam", loc: "Hà Nội" },
            { name: "Trường đại học Y Dược - Đại học Thái Nguyên", loc: "Thái Nguyên" },
            { name: "Trường đại học Y Dược Hải Phòng", loc: "Hải Phòng" },
            { name: "Trường đại học Y Dược Thái Bình", loc: "Thái Bình" }
        ],
        trung: [
            { name: "Trường đại học Y Khoa Vinh", loc: "Nghệ An" },
            { name: "Trường đại học Y Dược - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Kỹ thuật Y Dược Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường Y Dược - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Tây Nguyên", loc: "Đắk Lắk" }
        ],
        nam: [
            { name: "Đại học Y Dược Thành phố Hồ Chí Minh", loc: "TP.HCM" },
            { name: "Trường đại học Y khoa Phạm Ngọc Thạch", loc: "TP.HCM" },
            { name: "Trường Đại học Y Dược Cần Thơ", loc: "Cần Thơ" },
            { name: "Khoa Y – Đại học Quốc gia Thành phố Hồ Chí Minh", loc: "TP.HCM" },
            { name: "Trường Y Dược – Đại học Trà Vinh", loc: "Trà Vinh" }
        ]
    },
    "arch-space": {
        bac: [
            { name: "Trường đại học Kiến Trúc Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Mở Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Xây Dựng Hà Nội", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường đại học Khoa học - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Bách Khoa - Đại học Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Kiến Trúc Đà Nẵng", loc: "Đà Nẵng" },
            { name: "Trường đại học Vinh", loc: "Nghệ An" }
        ],
        nam: [
            { name: "Trường đại học Kiến Trúc TPHCM", loc: "TP.HCM" },
            { name: "Trường đại học Bách Khoa - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Công nghệ Kỹ thuật TP.HCM", loc: "TP.HCM" },
            { name: "Đại học Cần Thơ", loc: "Cần Thơ" },
            { name: "Trường đại học Tôn Đức Thắng", loc: "TP.HCM" }
        ]
    },
    "graphic-uiux": {
        bac: [
            { name: "Trường đại học Mỹ Thuật Việt Nam", loc: "Hà Nội" },
            { name: "Trường đại học Mỹ thuật Công nghiệp Hà Nội", loc: "Hà Nội" },
            { name: "Học Viện Công Nghệ Bưu Chính Viễn Thông", loc: "Hà Nội" },
            { name: "Trường đại học Kiến trúc Hà Nội", loc: "Hà Nội" },
            { name: "Trường đại học Sư Phạm Nghệ Thuật Trung Ương", loc: "Hà Nội" }
        ],
        trung: [
            { name: "Trường đại học Nghệ thuật - Đại học Huế", loc: "Huế" },
            { name: "Trường Đại học FPT", loc: "Đà Nẵng" },
            { name: "Trường Đại học Kiến trúc Đà Nẵng", loc: "Đà Nẵng & Bình Định" }
        ],
        nam: [
            { name: "Trường đại học Kiến trúc TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Mỹ thuật TP.HCM", loc: "TP.HCM" },
            { name: "Trường đại học Văn Lang", loc: "TP.HCM" },
            { name: "Trường Đại học FPT", loc: "TP.HCM & Cần Thơ" }
        ]
    },
    "media-content": {
        bac: [
            { name: "Học viện Báo chí và Tuyên truyền", loc: "Hà Nội" },
            { name: "Trường đại học Khoa học Xã hội và Nhân văn - ĐHQGHN", loc: "Hà Nội" },
            { name: "Học viện Công nghệ Bưu chính Viễn thông", loc: "Hà Nội" },
            { name: "Trường đại học Hà Nội", loc: "Hà Nội" },
            { name: "Học viện Phụ nữ Việt Nam", loc: "Hà Nội" },
        ],
        trung: [
            { name: "Khoa Quốc tế - Đại học Huế", loc: "Huế" },
            { name: "Trường đại học Duy Tân", loc: "Đà Nẵng" }
        ],
        nam: [
            { name: "Trường Đại Học Khoa Học Xã Hội và Nhân Văn TPHCM - ĐHQG TP.HCM", loc: "TP.HCM" },
            { name: "Học Viện Công Nghệ Bưu Chính Viễn Thông", loc: "TP.HCM" },
            { name: "Trường đại học công nghệ TP. Hồ Chí Minh (HUTECH)", loc: "TP.HCM" },
            { name: "Trường đại học Văn Lang", loc: "TP.HCM" },
            { name: "ĐH Cần Thơ", loc: "Cần Thơ" }
        ]
    }
};

function initUniversities() {
    const select = document.getElementById("uni-career-filter");
    if (!select) return;

    select.innerHTML = `<option value="all">Tất cả ngành nghề</option>` +
        careersData.map(c => `<option value="${c.id}">${c.name}</option>`).join("");

    renderUniversities();
}

function renderUniversities() {
    const careerId = document.getElementById("uni-career-filter")?.value || "all";
    const regionFilter = document.getElementById("uni-region-filter")?.value || "all";
    const listEl = document.getElementById("university-list");
    if (!listEl) return;

    const targetCareers = careerId === "all"
        ? careersData
        : careersData.filter(c => c.id === careerId);

    const regionsToShow = regionFilter === "all"
        ? ["bac", "trung", "nam"]
        : [regionFilter];

    const rows = [];

    regionsToShow.forEach(reg => {
        targetCareers.forEach(career => {
            const catalog = vnUniCatalog[career.id] || {};
            const schools = catalog[reg] || [];
            schools.forEach(school => {
                rows.push({
                    schoolName: school.name,
                    location: school.loc,
                    region: reg,
                    regionText: vnRegionLabels[reg],
                    careerName: career.name
                });
            });
        });
    });

    if (rows.length === 0) {
        listEl.innerHTML = `<p class="subtitle">Chưa có dữ liệu trường phù hợp với bộ lọc hiện tại.</p>`;
        return;
    }

    listEl.innerHTML = rows.map(item => {
        const badgeClass = item.region === "nam"
            ? "badge badge-denim"
            : item.region === "trung"
                ? "badge badge-cream"
                : "badge";

        return `
            <div class="uni-row-card region-${item.region}">
                <div class="uni-row-main">
                    <h3>${item.schoolName}</h3>
                    <div class="uni-row-loc">Vị trí: ${item.location}</div>
                </div>
                <div class="uni-row-meta">
                    <span class="${badgeClass}">${item.regionText}</span>
                    <span class="uni-major-sub">${item.careerName}</span>
                </div>
            </div>
        `;
    }).join("");
}

// 5. CHAT CÙNG AI THÔNG MINH
let aiChatInitialized = false;

function openAiChat() {
    const panel = document.getElementById("ai-chat-panel");
    const msgBox = document.getElementById("ai-chat-messages");
    if (!panel || !msgBox) return;

    panel.classList.remove("hidden");

    if (!aiChatInitialized) {
        appendChatMsg(
            "bot",
            "Chào bạn! Mình đã kết nối dữ liệu của các ngành nghề, danh sách trường đại học từ Bắc vào Nam và kết quả trắc nghiệm của bạn. Bạn cứ hỏi tự nhiên đặt các câu hỏi nhé!"
        );
        aiChatInitialized = true;
    }

    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("ai-chat-input")?.focus();
}

function closeAiChat() {
    document.getElementById("ai-chat-panel")?.classList.add("hidden");
}

function appendChatMsg(role, text) {
    const msgBox = document.getElementById("ai-chat-messages");
    if (!msgBox) return;

    const div = document.createElement("div");
    div.className = `chat-msg ${role}`;
    div.style.whiteSpace = "pre-line";
    div.textContent = text;
    msgBox.appendChild(div);
    msgBox.scrollTop = msgBox.scrollHeight;
}

function sendQuickAiPrompt(promptText) {
    openAiChat();
    appendChatMsg("user", promptText);
    const reply = buildAiCareerReply(promptText);
    setTimeout(() => appendChatMsg("bot", reply), 180);
}

function handleAiChatSubmit(event) {
    event.preventDefault();
    const input = document.getElementById("ai-chat-input");
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    appendChatMsg("user", text);
    input.value = "";
    const reply = buildAiCareerReply(text);
    setTimeout(() => appendChatMsg("bot", reply), 180);
}

function normalizeText(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}

// Từ khóa nhận diện từng ngành trong 16 ngành
const careerKeywordsMap = [
    { id: "software-sys", keys: ["phan mem", "lap trinh", "code", "it", "he thong", "web", "app"] },
    { id: "ai-data", keys: ["ai", "tri tue nhan tao", "du lieu", "data", "thong ke", "may hoc"] },
    { id: "sec-iot", keys: ["an toan thong tin", "bao mat", "mang", "iot", "hacker", "nhung"] },
    { id: "aerospace", keys: ["hang khong", "may bay", "tau bay", "khi dong"] },
    { id: "mech-auto-semi", keys: ["co khi", "tu dong hoa", "ban dan", "vi mach", "che tao", "may moc", "o to"] },
    { id: "math-phys-quant", keys: ["toan", "vat ly", "dinh luong", "mo hinh hoa"] },
    { id: "fin-bank-acc", keys: ["tai chinh", "ngan hang", "ke toan", "kiem toan", "dong tien", "dau tu"] },
    { id: "biz-mkt-ecom", keys: ["kinh doanh", "marketing", "thuong mai dien tu", "ban hang", "truyen thong thuong hieu", "ecom"] },
    { id: "logistics-scm", keys: ["logistics", "chuoi cung ung", "xuat nhap khau", "kho van", "cang"] },
    { id: "law", keys: ["luat", "phap ly", "toa an", "hop dong", "luat su"] },
    { id: "education", keys: ["su pham", "giao vien", "giang vien", "dao tao", "day hoc", "giao duc"] },
    { id: "psych-social", keys: ["tam ly", "cong tac xa hoi", "tham van", "tinh than"] },
    { id: "healthcare-bio", keys: ["y khoa", "bac si", "duoc", "y duoc", "suc khoe", "dieu duong", "benh vien"] },
    { id: "arch-space", keys: ["kien truc", "noi that", "xay dung", "khong gian", "cong trinh"] },
    { id: "graphic-uiux", keys: ["do hoa", "ui", "ux", "giao dien", "thiet ke", "ve"] },
    { id: "media-content", keys: ["truyen thong", "bao chi", "noi dung", "content", "quay dung", "video"] }
];

function findMatchedCareers(normQ) {
    const matchedIds = new Set();
    careerKeywordsMap.forEach(entry => {
        if (entry.keys.some(k => normQ.includes(k))) {
            matchedIds.add(entry.id);
        }
    });
    return careersData.filter(c => matchedIds.has(c.id));
}

function buildAiCareerReply(rawText) {
    const normQ = normalizeText(rawText);

    // 1. Hỏi kết quả trắc nghiệm
    if (normQ.includes("trac nghiem") || normQ.includes("quiz") || normQ.includes("ket qua") || normQ.includes("diem cua toi") || normQ.includes("toi hop")) {
        const answeredCount = userAnswers.filter(x => x !== null).length;
        if (answeredCount === 0) {
            return "Bạn chưa trả lời câu nào ở Tab 1. Bạn hãy làm 10 câu tình huống ở 'Khám phá & Định hướng' rồi quay lại hỏi mình nhé, mình sẽ phân tích chi tiết giúp bạn!";
        }
        const tempScores = { tech: 0, eng: 0, biz: 0, social: 0, creative: 0 };
        wizardQuestions10.forEach((item, i) => {
            const chosen = userAnswers[i];
            if (chosen !== null && item.options[chosen]) {
                tempScores[item.options[chosen].group] += 1;
            }
        });
        const sorted = Object.entries(tempScores)
            .filter(([, val]) => val > 0)
            .sort((a, b) => b[1] - a[1]);

        const topSummary = sorted
            .map(([k, v]) => `• ${groupMeta[k].title}: ${v}/10 câu`)
            .join("\n");
        const bestKey = sorted[0][0];
        const suggestedCareers = careersData
            .filter(c => c.group === bestKey)
            .map(c => c.name)
            .join(", ");

        return `Bạn đã hoàn thành ${answeredCount}/10 câu. Tỷ lệ thiên hướng hiện tại của bạn:\n${topSummary}\n\nNhóm nổi bật nhất là "${groupMeta[bestKey].title}". Các ngành đáng cân nhắc gồm: ${suggestedCareers}.`;
    }

    // 2. Hỏi theo sở thích / tính cách tự nhiên
    if (normQ.includes("thich ve") || normQ.includes("sang tao") || normQ.includes("dep") || normQ.includes("nghe thuat")) {
        return "Nếu bạn thích thẩm mỹ, hình ảnh và sáng tạo, nhóm Thiết kế, Kiến trúc & Truyền thông rất hợp với bạn — gồm 3 hướng: Kiến trúc & Thiết kế không gian, Thiết kế đồ họa & UI/UX, và Truyền thông & Sản xuất nội dung.";
    }
    if (normQ.includes("huong noi") || normQ.includes("it noi") || normQ.includes("lam doc lap") || normQ.includes("yen tinh")) {
        return "Nếu bạn thích làm việc tập trung, ít phải giao tiếp xã giao liên tục, bạn có thể xem xét: Phát triển phần mềm & Hệ thống, Trí tuệ nhân tạo & Khoa học dữ liệu, Toán ứng dụng - Phân tích định lượng hoặc Thiết kế đồ họa & UI/UX.";
    }
    if (normQ.includes("giao tiep") || normQ.includes("huong ngoai") || normQ.includes("nang dong") || normQ.includes("noi chuyen")) {
        return "Nếu bạn thích tương tác với con người và không khí năng động, bạn có thể cân nhắc: Kinh doanh - Marketing và Thương mại điện tử, Truyền thông và Sản xuất nội dung, Giác dục và đào tạo hoặc Tâm lý học & Công tác xã hội.";
    }

    // 3. Tra cứu trực tiếp theo 16 ngành (hỗ trợ cả so sánh 2 ngành hoặc hỏi trường của ngành)
    const matchedCareers = findMatchedCareers(normQ);

    if (matchedCareers.length >= 2) {
        const [c1, c2] = matchedCareers;
        return `So sánh nhanh giữa "${c1.name}" và "${c2.name}":\n• ${c1.name}: ${c1.fitFor} Kỹ năng chính: ${c1.skills}\n• ${c2.name}: ${c2.fitFor} Kỹ năng chính: ${c2.skills}\n\nBạn có thể mở Tab 2 để xem bảng đối chiếu đầy đủ các tiêu chí của 2 ngành này nhé!`;
    }

    if (matchedCareers.length === 1) {
        const c = matchedCareers[0];
        const catalog = vnUniCatalog[c.id] || { bac: [], trung: [], nam: [] };

        if (normQ.includes("mien bac") || normQ.includes("ha noi") || normQ.includes("thai nguyen") || normQ.includes("hai phong")) {
            const unis = catalog.bac.map(u => `${u.name} (${u.loc})`).join(", ");
            return `Các trường đào tạo "${c.name}" tiêu biểu ở Miền Bắc:\n• ${unis}`;
        }
        if (normQ.includes("mien trung") || normQ.includes("da nang") || normQ.includes("hue") || normQ.includes("nghe an") || normQ.includes("quy nhon")) {
            const unis = catalog.trung.map(u => `${u.name} (${u.loc})`).join(", ");
            return `Các trường đào tạo "${c.name}" tiêu biểu ở Miền Trung:\n• ${unis}`;
        }
        if (normQ.includes("mien nam") || normQ.includes("tp.hcm") || normQ.includes("sai gon") || normQ.includes("can tho")) {
            const unis = catalog.nam.map(u => `${u.name} (${u.loc})`).join(", ");
            return `Các trường đào tạo "${c.name}" tiêu biểu ở Miền Nam:\n• ${unis}`;
        }
        if (normQ.includes("truong") || normQ.includes("dai hoc") || normQ.includes("hoc o dau")) {
            return `Gợi ý trường đào tạo "${c.name}" tại Việt Nam (Bắc → Nam):\n• ${c.vnUnis}`;
        }

        return `Thông tin tổng quan về ngành "${c.name}":\n• Hợp với ai: ${c.fitFor}\n• Công việc chính: ${c.tasks}\n• Kỹ năng cần có: ${c.skills}\n• Triển vọng: ${c.outlook}\n• Trường tiêu biểu: ${c.vnUnis}`;
    }

    // 4. Hỏi chung về khu vực Bắc - Trung - Nam hoặc danh sách 16 ngành
    if (normQ.includes("16 nganh") || normQ.includes("cac nganh") || normQ.includes("danh sach nganh")) {
        return "Hệ thống hiện phân tích 16 ngành chia thành 5 nhóm:\n1. Công nghệ & Dữ liệu (Phần mềm, AI & Data, ATTT & IoT)\n2. Kỹ thuật, Hàng không & Khoa học ứng dụng\n3. Kinh tế, Tài chính & Vận hành (Tài chính - Kế toán, Kinh doanh - MKT, Logistics)\n4. Pháp luật, Giáo dục, Sức khỏe & Xã hội\n5. Thiết kế, Kiến trúc & Truyền thông.";
    }

    if (normQ.includes("truong") || normQ.includes("dai hoc") || normQ.includes("bac") || normQ.includes("trung") || normQ.includes("nam")) {
        return "Bạn muốn tìm trường cho ngành nào và ở miền nào (Miền Bắc, Miền Trung hay Miền Nam)? Ví dụ bạn gõ 'Trường ngành Luật ở miền Nam' hoặc mở Tab 3 để lọc đầy đủ nhé!";
    }

    // 5. Chào hỏi & gợi ý cách hỏi
    if (normQ.includes("xin chao") || normQ.includes("hello") || normQ === "hi" || normQ.includes("chao")) {
        return "Chào bạn! Đây là chat AI, bạn đang cần hỗ trợ vấn đề gì?";
    }

    return "Mình chưa bắt được từ khóa ngành/trường cụ thể trong câu này. Bạn thử hỏi rõ hơn một chút nhé, ví dụ:\n• 'Ngành Logistics làm những gì?'\n• 'So sánh Kỹ thuật Hàng không và Cơ khí tự động hóa'\n• 'Trường đào tạo Y Dược ở miền Trung'\n• 'Tóm tắt kết quả trắc nghiệm của tôi'";
}
// 6. TUYỂN DỤNG (CHỨC NĂNG ĐANG KHÓA)
function initJobsPreview() {
    const select = document.getElementById("job-career-filter");
    if (!select) return;

    select.innerHTML = `<option value="all">Tất cả ngành nghề</option>` +
        careersData.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
}

initJobsPreview();
renderCurrentQuestion();
initCompareSelects();
renderCareers();
initUniversities();