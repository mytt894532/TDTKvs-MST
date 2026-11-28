const careersData = [
    {
        id: "software-sys",
        name: "Phát triển phần mềm & Hệ thống",
        group: "tech",
        groupLabel: "Công nghệ & Dữ liệu",
        fitFor: "Người thích xây dựng sản phẩm số, tư duy logic rõ ràng và làm việc với hệ thống.",
        tasks: "Thiết kế, lập trình ứng dụng, kiểm thử, tối ưu hiệu năng và duy trì hệ thống vận hành.",
        skills: "Tư duy giải quyết vấn đề, thuật toán, đọc tài liệu kỹ thuật, phối hợp làm việc nhóm.",
        environment: "Doanh nghiệp phần mềm, đội sản phẩm số, mô hình linh hoạt theo dự án.",
        outlook: "Nhu cầu ổn định ở các tổ chức chuyển đổi số, tài chính và dịch vụ trực tuyến."
    },
    {
        id: "ai-data",
        name: "Trí tuệ nhân tạo & Khoa học dữ liệu",
        group: "tech",
        groupLabel: "Công nghệ & Dữ liệu",
        fitFor: "Người mạnh về tư duy định lượng, thích tìm quy luật từ dữ liệu và bài toán dự báo.",
        tasks: "Thu thập, làm sạch dữ liệu, xây dựng mô hình phân tích và ứng dụng AI vào thực tế.",
        skills: "Toán thống kê, tư duy dữ liệu, lập trình, tư duy kiểm chứng giả thuyết.",
        environment: "Phòng phân tích dữ liệu, bộ phận R&D, doanh nghiệp ứng dụng công nghệ số.",
        outlook: "Phát triển mạnh khi doanh nghiệp ra quyết định dựa trên dữ liệu và tự động hóa."
    },
    {
        id: "sec-iot",
        name: "An toàn thông tin & IoT",
        group: "tech",
        groupLabel: "Công nghệ & Dữ liệu",
        fitFor: "Người cẩn trọng, thích bảo vệ hệ thống hoặc kết nối cảm biến với thiết bị thực tế.",
        tasks: "Giám sát bảo mật hệ thống, xử lý sự cố mạng, lập trình thiết bị IoT và truyền dữ liệu.",
        skills: "Tư duy hệ thống, tính kỷ luật, khả năng tìm lỗi chi tiết và giữ bình tĩnh khi xử lý sự cố.",
        environment: "Hạ tầng mạng, doanh nghiệp thiết bị thông minh, trung tâm vận hành hệ thống.",
        outlook: "Quan trọng cùng sự mở rộng của thiết bị kết nối và yêu cầu bảo vệ dữ liệu."
    },

    {
        id: "aerospace",
        name: "Kỹ thuật Hàng không",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không & Khoa học ứng dụng",
        fitFor: "Người mê Vật lý bay, khí động học, kết cấu chính xác và làm việc theo chuẩn an toàn cao.",
        tasks: "Phân tích khí động học, kết cấu tàu bay, bảo dưỡng kỹ thuật và kiểm tra tiêu chuẩn an toàn.",
        skills: "Cơ học, nhiệt học, toán kỹ thuật, tính tỉ mỉ cao và tuân thủ quy trình nghiêm ngặt.",
        environment: "Đơn vị kỹ thuật hàng không, cơ khí chính xác, phòng mô phỏng và bảo dưỡng.",
        outlook: "Đặc thù cao, gắn với vận tải hàng không, bảo dưỡng kỹ thuật và công nghiệp chính xác."
    },
    {
        id: "mech-auto-semi",
        name: "Cơ khí, Tự động hóa & Bán dẫn",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không & Khoa học ứng dụng",
        fitFor: "Người thích cơ chế vận hành vật lý, máy móc, dây chuyền tự động hoặc linh kiện vi mạch.",
        tasks: "Thiết kế chi tiết cơ khí, lập trình điều khiển tự động, kiểm thử thiết bị hoặc quy trình bán dẫn.",
        skills: "Nền tảng Toán Lý vững, tư duy mô hình hóa, đọc bản vẽ kỹ thuật và thực hành phòng lab.",
        environment: "Nhà máy sản xuất, xưởng tự động hóa, phòng thí nghiệm và doanh nghiệp kỹ thuật.",
        outlook: "Gắn với sản xuất công nghiệp hiện đại, tự động hóa và chuỗi cung ứng công nghệ lõi."
    },
    {
        id: "math-phys-quant",
        name: "Toán ứng dụng, Vật lý & Phân tích định lượng",
        group: "eng",
        groupLabel: "Kỹ thuật, Hàng không & Khoa học ứng dụng",
        fitFor: "Người yêu thích con số, quy luật tự nhiên, mô hình toán học và đánh giá rủi ro định lượng.",
        tasks: "Xây dựng mô hình tính toán, phân tích dữ liệu định lượng, đánh giá rủi ro và tối ưu bài toán.",
        skills: "Tư duy trừu tượng, xác suất thống kê, lập luận chặt chẽ và độ chính xác cao.",
        environment: "Viện nghiên cứu, khối phân tích rủi ro tài chính, mô phỏng và dự báo.",
        outlook: "Nền tảng rộng để đi sâu vào nghiên cứu, mô hình hóa hoặc phân tích định lượng."
    },

    {
        id: "fin-bank-acc",
        name: "Tài chính, Ngân hàng & Kế toán",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính & Vận hành",
        fitFor: "Người cẩn thận với con số, thích quản lý dòng tiền, đánh giá hiệu quả tài chính và tuân thủ chuẩn mực.",
        tasks: "Quản trị tài chính, phân tích tín dụng, lập báo cáo kế toán, kiểm soát chi phí và dòng tiền.",
        skills: "Tư duy số liệu, tính chính xác, hiểu biết quy định tài chính và khả năng lập kế hoạch.",
        environment: "Ngân hàng, công ty tài chính, kiểm toán, phòng tài chính kế toán doanh nghiệp.",
        outlook: "Ổn định và luôn cần thiết cho mọi tổ chức có hoạt động tài chính, đầu tư và kế toán."
    },
    {
        id: "biz-mkt-ecom",
        name: "Kinh doanh, Marketing & Thương mại điện tử",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính & Vận hành",
        fitFor: "Người thích thị trường, hành vi mua sắm, bán hàng, xây dựng thương hiệu và tối ưu doanh thu.",
        tasks: "Nghiên cứu thị trường, lập kế hoạch kinh doanh, triển khai chiến dịch marketing và bán hàng số.",
        skills: "Giao tiếp, nắm bắt xu hướng, đọc chỉ số kinh doanh, linh hoạt và thuyết phục.",
        environment: "Doanh nghiệp thương mại, sàn thương mại điện tử, công ty tiêu dùng và agency.",
        outlook: "Rộng mở ở nhiều ngành hàng, đòi hỏi cập nhật liên tục kênh bán và hành vi khách hàng."
    },
    {
        id: "logistics-scm",
        name: "Logistics & Quản trị chuỗi cung ứng",
        group: "biz",
        groupLabel: "Kinh tế, Tài chính & Vận hành",
        fitFor: "Người giỏi điều phối, thích tối ưu thời gian, chi phí và dòng chảy hàng hóa từ đầu đến cuối.",
        tasks: "Điều phối vận tải, quản lý kho bãi, xuất nhập khẩu, dự báo nhu cầu và tối ưu chuỗi cung ứng.",
        skills: "Tư duy vận hành hệ thống, đàm phán, xử lý tình huống phát sinh và ngoại ngữ nghiệp vụ.",
        environment: "Doanh nghiệp logistics, xuất nhập khẩu, cảng, kho vận và chuỗi sản xuất phân phối.",
        outlook: "Gắn trực tiếp với giao thương, xuất nhập khẩu và hệ thống phân phối hàng hóa."
    },

    {
        id: "law",
        name: "Luật & Tư vấn pháp lý",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục & Xã hội",
        fitFor: "Người thích lập luận chặt chẽ, đọc hiểu văn bản quy phạm, tranh luận có căn cứ và bảo vệ quyền lợi.",
        tasks: "Nghiên cứu quy định pháp luật, soạn thảo hợp đồng, tư vấn tuân thủ và giải quyết tranh chấp.",
        skills: "Tư duy logic pháp lý, đọc hiểu sâu, viết lập luận rõ ràng, cẩn trọng và khách quan.",
        environment: "Văn phòng luật, pháp chế doanh nghiệp, cơ quan hành chính, tư pháp và trọng tài.",
        outlook: "Cần thiết khi doanh nghiệp và giao dịch xã hội ngày càng chú trọng tuân thủ pháp luật."
    },
    {
        id: "education",
        name: "Sư phạm & Đào tạo",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục & Xã hội",
        fitFor: "Người kiên nhẫn, thích giải thích vấn đề phức tạp thành dễ hiểu và đồng hành cùng sự tiến bộ của người khác.",
        tasks: "Soạn giáo án, giảng dạy chuyên môn, thiết kế bài giảng, đánh giá năng lực và hướng dẫn học tập.",
        skills: "Truyền đạt mạch lạc, sự kiên nhẫn, khả năng quan sát người học và cập nhật phương pháp dạy.",
        environment: "Trường học các cấp, trung tâm đào tạo, bộ phận đào tạo nội bộ của tổ chức.",
        outlook: "Bền vững cùng nhu cầu giáo dục phổ thông, đại học, ngoại ngữ, kỹ năng và đào tạo nghề."
    },
    {
        id: "psych-social",
        name: "Tâm lý học & Công tác xã hội",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục & Xã hội",
        fitFor: "Người biết lắng nghe, thấu cảm sâu sắc, quan tâm tới sức khỏe tinh thần và hỗ trợ cộng đồng.",
        tasks: "Tham vấn tâm lý, hỗ trợ phát triển cá nhân, thiết kế chương trình cộng đồng và đánh giá tác động xã hội.",
        skills: "Lắng nghe chủ động, giữ ranh giới nghề nghiệp, tư duy phân tích hành vi và sự đồng cảm.",
        environment: "Trường học, trung tâm tham vấn, tổ chức cộng đồng, bệnh viện hoặc bộ phận nhân sự.",
        outlook: "Được quan tâm nhiều hơn khi nhu cầu chăm sóc tinh thần và hỗ trợ xã hội ngày càng rõ nét."
    },

    {
        id: "arch-space",
        name: "Kiến trúc & Thiết kế không gian",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc & Truyền thông",
        fitFor: "Người có tư duy không gian ba chiều, thẩm mỹ và thích kiến tạo công trình hoặc không gian sống.",
        tasks: "Lên ý tưởng kiến trúc, thiết kế mặt bằng nội thất, dựng phối cảnh và phối hợp thi công.",
        skills: "Tư duy không gian, thẩm mỹ, vẽ kỹ thuật, phần mềm dựng hình và phối hợp hiện trường.",
        environment: "Công ty kiến trúc, studio nội thất, đơn vị phát triển công trình và không gian.",
        outlook: "Gắn với đô thị hóa, cải tạo không gian sống, thương mại và công trình bền vững."
    },
    {
        id: "graphic-uiux",
        name: "Thiết kế đồ họa & UI/UX",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc & Truyền thông",
        fitFor: "Người nhạy bén với màu sắc, bố cục, giao diện số và thích tạo ra sản phẩm vừa đẹp vừa dễ dùng.",
        tasks: "Thiết kế nhận diện hình ảnh, giao diện web/app, luồng tương tác người dùng và hệ thống thiết kế.",
        skills: "Thẩm mỹ thị giác, thấu cảm người dùng, công cụ thiết kế và khả năng bảo vệ giải pháp.",
        environment: "Công ty sản phẩm số, brand studio, agency thiết kế hoặc làm việc theo dự án.",
        outlook: "Ổn định ở các sản phẩm số và thương hiệu chú trọng trải nghiệm thị giác lẫn tương tác."
    },
    {
        id: "media-content",
        name: "Truyền thông & Sản xuất nội dung",
        group: "creative",
        groupLabel: "Thiết kế, Kiến trúc & Truyền thông",
        fitFor: "Người thích kể chuyện, làm video, viết bài, bắt nhịp xu hướng và kết nối thông tin với công chúng.",
        tasks: "Lên ý tưởng chiến dịch truyền thông, viết kịch bản, quay dựng nội dung và quản lý kênh.",
        skills: "Kể chuyện, biên tập ngôn ngữ, sản xuất nội dung đa kênh và linh hoạt xử lý tình huống.",
        environment: "Tòa soạn số, kênh nội dung, agency truyền thông, phòng truyền thông tổ chức.",
        outlook: "Đa dạng cơ hội nhưng cạnh tranh cao, yêu cầu rèn tư duy nội dung và kỹ năng thực chiến sớm."
    },
    {
        id: "healthcare-bio",
        name: "Y Dược & Khoa học sức khỏe",
        group: "social",
        groupLabel: "Pháp luật, Giáo dục & Xã hội",
        fitFor: "Người chịu áp lực tốt, cực kỳ cẩn trọng, thích khoa học sự sống và muốn chăm sóc sức khỏe con người.",
        tasks: "Chẩn đoán, điều trị, dược lâm sàng, xét nghiệm hoặc chăm sóc sức khỏe theo phác đồ chuyên môn.",
        skills: "Trí nhớ và học tập cường độ cao, độ chính xác tuyệt đối, đạo đức nghề nghiệp và sự bền bỉ.",
        environment: "Bệnh viện, phòng khám, nhà thuốc, trung tâm y tế hoặc phòng nghiên cứu dược phẩm.",
        outlook: "Nhu cầu thiết yếu và lâu dài, đòi hỏi quá trình đào tạo bài bản và gắn bó chuyên sâu."
    }
];

const wizardQuestions = [
    { text: "Phân tích số liệu, thống kê và quản lý tài chính - kế toán.", group: "biz" },
    { text: "Lập trình ứng dụng, website và xây dựng hệ thống phần mềm.", group: "tech" },
    { text: "Tìm hiểu cơ chế máy móc, động cơ, hàng không và kỹ thuật chính xác.", group: "eng" },
    { text: "Nghiên cứu quy định pháp luật, quyền lợi và tư vấn pháp lý.", group: "social" },
    { text: "Thiết kế giao diện ứng dụng, website và trải nghiệm người dùng.", group: "creative" },
    { text: "Xây dựng mô hình dữ liệu, phân tích xu hướng và ứng dụng AI.", group: "tech" },
    { text: "Tính toán kết cấu, tự động hóa dây chuyền hoặc công nghệ bán dẫn.", group: "eng" },
    { text: "Lập kế hoạch kinh doanh, phát triển thị trường và thương mại điện tử.", group: "biz" },
    { text: "Giảng dạy, hướng dẫn học tập và thiết kế chương trình đào tạo.", group: "social" },
    { text: "Thiết kế nhận diện thương hiệu, đồ họa hoặc không gian kiến trúc.", group: "creative" },
    { text: "Bảo vệ an toàn hệ thống mạng hoặc kết nối cảm biến thiết bị thông minh.", group: "tech" },
    { text: "Giải bài toán Toán, Vật lý ứng dụng và đánh giá rủi ro định lượng.", group: "eng" },
    { text: "Điều phối vận tải, quản lý kho bãi và tối ưu chuỗi cung ứng.", group: "biz" },
    { text: "Lắng nghe, tham vấn tâm lý, hỗ trợ cộng đồng hoặc chăm sóc sức khỏe.", group: "social" },
    { text: "Lên ý tưởng chiến dịch truyền thông, viết nội dung và sản xuất hình ảnh.", group: "creative" },
    { text: "Tối ưu hiệu năng hệ thống và phối hợp phát triển sản phẩm số.", group: "tech" },
    { text: "Kiểm tra tiêu chuẩn kỹ thuật, độ an toàn và quy trình vận hành thực tế.", group: "eng" },
    { text: "Quản trị ngân hàng, đầu tư, ngân sách và tối ưu hiệu quả kinh doanh.", group: "biz" },
    { text: "Làm việc trong môi trường đề cao chuẩn mực pháp lý, giáo dục hoặc xã hội.", group: "social" },
    { text: "Sáng tạo bố cục, màu sắc, câu chuyện và dấu ấn thẩm mỹ cho sản phẩm.", group: "creative" }
];

const interestLevels = [
    { label: "Rất Thích", weight: 3 },
    { label: "Thích", weight: 2 },
    { label: "Bình Thường", weight: 1 },
    { label: "Không Thích", weight: 0 }
];

let currentQIndex = 0;
const userAnswers = new Array(wizardQuestions.length).fill(null); // lưu chỉ số mức (0..3)

function renderCurrentQuestion() {
    const qObj = wizardQuestions[currentQIndex];
    const total = wizardQuestions.length;
    const box = document.getElementById("single-question-box");
    const progressText = document.getElementById("quiz-progress-text");
    const progressBar = document.getElementById("quiz-progress-bar");
    const prevBtn = document.getElementById("btn-prev-q");
    const nextBtn = document.getElementById("btn-next-q");

    progressText.textContent = `${currentQIndex + 1} / ${total}`;
    progressBar.style.width = `${((currentQIndex + 1) / total) * 100}%`;

    prevBtn.disabled = currentQIndex === 0;
    nextBtn.textContent = currentQIndex === total - 1 ? "Xem kết quả" : "Tiếp theo";

    const selectedIdx = userAnswers[currentQIndex];

    box.innerHTML = `
        <h3 class="single-q-title">${currentQIndex + 1}. ${qObj.text}</h3>
        <div class="choice-list">
            ${interestLevels.map((lvl, idx) => {
                const isChecked = selectedIdx === idx;
                return `
                    <label class="choice-item ${isChecked ? "selected" : ""}" onclick="selectChoice(${idx})">
                        <input type="radio" name="wizard_choice" value="${idx}" ${isChecked ? "checked" : ""}>
                        <span>${lvl.label}</span>
                    </label>
                `;
            }).join("")}
        </div>
    `;
}

function selectChoice(levelIdx) {
    userAnswers[currentQIndex] = levelIdx;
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
        alert("Bạn hãy chọn một mức độ trước khi sang câu tiếp theo nhé.");
        return;
    }

    if (currentQIndex < wizardQuestions.length - 1) {
        currentQIndex++;
        renderCurrentQuestion();
    } else {
        showWizardResult();
    }
}

function showWizardResult() {
    const scores = { tech: 0, eng: 0, biz: 0, social: 0, creative: 0 };
    const maxPossiblePerGroup = {};

    Object.keys(scores).forEach(k => { maxPossiblePerGroup[k] = 0; });

    wizardQuestions.forEach((qObj, idx) => {
        maxPossiblePerGroup[qObj.group] += 3;
        const chosenLevelIdx = userAnswers[idx];
        if (chosenLevelIdx !== null) {
            scores[qObj.group] += interestLevels[chosenLevelIdx].weight;
        }
    });

    const rankedGroups = Object.entries(scores)
        .filter(([, val]) => val > 0)
        .sort((a, b) => b[1] - a[1]);

    const [topGroup] = rankedGroups[0];
    const secondGroup = rankedGroups[1] ? rankedGroups[1][0] : null;

    const scorePillsHtml = rankedGroups.map(([key, val]) => {
        const maxG = maxPossiblePerGroup[key] || 1;
        const pct = Math.round((val / maxG) * 100);
        return `
            <div class="score-pill">
                <div><strong>${groupMeta[key].title}</strong></div>
                <div>${val}/${maxG} điểm (${pct}%)</div>
            </div>
        `;
    }).join("");

    const primaryCareers = careersData.filter(c => c.group === topGroup);
    const secondaryCareers = secondGroup
        ? careersData.filter(c => c.group === secondGroup).slice(0, 2)
        : [];

    const orientCardsHtml = [
        ...primaryCareers.map(c => `
            <div class="orient-card">
                <h4>${c.name} <span class="badge">Ưu tiên chính</span></h4>
                <p><strong>Phù hợp vì:</strong> ${c.fitFor}</p>
                <p><strong>Năng lực cốt lõi:</strong> ${c.skills}</p>
            </div>
        `),
        ...secondaryCareers.map(c => `
            <div class="orient-card">
                <h4>${c.name} <span class="badge badge-red">Hướng bổ trợ</span></h4>
                <p><strong>Phù hợp vì:</strong> ${c.fitFor}</p>
                <p><strong>Năng lực cốt lõi:</strong> ${c.skills}</p>
            </div>
        `)
    ].join("");

    const resultBox = document.getElementById("quiz-result");
    resultBox.innerHTML = `
        <h3>Hồ sơ nổi bật: ${groupMeta[topGroup].title}</h3>
        <p style="margin-top: 6px;">${groupMeta[topGroup].summary}</p>

        <div class="score-bar-list">${scorePillsHtml}</div>

        <h4 style="color: #991b1b; margin-top: 14px;">Định hướng ngành nghề đề xuất để bạn phân tích tiếp:</h4>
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

renderCurrentQuestion();

const groupMeta = {
    tech: {
        title: "Công nghệ & Dữ liệu",
        summary: "Thiên về xây dựng hệ thống số, xử lý dữ liệu và giải pháp kỹ thuật gắn với phần mềm/thiết bị."
    },
    eng: {
        title: "Kỹ thuật, Hàng không & Khoa học ứng dụng",
        summary: "Thiên về nền tảng Toán Lý, cơ chế vật lý, kỹ thuật chuyên sâu, hàng không và phân tích định lượng."
    },
    biz: {
        title: "Kinh tế, Tài chính & Vận hành",
        summary: "Thiên về dòng tiền, thị trường, kinh doanh, chuỗi cung ứng và tối ưu hiệu quả vận hành."
    },
    social: {
        title: "Pháp luật, Giáo dục, Sức khỏe & Xã hội",
        summary: "Thiên về quy chuẩn pháp lý, đào tạo, con người, cộng đồng và chăm sóc sức khỏe."
    },
    creative: {
        title: "Thiết kế, Kiến trúc & Truyền thông",
        summary: "Thiên về không gian, thẩm mỹ, giao diện, kể chuyện và truyền tải thông điệp tới người xem."
    }
};

function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(`tab-${tabId}`).classList.add('active');
    if (btnElement) btnElement.classList.add('active');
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
                    <td><strong>Triển vọng & Thị trường</strong></td>
                    <td>${c1.outlook}</td>
                    <td>${c2.outlook}</td>
                </tr>
            </tbody>
        </table>
    `;
    compareResult.classList.remove('hidden');
}

initCompareSelects();
renderCareers();