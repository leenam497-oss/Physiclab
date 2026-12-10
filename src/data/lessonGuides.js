// ============================================================
// HƯỚNG DẪN THỰC HÀNH CHO CHATBOT
//
// Nội dung hướng dẫn của mô phỏng nằm cứng trong HTML bên trong iframe (mỗi bài một cấu trúc),
// nên chatbot không thể đọc trực tiếp. Tại đây ghi lại bản sao NGUYÊN VĂN các phần hướng dẫn
// đang hiển thị trong mô phỏng, khóa theo id bài (trùng id trong lessons/*.js).
//
// Cách thêm cho bài khác: thêm một khối cùng id bài, chép nguyên văn từ mô phỏng. Không tự viết thêm.
// Các trường đều tùy chọn:
//   source    : file mô phỏng đã chép (để đối chiếu khi mô phỏng được cập nhật)
//   objective, components, equipment, quantities, readings, observe, expected, tips : (chuỗi hoặc mảng) chỉ ghi điều có căn cứ trong mô phỏng
//   questions : câu hỏi/nhiệm vụ có sẵn trong mô phỏng (nguyên văn)
//   steps     : các bước tiến hành, đúng thứ tự
//   operation : phần "Cách thao tác" (nút Hướng dẫn)
//   controls  : các điều khiển hiển thị trên giao diện
//   record    : nội dung/bảng ghi số liệu và các tab
//   notes     : giả thiết, lưu ý, kiến thức rút ra (nguyên văn)
// Bài chưa có khối ở đây: chatbot sẽ nói rõ chưa có dữ liệu hướng dẫn thực hành.
// ============================================================

export const LESSON_GUIDES = {
    'VL12-B1': {
        source: 'public/simulations/VL12-B1/index.html',
        objective: 'Mô hình động học phân tử: cấu trúc chất rắn, lỏng, khí; sự nóng chảy của nước đá; chuyển động Brown. Có 3 tab: 01 · Cấu trúc rắn – lỏng – khí; 02 · Sự nóng chảy; 03 · Chuyển động Brown.',
        components: [
            'Tab 01: hộp thủy tinh chứa 72 phân tử, có pít-tông với tay cầm (núm tròn) để nén/giãn; hai bảng đọc "Tốc độ TB phân tử" và "Khoảng cách TB giữa phân tử".',
            'Tab 02: bếp điện có núm xoay công suất, cốc thủy tinh chứa nước đá và que khuấy, nhiệt kế lớn có vạch chia, đồng hồ bấm giây, ô phóng to cấu trúc phân tử, đồ thị nhiệt độ – thời gian và bảng số liệu.',
            'Tab 03: hạt phấn hoa (màu cam) và các phân tử nước (chấm xanh) trong chất lỏng; có thể xem theo "Mô hình phân tử" hoặc "Qua kính hiển vi" (chỉ thấy hạt phấn hoa, không thấy phân tử nước).',
        ],
        equipment: ['Tab 02: bếp điện, cốc thủy tinh, nước đá, que khuấy, nhiệt kế, đồng hồ bấm giây'],
        controls: [
            'Tab 01: nút Rắn / Lỏng / Khí; thanh "Mức nhiệt độ (tương đối)" từ 1 đến 10 (mặc định 4); ô chọn "Hiện liên kết giữa các phân tử ở gần nhau"; "Tạm dừng"; "Đặt lại"; kéo tay cầm pít-tông để đổi thể tích; nhấn vào một phân tử để chọn và theo dõi quỹ đạo.',
            'Tab 02: núm xoay hoặc thanh "Công suất bếp" từ 100 đến 500 W, bước 50 (mặc định 300 W); "Tốc độ mô phỏng" ×1, ×5, ×10, ×20; nút "Bật bếp", "+ 10 s", "Ghi số liệu" (hoặc nhấn vào nhiệt kế), "Làm lại".',
            'Tab 03: "Cách quan sát" (Mô hình phân tử / Qua kính hiển vi); "Nhiệt độ của nước" từ 5 đến 80 °C (mặc định 25); "Kích thước hạt phấn hoa" Nhỏ / Vừa / Lớn; ô "Hiện mũi tên hướng chuyển động"; "Tạm dừng", "Xóa quỹ đạo", "Đặt lại".',
        ],
        quantities: [
            'Tab 01: thể của chất, tốc độ trung bình phân tử (đv/s – đơn vị của mô hình), khoảng cách trung bình giữa các phân tử, thể tích so với ban đầu (%).',
            'Tab 02: nhiệt độ (°C), thời gian (s), giai đoạn a/b/c, trạng thái mẫu, lượng nước đá đã nóng chảy (%).',
            'Tab 03: nhiệt độ của nước, tốc độ TB phân tử nước, số va chạm lên hạt mỗi giây.',
        ],
        readings: 'Số liệu hiện ngay trên giao diện từng tab. Tab 02: nhấn "Ghi số liệu" hoặc nhấn vào nhiệt kế để thêm một dòng (Lần, Thời gian (s), Nhiệt độ (°C), Giai đoạn) vào bảng; đồ thị t (°C) theo thời gian tự vẽ, có dải màu các giai đoạn a, b, c (như Hình 1.7) và đường nhiệt độ nóng chảy.',
        observe: [
            'Chọn lần lượt ba thể; so sánh khoảng cách, sự sắp xếp và kiểu chuyển động của phân tử (Hình 1.3 SGK).',
            'Nhấn vào một phân tử để theo dõi quỹ đạo. Kéo phân tử ra xa rồi thả: ở thể rắn, phân tử bị kéo trở lại vị trí cân bằng.',
            'Kéo tay cầm pít-tông xuống để nén: thể nào nén được dễ dàng? Tăng mức nhiệt độ, quan sát tốc độ trung bình của phân tử.',
            'Tab 03: quan sát quỹ đạo của hạt (các đoạn thẳng nối vị trí của hạt sau những khoảng thời gian bằng nhau, 0,5 s – so với Hình 1.2 SGK); kéo hạt đến vị trí khác rồi thả; tăng nhiệt độ nước, đổi kích thước hạt và so sánh mức độ chuyển động.',
        ],
        expected: [
            'Mô hình định tính: ở cùng mức nhiệt độ, tốc độ trung bình của phân tử trong mô hình như nhau ở cả ba thể; các thể khác nhau ở khoảng cách, sự sắp xếp và lực liên kết.',
            'Mô tả trong mô phỏng: thể rắn sắp xếp có trật tự, dao động quanh vị trí cân bằng; thể lỏng ở gần nhau, dao động và có thể đổi chỗ cho nhau; thể khí ở xa nhau, chuyển động hỗn loạn theo mọi hướng.',
            'Tab 02 có ba giai đoạn: a – chưa nóng chảy; b – đang nóng chảy; c – đã nóng chảy hoàn toàn. Mô hình tính chính xác thời điểm chuyển giai đoạn theo năng lượng.',
            'Tab 03: các va chạm của phân tử nước lên hạt tại mỗi thời điểm không cân bằng nhau nên hạt chuyển động hỗn loạn, không ngừng.',
        ],
        tips: [
            'Kích thước, khoảng cách và tốc độ phân tử bị phóng đại, không theo tỉ lệ thực; tab 01 là mặt phẳng 2 chiều; mức tăng tốc độ theo nhiệt độ ở tab 03 được phóng đại để dễ quan sát.',
            'Tab 02: có thể đổi "Tốc độ mô phỏng" để chạy nhanh hơn thời gian thực.',
        ],
        questions: [
            'Vì sao chất khí dễ bị nén còn chất rắn, chất lỏng rất khó nén? Phân tử ở thể rắn có đứng yên không? Vì sao chất lỏng có thể tích riêng nhưng không có hình dạng riêng?',
            'Dựa vào đồ thị, mô tả quá trình nóng chảy của chất rắn kết tinh. Vì sao trong giai đoạn b nhiệt độ không tăng dù vẫn nhận nhiệt? Năng lượng nhận được lúc này dùng để làm gì?',
            'a) Tại sao thí nghiệm của Brown được coi là bằng chứng các phân tử chuyển động hỗn loạn, không ngừng? b) Làm thế nào để thấy nhiệt độ của nước càng cao thì các phân tử nước chuyển động càng nhanh?',
        ],
        notes: [
            'Mô hình tab 02 (lí tưởng): mẫu 200 g nước đá, ban đầu ở −20 °C, được khuấy đều; toàn bộ nhiệt lượng của bếp truyền cho mẫu, bỏ qua thất thoát nhiệt và nhiệt lượng cốc hấp thụ. Thí nghiệm dừng khi nước đạt 50 °C. Hình ảnh phân tử trong ô phóng to chỉ có tính định tính.',
            'Hằng số trong mô hình tab 02: nhiệt dung riêng nước đá 2100 J/(kg·K), nhiệt nóng chảy riêng 3,34·10⁵ J/kg, nhiệt dung riêng nước 4200 J/(kg·K).',
            'Tab 03: va chạm giữa phân tử và hạt là va chạm đàn hồi; bỏ qua va chạm giữa các phân tử nước với nhau.',
        ],
    },

    'VL12-B2': {
        source: 'public/simulations/VL12-B2/index.html',
        objective: 'Nội năng và Định luật I của nhiệt động lực học (ΔU = A + Q). Có 4 tab: 01 · Nội năng và phân tử khí (H 2.2); 02 · Hai cách làm thay đổi nội năng (H 2.3); 03 · Thí nghiệm Joule (H 2.5); 04 · Định luật I (H 2.4).',
        components: [
            'Tab 01: ống nghiệm (1) đậy nút bấc (2), đặt trên giá đỡ (4), đèn cồn (3) đặt dưới đáy ống; hiển thị các phân tử khí, đồng hồ áp suất dạng thanh.',
            'Tab 02: xi lanh – pít-tông có tay cầm, đèn cồn và khay nước đá để truyền nhiệt qua đáy xi lanh; biểu đồ năng lượng bên phải cho A, Q và ΔU.',
            'Tab 03: giá có ròng rọc, hai vật nặng, bình nước có cánh khuấy, nhiệt kế (thang phóng đại tự động), bảng số liệu.',
            'Tab 04: hai thanh A và Q có núm kéo, mũi tên chỉ chiều truyền năng lượng.',
        ],
        equipment: ['Tab 01: ống nghiệm, nút bấc, giá đỡ, đèn cồn', 'Tab 02: xi lanh – pít-tông, đèn cồn, khay nước đá', 'Tab 03: vật nặng, ròng rọc, bình nước cách nhiệt có cánh khuấy, nhiệt kế'],
        steps: [
            'Tab 01 (theo SGK): Bố trí ống nghiệm (1) đậy nút bấc (2), kẹp trên giá đỡ (4), đèn cồn (3) đặt dưới đáy ống.',
            'Tab 01: Châm đèn cồn, đun nóng ống nghiệm cho đến khi nút bấc bật ra.',
            'Tab 01: Quan sát chuyển động của các phân tử khí, nhiệt độ và áp suất khí.',
            'Tab 02: Kéo tay cầm pít-tông để nén hoặc giãn khí; kéo hoặc nhấn đèn cồn / khay nước đá vào dưới đáy xi lanh; kết hợp cả hai quá trình và so sánh ΔU với A + Q.',
            'Tab 03: Kéo một trong hai vật nặng lên cao rồi thả chuột để vật rơi, cánh quay khuấy nước; dùng "Thả liên tiếp 10 lần" để tích lũy công; so sánh tổng công A với ΔU = m·c·ΔT trong bảng số liệu.',
            'Tab 04: Kéo núm trên thanh A và Q (hoặc dùng thanh trượt) rồi quan sát chiều truyền năng lượng; dùng các nút trường hợp để trả lời câu hỏi SGK.',
        ],
        operation: 'Chọn thí nghiệm ở các tab. Thao tác trực tiếp trên hình là chính; thanh trượt và nút bấm hỗ trợ. Tab 01: nhấn vào đèn cồn trên hình (hoặc nút "Châm đèn cồn") để đun; có thể kéo đèn cồn dọc mặt bàn, chỉ khi đèn ở dưới đáy ống khí mới nhận nhiệt; nhấn vào nút bấc nằm trên bàn để đậy lại ống. Tab 02: kéo tay cầm pít-tông xuống để nén khí (khí nhận công), kéo lên để khí giãn (khí thực hiện công). Tab 03: xem phần Các bước. Tab 04: mũi tên sáng cho biết chiều truyền năng lượng theo quy ước dấu của Hình 2.4.',
        controls: [
            'Nút 🔇 Âm thanh; nút ❔ Hướng dẫn.',
            'Tab 01: thanh "Cỡ ngọn lửa đèn cồn" (nhỏ/vừa/lớn); thanh "Độ chặt của nút bấc" (ngưỡng bật 1,25 / 1,40 / 1,55 atm); nút "Châm đèn cồn"; "Đặt lại".',
            'Tab 02: thanh "Thể tích khí (vị trí pít-tông)" từ 0,40 đến 1,60 L (hiển thị mặc định 1,00 L); nút "Nén khí", "Giãn khí", "Đun nóng", "Làm lạnh", "Đặt lại".',
            'Tab 03: thanh "Tổng khối lượng hai vật nặng" 1–10 kg (mặc định 2,0); "Độ cao kéo vật lên h" 0,2–2 m (mặc định 1,0); "Khối lượng nước" 0,2–1 kg (mặc định 0,50); nút "Thả vật nặng", "Kéo vật lên", "Thả liên tiếp 10 lần", "Làm lại".',
            'Tab 04: thanh "Công A" và "Nhiệt lượng Q" từ −500 đến +500 J, bước 50 (mặc định A = +200 J, Q = +300 J); 6 nút trường hợp SGK: ΔU = Q với Q > 0 / Q < 0; ΔU = A với A > 0 / A < 0; Q > 0 với A < 0; Q < 0 với A > 0.',
        ],
        quantities: [
            'Tab 01: nhiệt độ khí (°C), áp suất khí trong ống (atm), động năng TB phân tử (so với ban đầu), nhiệt độ khí khi nút bật (dự kiến), trạng thái ống nghiệm.',
            'Tab 02: nhiệt độ khí (K), thể tích khí (L), ΔU (J), công khí nhận A (J), nhiệt lượng khí nhận Q (J), A + Q.',
            'Tab 03: nhiệt độ nước (°C), tổng công A nước nhận (J), độ tăng nội năng ΔU của nước (J), số lần thả, độ tăng nhiệt độ ΔT, Q (bình cách nhiệt).',
            'Tab 04: công A, nhiệt lượng Q, ΔU = A + Q và nhận xét nội năng tăng hay giảm.',
        ],
        readings: 'Các giá trị hiện trên bảng đọc của từng tab. Tab 03 có bảng số liệu theo lần thả: tổng công A = Σmgh (J), ΔT (°C), ΔU = m·n·c·ΔT (J). Tab 02: biểu đồ năng lượng bên phải cho thấy A, Q và ΔU luôn thỏa mãn ΔU = A + Q.',
        observe: [
            'Tab 01: tốc độ phân tử, nhiệt độ, áp suất và thời điểm nút bấc bật ra; đổi độ chặt của nút và cỡ ngọn lửa để so sánh.',
            'Tab 02: ấn pít-tông xuống (nén khí) → khí nhận công, A > 0, nhiệt độ và nội năng tăng; kéo pít-tông lên → khí thực hiện công, A < 0. Đặt đèn cồn dưới đáy xi lanh → khí nhận nhiệt, Q > 0; đặt khay nước đá → khí truyền nhiệt, Q < 0.',
            'Tab 03: thả vật nặng nhiều lần, so sánh tổng công A với độ tăng nội năng ΔU của nước; thay đổi khối lượng vật nặng, độ cao h, khối lượng nước rồi nhận xét độ tăng nhiệt độ.',
        ],
        expected: [
            'Tab 01 (mô hình): trước khi nút bật, thể tích khí không đổi nên áp suất tỉ lệ với nhiệt độ tuyệt đối: p = p₀·T/T₀ (p₀ = 1 atm, T₀ = 293 K). Tốc độ hiển thị của phân tử tỉ lệ với √T; động năng trung bình tỉ lệ với T.',
            'Tab 02: ΔU = A + Q; nội năng khí tỉ lệ với nhiệt độ tuyệt đối.',
            'Tab 03 (mô hình lí tưởng): toàn bộ độ giảm thế năng mgh thành công A; bình cách nhiệt nên Q = 0 và ΔU = A.',
            'Tab 04: ΔU = A + Q: độ biến thiên nội năng của vật bằng tổng công và nhiệt lượng mà vật nhận được.',
        ],
        tips: [
            'Tab 01: chỉ khi đèn cồn ở dưới đáy ống khí mới nhận nhiệt. Ngưỡng bật nút (1,25 / 1,40 / 1,55 atm) và tốc độ nóng lên là giá trị giả định, chỉ mang tính định tính. Khi ống hở, áp suất khí trở về 1 atm và một phần khí thoát ra ngoài.',
            'Tab 02: pít-tông được giữ cố định khi không kéo.',
            'Tab 03: khi kéo vật lên, trục được tách khỏi cánh khuấy nên nước không nhận công.',
            'Các giá trị A, Q ở tab 04 là số liệu minh họa.',
        ],
        questions: [
            'Tab 01: Khi đun ống nghiệm tới một lúc nào đó thì thấy nút bấc bật ra. Giải thích vì sao. Khi nút chưa bị bật ra: a) Nội năng của không khí trong ống tăng hay giảm? Vì sao? b) Nội năng tăng có phải do thế năng phân tử khí tăng không? Tại sao? c) Tại sao hiện tượng nút bị bật ra lại chứng tỏ động năng của các phân tử khí tăng?',
            'Tab 02: 1. Mô tả sự thay đổi nội năng của lượng khí trong xi lanh ở Hình 2.3. 2. Tìm thêm ví dụ về thực hiện công và truyền nhiệt làm thay đổi nội năng của vật.',
            'Tab 03: Giải thích: vì sao thực tế người ta đo được ΔU nhỏ hơn A một chút?',
        ],
        notes: [
            'Quy ước SGK: A > 0 khi vật nhận công, A < 0 khi vật thực hiện công; Q > 0 khi vật nhận nhiệt, Q < 0 khi vật truyền nhiệt.',
            'Tab 02 (giả thiết): khí lí tưởng (không khí) ban đầu ở 300 K, 1 atm, 1,00 L; pít-tông dịch chuyển chậm, không ma sát; thành xi lanh cách nhiệt, chỉ trao đổi nhiệt qua đáy. Đèn cồn cấp 10 J/s; khay nước đá (0 °C) nhận nhiệt 10 J/s cho đến khi khí nguội tới 0 °C.',
            'Tab 03 (giả thiết): g = 9,8 m/s², c nước = 4200 J/(kg·K); bỏ qua nhiệt dung của bình, cánh khuấy và nhiệt truyền ra môi trường. Theo SGK, trong thí nghiệm thật nước truyền nhiệt ra môi trường nên ΔU = A + Q với Q < 0. Nhiệt kế dùng thang phóng đại tự động vì độ tăng nhiệt độ rất nhỏ.',
            'Nhiệt lượng là số đo nhiệt năng được truyền trong quá trình truyền nhiệt; khi không có quá trình truyền nhiệt thì không có nhiệt lượng. Nội năng là một dạng năng lượng, mọi vật luôn có nội năng.',
        ],
    },

    'VL12-B4': {
        source: 'public/simulations/VL12-B4/index.html',
        objective: 'Nhiệt dung riêng: Q = mcΔT; thực hành đo nhiệt dung riêng của nước (c = 𝒫(τN − τM)/[m(tN − tM)]); vận dụng. Đồ họa 2.5D. Có 3 tab: 01 · Khái niệm nhiệt dung riêng; 02 · Thực hành đo nhiệt dung riêng của nước; 03 · Vận dụng.',
        components: [
            'Tab 01: hai bếp A và B (mỗi bếp truyền toàn bộ công suất 300 W cho vật); thẻ chất lấy từ Bảng 4.1 kéo thả vào bếp; đồ thị Q theo ΔT của hai bếp.',
            'Tab 02 (Hình 4.1): bình nhiệt lượng kế (4) có nắp mang dây điện trở và nhiệt kế (3), cân (5), oát kế (2), biến thế nguồn (1) có công tắc và núm xoay, bình nước để rót.',
            'Tab 03: ba câu vận dụng: Câu 1 · Dầu hay nước làm mát?; Câu 2 · Gió biển – gió đất; Câu 3 · Đun nước trong thùng.',
        ],
        equipment: ['Cân (5)', 'Bình nhiệt lượng kế (4) có nắp', 'Dây điện trở và nhiệt kế (3) gắn trên nắp', 'Oát kế (2)', 'Biến thế nguồn (1) có công tắc và núm xoay', 'Bình nước để rót'],
        steps: [
            'Đặt bình (4) lên cân (5), nhấn TARE để số chỉ về 0. (Bình đang đặt sẵn trên cân; nhấn TARE khi bình còn rỗng.)',
            'Rót nước vào bình sao cho dây điện trở chìm hẳn, rồi "Ghi khối lượng m". (Giữ chuột lên bình nước phía trước để rót; cần khoảng 100–200 g, SGK dùng 0,15 kg.)',
            'Kéo bình sang "Vị trí đo" cạnh oát kế. (Kéo bình khi chưa đậy nắp sang vòng tròn xanh ở bên phải.)',
            'Kéo nắp có dây điện trở và nhiệt kế (3) đậy lên bình. (Kéo nắp đang treo trên giá thả vào đúng miệng bình.)',
            'Nối oát kế (2) với biến thế nguồn (1): cắm 2 phích vào ổ "VÀO". (Kéo hai đầu phích cắm dây đỏ, đen vào hai ổ "VÀO" của oát kế.)',
            'Bật nguồn (công tắc trên biến thế) và vặn núm để 𝒫 ≈ 15 W. (Bấm công tắc, rồi vặn núm tới khoảng vạch 11–12 hoặc kéo thanh trượt.)',
            'Khuấy liên tục; cứ mỗi 1 phút ghi t, τ, 𝒫 vào bảng (≥ 5 lần). (Rê chuột qua bình hoặc tích "Khuấy liên tục"; khi τ qua mỗi mốc 60 s bấm "Ghi số liệu"; có thể tăng tốc mô phỏng.)',
            'Tắt nguồn điện. (Bấm công tắc trên biến thế nguồn.)',
            'Vẽ đồ thị t(τ), chọn M, N và tính c, sai số, so sánh với Bảng 4.1. (Bấm "Vẽ đường thẳng…", kéo M, N xa nhau rồi đọc kết quả ở mục "Xử lí kết quả".)',
        ],
        operation: 'Kéo vào khoảng trống trên khung 2.5D để xoay góc nhìn, cuộn chuột để phóng to/thu nhỏ. Tab 01: kéo thẻ chất (Bảng 4.1) thả vào bếp A/B rồi bấm "Đun". Tab 02: đặt bình lên cân → TARE → giữ chuột lên bình nước để rót → ghi m → kéo bình sang vị trí đo → kéo nắp đậy lên bình → kéo 2 phích cắm vào oát kế → bật công tắc, vặn núm điện áp → khuấy, ghi số liệu mỗi phút → vẽ đồ thị, kéo M, N để tính c. Tab 03: các câu hỏi vận dụng của SGK.',
        controls: [
            'Mọi tab: nút ⟲ ⟳ xoay và "Đặt lại góc nhìn".',
            'Tab 01: chọn chất cho bếp A và bếp B; thanh khối lượng m A, m B từ 0,1 đến 1 kg, bước 0,05 (mặc định 0,5 kg); "Tốc độ" ×1, ×2, ×5, ×10, ×20; nút "▶ Đun" và "↺ Đặt lại".',
            'Tab 02: "Tốc độ mô phỏng" ×1 (thời gian thực), ×5, ×10, ×30, ×60; "↺ Làm lại thí nghiệm"; "⚖ TARE"; "Đổ bớt 10 g"; "Ghi khối lượng m"; núm/thanh trượt biến thế nguồn từ vạch 0 đến 12; ô "Khuấy liên tục"; ô "Tự động ghi số liệu mỗi 1 phút"; "＋ Ghi số liệu (t, τ, 𝒫)"; "Xóa bảng"; "Vẽ đường thẳng gần nhất các điểm".',
            'Tab 03 Câu 1: các nút "Gợi ý 1", "Gợi ý 2", "Xem đáp án". Câu 2: nút "☀ Ban ngày (nhận nhiệt)", "☾ Ban đêm (toả nhiệt)"; thanh "Nhiệt lượng trao đổi Q của mỗi khối 1 kg" từ 0 đến 24 (mặc định 12). Câu 3: "▶ Đun", "↺ Đặt lại", tốc độ ×30, ×60, ×120, ×300; thanh thể tích nước V 5–40 L (mặc định 20), nhiệt độ ban đầu t₁ 10–40 °C (20), nhiệt độ cần đạt t₂ 30–95 °C (70; kéo chốt trên nhiệt kế), công suất bếp điện 0,5–5 (2,5), phần điện năng dùng làm nóng nước 50–100 % (80).',
        ],
        quantities: [
            'Tab 01: nhiệt lượng đã cấp Q (mỗi bếp), ΔT, Q/(mΔT) của bếp A và bếp B, nhiệt dung riêng c (J/kg·K) của chất.',
            'Tab 02: khối lượng m (cân), nhiệt độ t (nhiệt kế), công suất 𝒫 (oát kế), thời gian τ (oát kế).',
            'Tab 03 Câu 2: ΔT = Q/(mc); Câu 3: nhiệt độ nước, thời gian đun, nhiệt lượng nước đã thu.',
        ],
        readings: 'Tab 02: số chỉ cân (khối lượng, "vạch" của núm điện áp), nhiệt kế (t, °C), oát kế (𝒫 và τ) hiện trên các màn đọc; bảng số liệu gồm Lần, t (°C), τ (s), 𝒫 (W); cần ít nhất 3 điểm đo để vẽ đường thẳng và chọn M, N. Mô phỏng nhắc "Đã qua mốc … phút – bấm Ghi số liệu" khi đến lúc ghi.',
        record: 'Bảng 4.2: Lần, t (°C), τ (s), 𝒫 (W); "Khối lượng nước đã ghi". Đồ thị t theo τ (Hình 4.2): điểm thực nghiệm, đường thẳng khớp, hai điểm M, N kéo được; mục "Xử lí kết quả".',
        observe: [
            'Tab 01 (SGK mục I.1): chọn cùng chất, hai khối lượng khác nhau → so sánh ΔT khi nhận cùng Q; với một bếp, quan sát Q tăng theo ΔT thế nào (đồ thị qua gốc tọa độ); chọn hai chất khác nhau, cùng m → ΔT có như nhau không? (nét liền: đã đun; nét đứt: dự kiến tới ΔT = 75 K).',
            'Tab 02: nếu không khuấy, số chỉ nhiệt kế dao động mạnh vì nước nóng không đều.',
        ],
        expected: [
            'Tab 01: Q = mcΔT; hai khối khác chất cùng khối lượng nhận cùng Q thì ΔT khác nhau; đồ thị Q theo ΔT là đường thẳng qua gốc tọa độ.',
            'Tab 02: Q = 𝒫·τ (𝒫 đọc ở oát kế, τ là thời gian bật nguồn) nên c = 𝒫(τN − τM)/[m(tN − tM)]; kết quả đo sai khác giá trị bảng như thí nghiệm thật.',
            'Câu 1 (đáp án trong mô phỏng): nước dẫn điện còn dầu cách điện; chất lỏng làm mát máy biến thế tiếp xúc cuộn dây có điện áp cao nên phải cách điện, vì vậy dùng dầu dù nhiệt dung riêng nhỏ hơn; động cơ nhiệt không có yêu cầu cách điện nên tận dụng nhiệt dung riêng lớn của nước.',
            'Câu 2: ΔT = Q/(mc); chiều gió suy ra từ chênh lệch nhiệt độ (không khí nóng nổi lên, không khí lạnh hơn tràn vào thay thế).',
        ],
        tips: [
            'Cần khuấy liên tục khi đun: nếu không khuấy, mô phỏng cảnh báo nhiệt độ nước không đều nên số chỉ nhiệt kế dao động mạnh.',
            'Thứ tự thao tác quan trọng: TARE khi bình còn rỗng; kéo bình sang vị trí đo trước khi đậy nắp; phải cắm đủ 2 phích vào ổ "VÀO" của oát kế thì mới có nguồn; mô phỏng có thể báo "Không thực hiện được" khi sai thao tác.',
            'Mô phỏng nhắc bấm "Ghi số liệu" mỗi khi τ qua mốc 60 s; có thể tích "Tự động ghi số liệu mỗi 1 phút".',
        ],
        questions: [
            'Câu 1: Biết nhiệt dung riêng của nước lớn gấp hơn hai lần của dầu, tại sao người ta lại dùng dầu mà không dùng nước như trong bộ tản nhiệt (làm mát) của động cơ nhiệt? (Gợi ý 1: nước làm mát tốt ở điểm nào? Gợi ý 2: trong máy biến thế có gì?)',
            'Câu 2: Gió biển ban ngày, gió đất ban đêm (cùng khối lượng 1 kg, cùng nhiệt lượng Q).',
            'Câu 3: Đun 20 lít nước trong thùng (tính nhiệt lượng, thời gian đun từ t₁ đến t₂).',
        ],
        notes: [
            'Bảng 4.1 (nhiệt dung riêng, J/kg·K) trong mô phỏng: Nước 4200; Nước đá 2100; Không khí 1000; Thuỷ tinh 840; Đất 800; Sắt 440; Đồng 380; Thuỷ ngân 140; Chì 130.',
            'Tab 01 (giả thiết): mỗi bếp truyền toàn bộ công suất 300 W cho vật (không tỏa nhiệt ra ngoài), vật không đổi trạng thái; nhiệt độ ban đầu 20 °C; bếp tự ngắt khi ΔT = 75 K. Nước đá và không khí chỉ để tham khảo trong Bảng 4.1.',
            'Tab 02 (giả thiết): khối lượng riêng nước 1 g/cm³ (chỉ để vẽ mực nước); c nước trong mô hình là 4200 J/kg·K. Mô hình nội bộ có xét phần nhỏ nhiệt bị bình, dây điện trở, đầu nhiệt kế hấp thụ và tỏa ra môi trường (không hiển thị cho học sinh); nhiệt kế có độ phân giải 0,1 °C.',
            'Tab 03 Câu 2: dùng c đất = 800 J/kg·K, c nước = 4200 J/kg·K và nhiệt độ ban đầu 25 °C; bỏ qua trao đổi nhiệt giữa hai khối và với không khí khi tính nhiệt độ.',
            'Ý chính: nhiệt dung riêng lớn → hấp thụ nhiều nhiệt với độ tăng nhiệt độ nhỏ; chọn chất làm mát còn phụ thuộc yêu cầu khác (ở đây là tính cách điện).',
        ],
    },

    'VL12-B9': {
        source: 'public/simulations/VL12-B9/index.html',
        objective: 'Định luật Boyle – quá trình đẳng nhiệt: pV = hằng số khi nhiệt độ và lượng khí không đổi. Có 3 tab: 01 · Thí nghiệm khí trong xi lanh (Hình 9.4); 02 · Đường đẳng nhiệt; 03 · Bài tập ví dụ.',
        components: [
            'Tab 01: xi lanh chứa khí với pit-tông, cần và núm đỏ kéo được; vạch chia thể tích (vạch chia 0,5 cm³); áp kế có kim; các phân tử khí hiển thị; bảng số liệu Bảng 9.1; đồ thị từ số liệu.',
            'Tab 02: đồ thị các đường đẳng nhiệt T₁ < T₂ (kéo ngang để đổi V).',
            'Tab 03: bài tập ví dụ áp dụng pV = hằng số.',
        ],
        equipment: ['Xi lanh – pit-tông chứa khí', 'Áp kế', 'Thang vạch chia thể tích'],
        steps: [
            'Kéo (chuột/ngón tay) núm đỏ hoặc pit-tông trong xi lanh để nén/giãn khí.',
            'Đọc V trên vạch chia và p trên áp kế.',
            'Bấm "Ghi số liệu" sau mỗi lần đo (ít nhất 3 lần, ở các thể tích khác nhau).',
            'Quan sát tích pV và đồ thị để rút ra kết luận.',
            'Tab 02: kéo ngang trên đồ thị để di chuyển trạng thái. Tab 03: nhập p₁, V₁, p₂ rồi bấm "Tính V₂".',
        ],
        operation: 'Kéo (chuột/ngón tay) núm đỏ hoặc pit-tông trong xi lanh để nén/giãn khí; đọc V trên vạch chia và p trên áp kế; bấm "Ghi số liệu" sau mỗi lần đo (≥3 lần). Ở tab 2, kéo ngang trên đồ thị để di chuyển trạng thái.',
        controls: [
            'Tab 01: thanh "Tinh chỉnh thể tích" từ 1 đến 5 cm³ (bước 0,05; ban đầu 3 cm³); nút "＋ Ghi số liệu", "Xóa bảng", "↺ Đặt lại"; ô chọn dạng đồ thị: "p theo V" hoặc "p theo 1/V".',
            'Tab 02: thanh "Nhiệt độ T₂" từ 320 đến 600 K (mặc định 450 K; T₁ = 300 K cố định).',
            'Tab 03: ba ô nhập p₁ (10⁵ Pa), V₁ (L), p₂ (10⁵ Pa) và nút "Tính V₂".',
        ],
        quantities: ['Thể tích V (cm³)', 'Áp suất p (10⁵ Pa)', 'Tích pV', 'Nhiệt độ T (K)', 'Tab 02: p₁ (T₁), p₂ (T₂)'],
        readings: 'Ba ô "Thể tích V", "Áp suất p", "Tích pV" hiện trực tiếp trên giao diện; áp suất cũng đọc từ kim áp kế (nén pit-tông thì kim quay sang phải). Bảng 9.1 có cột Lần, V (cm³), p (10⁵ Pa), pV. Đồ thị có điểm đã ghi, vết các trạng thái đã đi qua và trạng thái hiện tại.',
        record: 'Ghi ít nhất 3 lần đo ở các thể tích khác nhau để rút ra kết luận.',
        observe: [
            'Nén pit-tông (V giảm) → các phân tử va chạm vào thành và pit-tông thường xuyên hơn → áp suất tăng, kim áp kế quay sang phải. Nhiệt độ khí giữ không đổi, nên tốc độ phân tử không đổi.',
            'Tab 02: với cùng lượng khí, pV = nRT nên đường ứng với nhiệt độ cao hơn nằm cao hơn; cùng V thì p₂/p₁ = T₂/T₁.',
        ],
        expected: [
            'Khi nhiệt độ không đổi: pV = hằng số; đồ thị p theo V là nhánh hypebol; đồ thị p theo 1/V là đường thẳng qua gốc.',
            'Mô hình: p = nRT/V, với pV ≈ 3,0·10⁵ Pa·cm³ ở 300 K (p = 1,0·10⁵ Pa ở V = 3,0 cm³).',
            'Tab 03: p₁V₁ = p₂V₂ ⇒ V₂ = p₁V₁/p₂.',
        ],
        tips: [
            'Cần ghi ít nhất 3 lần đo ở các thể tích khác nhau trước khi rút kết luận.',
            'Số hạt vi mô chỉ để minh họa, không theo tỉ lệ thực.',
        ],
        questions: [
            'Yêu cầu (SGK): Xác định pV mỗi lần đo. Vẽ p theo V: nhánh hypebol. Nêu mối quan hệ p – V khi nhiệt độ không đổi.',
            'Câu hỏi: 1. Đồ thị p theo 1/V có dạng gì? (đường thẳng qua gốc – xem tab 1). 2. Hãy tìm ví dụ quá trình đẳng nhiệt trong đời sống.',
        ],
        notes: [
            'Giả thiết: khí lí tưởng, lượng khí và nhiệt độ (300 K) không đổi, không rò rỉ, bỏ qua thể tích ống nối và áp kế.',
            'Các bước giải bài tập tab 03: quá trình đẳng nhiệt, khối lượng khí không đổi; trạng thái 1: p₁, V₁; trạng thái 2: p₂, V₂ = ?; p₁V₁ = p₂V₂ ⇒ V₂ = p₁V₁/p₂.',
        ],
    },

    'VL12-B10': {
        source: 'public/simulations/VL12-B10/index.html',
        objective: 'Định luật Charles – quá trình đẳng áp: V/T = hằng số khi áp suất và lượng khí không đổi. Có 3 tab: 01 · Thí nghiệm minh họa định luật Charles (Hình 10.3); 02 · Đường đẳng áp; 03 · Bài tập ví dụ.',
        components: [
            'Tab 01: xi lanh có pit-tông (núm kéo được) để bịt kín bằng nút cao su; giá xi lanh gắn nhiệt kế điện tử (2) nhúng được vào ba cốc nước: cốc (3) nước đá, cốc (4) nước ấm, cốc (5) nước nóng; vạch chia thể tích; bảng số liệu Bảng 10.1; đồ thị V theo T.',
            'Tab 02: đồ thị các đường đẳng áp p₁ < p₂ (Hình 10.2), kéo ngang để đổi T.',
            'Tab 03: bài tập ví dụ quá trình đẳng áp.',
        ],
        equipment: ['Xi lanh – pit-tông', 'Nút cao su', 'Nhiệt kế điện tử', 'Ba cốc nước: (3) nước đá, (4) nước ấm, (5) nước nóng'],
        steps: [
            'Kéo núm pit-tông về 30 mL.',
            'Bấm vào đầu xi lanh (hoặc nút cao su trên bàn) để bịt kín.',
            'Ghi V, t ở nhiệt độ phòng.',
            'Kéo giá xi lanh + nhiệt kế vào cốc (3), chờ khoảng 3 phút (đã tăng tốc thời gian) rồi ghi số liệu.',
            'Lặp lại với cốc (4), (5).',
        ],
        operation: 'Trình tự theo SGK: ① Kéo núm pit-tông về 30 mL ② bấm vào đầu xi lanh (hoặc nút cao su trên bàn) để bịt kín ③ ghi V, t ở nhiệt độ phòng ④ kéo giá xi lanh + nhiệt kế vào cốc (3), chờ khoảng 3 phút (đã tăng tốc thời gian) rồi ghi số liệu ⑤ lặp lại với cốc (4), (5).',
        controls: [
            'Tab 01: nút "Bịt nút cao su"; "Tạm dừng"; "Đặt lại"; "Tốc độ thời gian" ×1, ×10, ×60; thanh nhiệt độ cốc (3) nước đá 0–10 °C (mặc định 0,5), cốc (4) nước ấm 30–50 °C (mặc định 41,5), cốc (5) nước nóng 50–90 °C (mặc định 59,3); nút "＋ Ghi số liệu", "Xóa bảng"; ô chọn dạng đồ thị.',
            'Tab 02: thanh "Áp suất p₂" từ 1,2 đến 3,0 (·10⁵ Pa; mặc định 2,0; p₁ = 1,0·10⁵ Pa cố định).',
            'Tab 03: ba ô nhập t₁ (°C), t₂ (°C), thể tích tăng thêm ΔV (L) và nút "Tính V₁, V₂".',
        ],
        quantities: ['Nhiệt độ khí T (K), nhiệt kế t (°C), T = t + 273', 'Thể tích V (mL)', 'Tỉ số V/T', 'Thời gian trong cốc', 'Tab 02: V₁ (p₁), V₂ (p₂)'],
        readings: 'Các ô "Nhiệt độ khí T", "Thể tích V", "V / T", "Nhiệt kế (t)" và "Thời gian trong cốc" hiện trên giao diện. Bảng 10.1 gồm Lần, t (°C), T (K), V (mL), V/T. V đọc trên vạch chia 1 mL, làm tròn 0,5 mL nên có sai số đọc như thực tế. Đồ thị V theo T có điểm đã ghi, vết (T, V) trong lúc thí nghiệm, đường khớp và "ngoại suy về 0 K".',
        record: 'Ghi V và t ở nhiệt độ phòng và sau khi nhúng vào mỗi cốc rồi bấm "＋ Ghi số liệu".',
        observe: [
            'Tab 02: so sánh p₁ và p₂ khi nhìn đồ thị; áp suất càng lớn thì đường càng dốc ít hơn.',
            'Tab 02: phần nét đứt (T < 150 K) là ngoại suy; đường thẳng đi qua gốc nghĩa là V = 0 tại T = 0 K ≈ −273 °C.',
        ],
        expected: [
            'Khi áp suất và lượng khí không đổi: V/T = hằng số, tức V tỉ lệ với T (V = Vc·T/Tc); đồ thị V theo T là đường thẳng đi qua gốc khi ngoại suy.',
            'V = nRT/p: với cùng lượng khí, V/T = nR/p là hằng số trên mỗi đường đẳng áp.',
            'Tab 03: V₁/T₁ = V₂/T₂ ⇒ V₁ = ΔV·T₁/(T₂ − T₁).',
        ],
        tips: [
            'Phải bịt kín xi lanh (lượng khí không đổi) trước khi nhúng vào cốc.',
            'Cần chờ đủ thời gian trong cốc (khoảng 3 phút mô phỏng, đã tăng tốc) để khí đạt nhiệt độ của cốc trước khi ghi số liệu.',
            'Ở nhiệt độ rất thấp khí thật hóa lỏng nên định luật không còn đúng (phần ngoại suy nét đứt).',
        ],
        questions: ['Câu hỏi: So sánh p₁ và p₂ khi nhìn đồ thị. Tìm ví dụ ứng dụng định luật Charles trong đời sống.'],
        notes: [
            'Giả thiết: khí lí tưởng, lượng khí không đổi (đã bịt kín), pit-tông có dầu bôi trơn nên chuyển động không ma sát ⇒ áp suất khí = áp suất khí quyển (quá trình đẳng áp). Trao đổi nhiệt theo định luật làm nguội Newton, hằng số thời gian τ = 45 s (giả định, SGK không nêu); thời gian được tua nhanh. Nhiệt độ phòng trong mô hình khoảng 24,5 °C.',
            'Các bước giải tab 03: áp suất không đổi ⇒ quá trình đẳng áp; T₁ = t₁ + 273, T₂ = t₂ + 273; V₂ = V₁ + ΔV; V₁/T₁ = V₂/T₂.',
        ],
    },

    'VL12-B11': {
        source: 'public/simulations/VL12-B11/index.html',
        objective: 'Phương trình trạng thái của khí lí tưởng: pV/T = hằng số ⇔ p₁V₁/T₁ = p₂V₂/T₂ (11.1); phương trình Clapeyron pV = nRT (11.2). Đồ họa 2.5D. Có 3 tab: 01 · Ba thông số p – V – T; 02 · Chuyển trạng thái (Hình 11.1); 03 · Phương trình Clapeyron.',
        components: [
            'Mỗi tab có một lượng khí xác định trong xilanh có pít-tông (kéo núm hoặc thân pít-tông), bếp nhiệt có núm trượt để đổi T, áp kế, các phân tử khí minh họa (chỉ để minh họa chuyển động nhiệt, không dùng để tính p), đồ thị và bảng số liệu.',
            'Tab 02: thiết lập bài toán với trạng thái (1) và mục tiêu (2); áp kế có dấu ▼ đỏ chỉ giá trị p₂ dự đoán.',
            'Tab 03: khí lí tưởng với lượng chất n thay đổi được (thanh trượt n).',
        ],
        equipment: ['Xilanh có pít-tông', 'Bếp nhiệt', 'Áp kế'],
        steps: [
            'Tab 01: chọn quá trình (ba thông số cùng đổi, đẳng nhiệt, đẳng áp, đẳng tích); kéo pít-tông và/hoặc núm nhiệt độ; bấm "Ghi số liệu" để đưa trạng thái hiện tại vào bảng và đồ thị.',
            'Tab 02, bước 1: bấm "① Lập trạng thái (1)" (mặc định theo ví dụ SGK: 10⁵ Pa; 100 cm³; 300 K).',
            'Tab 02, bước 2: tính trước p₂ bằng công thức (11.1), rồi bấm "② Tính p₂ theo (11.1)" để so sánh; dấu ▼ đỏ trên áp kế chỉ giá trị p₂.',
            'Tab 02, bước 3: chọn "Đẳng nhiệt", kéo pít-tông tới khi kim áp kế chạm p₂ → ghi trạng thái (1′).',
            'Tab 02, bước 4: chọn "Đẳng áp", kéo núm nhiệt độ tới T₂ → ghi trạng thái (2). So sánh thương pV/T ở ba trạng thái. Có nút "▶ Tự động chạy theo Hình 11.1".',
            'Tab 03: bấm "Điều kiện tiêu chuẩn"; đổi lượng khí n bằng thanh trượt rồi kéo pít-tông / núm nhiệt độ; ghi ít nhất 5 số liệu với n khác nhau.',
        ],
        operation: 'Kéo núm pít-tông (hoặc thân pít-tông) lên/xuống để nén hoặc dãn khí – thể tích V thay đổi trực tiếp. Kéo núm trượt dưới bếp nhiệt sang phải để nung nóng, sang trái để làm lạnh – nhiệt độ T thay đổi trực tiếp. Chọn quá trình (ba thông số cùng đổi, đẳng nhiệt, đẳng áp, đẳng tích): đại lượng được giữ không đổi sẽ bị khóa. Kéo vào vùng trống của hình để xoay góc nhìn; cuộn chuột hoặc chụm hai ngón để phóng to/thu nhỏ. Thanh trượt chỉ là công cụ phụ để đặt giá trị chính xác. Bấm Ghi số liệu để đưa trạng thái hiện tại vào bảng và đồ thị.',
        controls: [
            'Nút chung: "⟲ Góc nhìn mặc định", "＋ Phóng to", "－ Thu nhỏ", "⏸ Dừng phân tử"; "＋ Ghi số liệu", "Xóa bảng", "↺ Đặt lại"; nút chọn quá trình: Ba thông số cùng đổi / Đẳng nhiệt / Đẳng áp / Đẳng tích (đại lượng được giữ cố định bị khóa).',
            'Tab 01: thanh p (0,1–10 ×10⁵ Pa), V (20–400 cm³), T (250–600 K); chọn đồ thị p – V, V – T hoặc p – T.',
            'Tab 02: thanh trạng thái (1): p₁, V₁, T₁ và mục tiêu (2): V₂, T₂; nút "① Lập trạng thái (1)", "② Tính p₂ theo (11.1)", "▶ Tự động chạy theo Hình 11.1".',
            'Tab 03: thêm thanh "Lượng khí n" từ 0,5 đến 3 mol; thanh V (5–50 dm³), T (200–600 K), p (0,1–25 ×10⁵ Pa); nút "Điều kiện tiêu chuẩn" (1 mol, 273 K, 1,013·10⁵ Pa).',
        ],
        quantities: ['Áp suất p', 'Thể tích V', 'Nhiệt độ tuyệt đối T', 'Thương số pV/T (J/K)', 'Tab 03: lượng khí n (mol), R = pV/(nT)'],
        readings: 'Các ô "Áp suất p", "Thể tích V", "Nhiệt độ tuyệt đối T" và "Thương số pV/T" hiện trên giao diện; bảng số liệu gồm trạng thái, p (×10⁵ Pa), V (cm³), T (K), pV/T (J/K) (tab 03 có thêm n và cột pV/(nT)). Mô phỏng hiện nhận xét theo quá trình đang chọn.',
        record: 'Bấm "Ghi số liệu" để ghi trạng thái hiện tại vào bảng và đồ thị.',
        observe: [
            'Tab 01: ba thông số cùng đổi – ghi ít nhất 4 trạng thái khác nhau, nhận xét cột pV/T; đẳng nhiệt – ghi 3 số liệu, so sánh tích p·V, xem đồ thị p – V; đẳng áp – so sánh thương V/T, xem đồ thị V – T; đẳng tích – đổi T, quan sát p, rút ra hệ thức giữa p và T, xem đồ thị p – T.',
            'Tab 02: thử đường đi khác (ví dụ ba thông số cùng đổi) tới cùng V₂, T₂: áp suất cuối có đổi không?',
            'Tab 03: đổi n rồi quan sát pV/T; chọn đẳng nhiệt, đẳng tích rồi tăng n: áp suất p thay đổi ra sao?',
        ],
        expected: [
            'Với một lượng khí xác định, thương số pV/T luôn bằng hằng số. Đẳng nhiệt: pV = hằng số (p và V đổi ngược chiều); đẳng áp: V/T = hằng số (V và T đổi cùng chiều); đẳng tích: p/T = hằng số (p và T đổi cùng chiều).',
            'Tab 02: p₂ = p₁V₁T₂/(V₂T₁); đường đi (1)→(1′) đẳng nhiệt p₁V₁ = p₂V₁′, rồi (1′)→(2) đẳng áp V₁′/T₁ = V₂/T₂ (Hình 11.1); mô phỏng so sánh p đo trên áp kế với p tính theo (11.1).',
            'Tab 03: pV = nRT; với n mol thì pV/T = nR; R = pV/(nT) = 8,31 J/(mol·K); thêm khí (tăng n) làm pV/T tăng tỉ lệ thuận với n, còn R không đổi. 1 mol ở điều kiện tiêu chuẩn có V ≈ 22,4 dm³.',
        ],
        tips: [
            'Khi chọn một quá trình, đại lượng giữ không đổi bị khóa (ví dụ "Thể tích V đang được khóa (đẳng tích)").',
            'Tab 02: phải bấm "② Tính p₂ theo (11.1)" trước khi dùng "Tự động chạy"; mô phỏng cảnh báo khi p₂ vượt giới hạn áp kế (0,1–10 ×10⁵ Pa) hoặc V₁′ nằm ngoài giới hạn thể tích của bình (10–200 cm³): khi đó hãy đổi V₂ hoặc T₂.',
            'Giới hạn của dụng cụ (áp kế, bình chứa) làm một số trạng thái không thiết lập được.',
        ],
        questions: [
            'Tab 01: nhiệm vụ khám phá cho các quá trình ba thông số cùng đổi, đẳng nhiệt, đẳng áp, đẳng tích (xem phần Hiện tượng cần quan sát).',
            'Tab 02: Thử đường đi khác tới cùng V₂, T₂: áp suất cuối có đổi không?',
            'Tab 03: Nhận xét: pV/T thay đổi thế nào theo n? Cột pV/(nT) có giá trị nào không đổi?',
        ],
        notes: [
            'Giả thiết của mô hình: khí lí tưởng, lượng khí xác định không rò rỉ; quá trình đủ chậm nên nhiệt độ khí luôn bằng nhiệt độ do bếp đặt. Các giá trị p, V, T được tính từ phương trình pV = nRT; các phân tử vẽ trong bình chỉ để minh họa.',
            'Tab 02: lượng khí n được suy ra từ trạng thái (1) và giữ không đổi trong cả thí nghiệm.',
            'Mô hình lấy R = 8,31 J/(mol·K) theo SGK (suy ra từ 1 mol khí ở điều kiện tiêu chuẩn: V = 22,4·10⁻³ m³, p = 1,013·10⁵ Pa, T = 273 K). Khi tăng n, số phân tử vẽ trong bình tăng tương ứng.',
        ],
    },

    'VL12-B5': {
        source: 'public/simulations/VL12-B5/index.html',
        objective: 'Thực hành đo nhiệt nóng chảy riêng của nước đá (Chương I – Vật lí nhiệt; công thức Q = λm). Có 3 tab: 01 · Thực hành thí nghiệm; 02 · Đồ thị & kết quả; 03 · Thiết kế phương án. Đồ họa 2.5D.',
        components: ['Tab 01: kéo – thả dụng cụ trên bàn thí nghiệm; ba ô đọc: Thời gian τ (oát kế), Nhiệt độ t (nhiệt kế), Công suất 𝒫 (oát kế); ô "Hiện tượng"; bảng số liệu.', 'Tab 02: đồ thị nhiệt độ t theo thời gian τ (Hình 5.1), kéo đầu mút để vẽ đường thẳng; bảng kết quả các lần đo.', 'Tab 03: các câu hỏi thiết kế phương án, mỗi câu có gợi ý.'],
        equipment: ['① Nhiệt lượng kế', '② Nhiệt kế', '③ Điện trở nhiệt', '④ Que khuấy', '⑤ Oát kế', '⑥ Nguồn điện', '⑦ Cân', '⑧ Nước đá (và nước lạnh)'],
        steps: [
            'Cân đá, cho đá vào bình nhiệt lượng kế',
            'Đổ ít nước lạnh sao cho điện trở chìm hẳn',
            'Cắm nhiệt kế vào bình',
            'Nối oát kế với nhiệt lượng kế và nguồn',
            'Bật nguồn, khuấy liên tục',
            'Mỗi 2 phút ghi τ, t, 𝒫',
            'Tắt nguồn, chuyển sang tab 02',
        ],
        operation: 'Kéo các viên đá lên cân rồi thả vào nhiệt lượng kế · giữ chuột/ngón tay trên cốc nước để rót · kéo nhiệt kế vào bình · kéo đầu phích cắm vào ổ của oát kế · bấm công tắc nguồn · bấm tay cầm que khuấy để khuấy liên tục · núm nguồn kéo lên/xuống để chỉnh công suất · kéo vào vùng trống để xoay góc nhìn. Ở tab 02, kéo các đầu mút để vẽ hai đường thẳng.',
        controls: [
            'Núm chỉnh nguồn (công suất đặt) từ 8 đến 20 (mặc định 14,25 W; bước 0,25).',
            'Tốc độ mô phỏng: ×1 (thời gian thực), ×10, ×30 (mặc định), ×60, ×120.',
            'Xoay góc nhìn; Độ nghiêng nhìn từ trên xuống.',
            'Ô chọn: "Tự dừng ở mỗi mốc 2 phút để ghi số liệu"; "Cách nhiệt lí tưởng (bỏ qua trao đổi nhiệt với môi trường)"; "Hiện số chú thích dụng cụ".',
            'Nút: Bật nguồn, Tạm dừng, Ghi số liệu, Khuấy (bật/tắt), Bố trí nhanh, Làm lại, Xóa dòng cuối.',
            'Tab 02: "Gợi ý hai đường thẳng", "Xóa đường", ô "Hiện đường thực của mô phỏng (đối chiếu)", "Lưu kết quả lần đo", "Xóa các lần đo".',
        ],
        quantities: ['Thời gian τ (s), nhiệt độ t (°C), công suất 𝒫 (W)', 'Khối lượng nước đá m (kg)', 'Tab 02: τ_M, 𝒫 trung bình, λ đo được (10⁵ J/kg)'],
        readings: 'Ba ô τ, t, 𝒫 hiện trên giao diện (oát kế chỉ có số đo khi đang bật nguồn). Nhấn "Ghi số liệu" mỗi 2 phút để thêm dòng vào bảng (Thời gian τ (s), Nhiệt độ t (°C), Công suất 𝒫 (W)). Khối lượng đá m lấy khi cân đá (hiện "chưa xác định" nếu chưa cân).',
        record: 'Ba tab: 01 · Thực hành thí nghiệm; 02 · Đồ thị & kết quả; 03 · Thiết kế phương án. Yêu cầu (SGK) ở tab 02: Vẽ đồ thị t theo τ; vẽ hai đường thẳng đi gần nhất các điểm (đường nằm ngang và đường dốc lên); điểm M là giao điểm của chúng, đọc τ_M; tính λ = 𝒫̄·τ_M / m. Tab 02 cần ít nhất 2 điểm có nhiệt độ tăng (sau khi đá tan hết) để vẽ đường dốc lên; "Lưu kết quả lần đo" để tính giá trị trung bình và sai số (cần ≥ 2 lần đo).',
        observe: [
            'Chuẩn bị: nước đá và nước lạnh ở 0 °C; nhiệt kế cần chờ vài giây để chỉ đúng 0 °C.',
            'Nước đá đang nóng chảy: dù vẫn được đun, nhiệt độ hỗn hợp giữ nguyên 0 °C; nhiệt lượng do điện trở tỏa ra dùng để làm đá nóng chảy (các viên đá nhỏ dần).',
            'Đá đã tan hết: nhiệt lượng làm tăng nhiệt độ của nước nên t tăng gần như đều theo τ.',
        ],
        expected: [
            'Đồ thị t theo τ gồm đoạn nằm ngang ở 0 °C (đá đang tan) rồi đoạn dốc lên (đá đã tan hết); giao điểm M cho τ_M; λ = 𝒫̄·τ_M / m.',
            'Giá trị đo thường nhỏ hơn giá trị bảng vì môi trường truyền thêm nhiệt vào bình (đá tan nhanh hơn, τ_M nhỏ hơn); ngoài ra còn sai số khi đọc oát kế, nhiệt kế, cân và khi vẽ đường thẳng. Có thể bật "Cách nhiệt lí tưởng" ở tab 01 để so sánh.',
        ],
        tips: [
            'Cần cân đá trước để biết m; nếu bật nguồn khi chưa cân hết các viên đá thì chưa biết m – hãy Làm lại và cân đá trước.',
            'Điện trở phải chìm hoàn toàn trong hỗn hợp trước khi bật nguồn: bật khi chưa chìm sẽ làm hỏng điện trở – hãy đổ thêm nước lạnh.',
            'Cần bật nguồn rồi mới ghi số liệu (oát kế chỉ có số đo khi đang hoạt động).',
            'Nên khuấy liên tục; nếu chưa khuấy thì nhiệt kế phản ứng chậm.',
            'Nếu nhiệt kế chưa về 0 °C (chưa cân bằng) khi bật nguồn thì số đo đầu có thể lệch.',
        ],
        questions: [
            'Từ công thức Q = λm (5.3), cần đo những đại lượng nào để xác định nhiệt nóng chảy riêng của nước đá? (Gợi ý trong mô phỏng: cần đo khối lượng m của nước đá và nhiệt lượng Q làm lượng đá đó nóng chảy hoàn toàn: λ = Q/m.)',
            'Nhiệt lượng làm các viên nước đá nóng chảy được lấy từ đâu? (Gợi ý: từ nhiệt lượng do dòng điện chạy qua điện trở trong nhiệt lượng kế tỏa ra.)',
            'Nhiệt lượng nước đá thu được xác định bằng cách nào? (Gợi ý: dùng oát kế đo công suất 𝒫 và thời gian τ_M đến lúc đá tan hết: Q = 𝒫̄·τ_M; lúc đá vừa tan hết nhiệt độ bắt đầu tăng – xác định bằng điểm M trên đồ thị t theo τ.)',
            'Mô tả các bước tiến hành thí nghiệm. (Gợi ý: cho đá đã biết khối lượng m và ít nước lạnh vào bình sao cho điện trở chìm hẳn; cắm nhiệt kế; nối oát kế với bình và nguồn; bật nguồn, khuấy liên tục; cứ 2 phút đọc τ, t, 𝒫 và ghi bảng; tắt nguồn.)',
        ],
        notes: [
            'Giả thiết: hỗn hợp nước – đá ban đầu ở 0 °C, đã cân bằng nhiệt; toàn bộ điện năng của điện trở biến thành nhiệt truyền cho hỗn hợp; khuấy đều thì nhiệt độ đồng nhất. Nhiệt kế chia 0,1 °C, cân chia 0,1 g.',
            'Em đã học: Nhiệt nóng chảy riêng của một chất là nhiệt lượng cần để làm cho 1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy. Đơn vị: J/kg. Công thức: Q = λm. Cách xác định nhiệt nóng chảy riêng của nước đá.',
            'Lưu ý về số liệu: Bảng 5.2 trong SGK ghi m = 0,25 kg, nhưng với 𝒫 ≈ 14,25 W và đá tan hết sau ≈ 600 s thì Q ≈ 8,5·10³ J, ứng với m ≈ 0,025 kg (với 0,25 kg phải đun ≈ 5900 s). Mô phỏng dùng khối lượng đá thực tế cỡ 25 g.',
        ],
    },

    'VL12-B6': {
        source: 'public/simulations/VL12-B6/index.html',
        objective: 'Thực hành đo nhiệt hóa hơi riêng của nước ở nhiệt độ sôi (100 °C) bằng oát kế và cân (L = Q/m). Có 2 tab: 01 · Tiến hành thí nghiệm; 02 · Xử lí số liệu. Đồ họa 2.5D.',
        components: ['Tab 01: bàn thí nghiệm kéo – thả dụng cụ; nhiệt kế đọc nhiệt độ nước; cân hiển thị khối lượng; oát kế; bảng số liệu Bảng 6.2.', 'Tab 02: đồ thị khối lượng m theo thời gian τ, kéo hai điểm P, Q dọc đường thẳng để xác định τ_P, m_P, τ_Q, m_Q; phần "Tính nhiệt hóa hơi riêng" và ước lượng sai số.'],
        equipment: ['Nhiệt lượng kế (cốc bên trái)', 'Cân (đĩa cân, nút TARE)', 'Ấm nước nóng để rót', 'Nắp bình', 'Điện trở (que đỏ)', 'Oát kế (ổ "NGUỒN" và ổ "ĐIỆN TRỞ")', 'Nguồn điện có công tắc', 'Nhiệt kế'],
        steps: [
            'Đặt nhiệt lượng kế lên cân, bấm TARE. (Kéo nhiệt lượng kế lên đĩa cân, rồi bấm nút TARE trên cân hoặc nút "Tare" ở bảng điều khiển để đặt số chỉ về 0.)',
            'Đổ nước nóng vào nhiệt lượng kế, xác định khối lượng nước. (Giữ chuột và kéo ấm nước nóng tới miệng nhiệt lượng kế để rót; số chỉ của cân chính là khối lượng nước, ví dụ khoảng 0,120 kg; thả chuột để dừng rót.)',
            'Tháo nắp bình khỏi nhiệt lượng kế. (Kéo nắp ra để hơi nước thoát ra khi nước sôi.)',
            'Nối oát kế với điện trở và nguồn điện. (Kéo từng phích cắm vào ổ "NGUỒN" và ổ "ĐIỆN TRỞ" của oát kế.)',
            'Đặt dây điện trở chìm hoàn toàn trong nước. (Kéo điện trở, que đỏ, vào nhiệt lượng kế.)',
            'Bật nguồn điện, đun sôi nước. (Bật công tắc trên nguồn hoặc nút "Bật nguồn"; khi nhiệt kế đạt 100 °C nước sôi, khối lượng trên cân bắt đầu giảm đều.)',
            'Ghi τ, P, m sau mỗi 2 phút vào bảng. (Khi nước đã sôi, bấm "Ghi số liệu" lần đầu với τ = 0, rồi ghi tiếp sau mỗi 2 phút: thời gian τ, công suất 𝒫 trên oát kế, khối lượng m trên cân; nên ghi ít nhất 4–8 lần.)',
            'Tắt nguồn điện, rồi sang tab 02 để vẽ đồ thị m–τ và tính nhiệt hóa hơi riêng.',
        ],
        operation: 'Kéo nhiệt lượng kế lên đĩa cân → bấm nút TARE. Giữ và kéo ấm nước nóng tới miệng nhiệt lượng kế để rót nước. Kéo nắp ra. Kéo hai phích cắm vào ổ của oát kế. Kéo điện trở nhúng vào nước. Bật công tắc nguồn, chờ nước sôi rồi bấm Ghi số liệu mỗi 2 phút. Sang tab 02 để xử lí số liệu. Kéo vào khoảng trống của khung mô phỏng để đổi góc nhìn.',
        controls: [
            'Nút: "⚖ Tare (về 0)", "⏻ Bật nguồn", "📝 Ghi số liệu", "⏸ Tạm dừng", "↺ Đặt lại".',
            'Tốc độ thời gian mô phỏng: ×1, ×10, ×30 (mặc định), ×60; ô "Tự dừng ở mỗi mốc 2 phút để ghi số liệu"; thanh "Góc nhìn (nghiêng)" từ 22 đến 50 (mặc định 34).',
            'Tab 02: "📈 Vẽ đường thẳng gần các điểm nhất" và "↔ Đặt lại P, Q".',
        ],
        quantities: ['Nhiệt độ nước (nhiệt kế)', 'Thời gian τ (s)', 'Công suất 𝒫 (W) trên oát kế', 'Khối lượng m (kg) trên cân', 'Tab 02: 𝒫 trung bình, τ_P, τ_Q, m_P, m_Q, Q, L'],
        readings: 'Khi nước đã sôi, bấm "Ghi số liệu" lần đầu (τ = 0), rồi ghi tiếp sau mỗi 2 phút: τ, 𝒫 trên oát kế, m trên cân vào Bảng 6.2. Số chỉ cân làm tròn đến 0,0001 kg.',
        record: 'Ghi ít nhất 3 lần đo (nên 4–8 lần) ở tab 01 để tab 02 vẽ được đồ thị m–τ. Bảng 6.2 – Kết quả đo (từ mô phỏng).',
        observe: [
            'Nước đang nóng lên: có thể tăng tốc độ thời gian; khi nhiệt kế đạt 100 °C, nước sôi và bắt đầu bay hơi.',
            'Khi nước sôi: khối lượng nước trên cân giảm dần vì nước hóa hơi, nhiệt độ vẫn giữ 100 °C.',
        ],
        expected: [
            'L = Q/m; Q do điện trở tỏa ra: Q = 𝒫̄·Δτ (𝒫 đọc trên oát kế, Δτ đo bằng đồng hồ); khối lượng nước hóa hơi bằng độ giảm số chỉ của cân m_P − m_Q.',
            'L = 𝒫̄(τ_Q − τ_P)/(m_P − m_Q). Giá trị tham khảo của L nước ở 100 °C: khoảng 2,26·10⁶ J/kg. Kết quả trình bày dạng L = L̄ ± ΔL.',
        ],
        tips: [
            'Phải đặt nhiệt lượng kế lên cân trước khi rót nước; không rót nước khi đang bật nguồn.',
            'Phải tắt nguồn điện trước khi đặt lại số 0 của cân và trước khi thao tác với dây nối, điện trở hoặc nắp.',
            'Phải nối đủ mạch nguồn → oát kế → điện trở; điện trở phải chìm hoàn toàn trong nước, nếu không không được bật nguồn (nguy hiểm); nếu dây điện trở lộ ra khỏi nước nguồn tự ngắt.',
            'Phải tháo nắp bình trước khi đun để hơi nước thoát ra (không đun kín – nguy hiểm); nhấc điện trở ra trước khi đậy nắp; tháo nắp trước khi nhúng điện trở.',
            'Chỉ ghi số liệu sau khi bật nguồn và nước sôi (nhiệt kế đạt 100 °C); mốc thời gian đã ghi không ghi lại lần nữa.',
            'Tab 02: kéo điểm P và Q xa nhau để sai số nhỏ; nếu hai điểm quá gần nhau mô phỏng yêu cầu kéo ra xa.',
        ],
        notes: [
            'Giả thiết của mô hình: bỏ qua nhiệt dung của bình; nắp, nhiệt kế và điện trở (được giữ bằng giá) không làm thay đổi số chỉ cân; nước sôi ở 100 °C; một phần nhỏ nhiệt tỏa ra môi trường được xử lí nội bộ; công suất dao động nhẹ quanh 15,2 W như số chỉ của oát kế thực. Mỗi dây nối trên hình đại diện cho cặp dây dẫn (2 cực).',
            'Cách ước lượng sai số (giả thiết): Δ𝒫̄ = trung bình các độ lệch của 𝒫 so với 𝒫̄; Δ(τ_Q − τ_P) = 2 s (mỗi lần đọc đồng hồ sai số 1 s); Δ(m_P − m_Q) = 0,0002 kg (mỗi lần đọc cân sai số 0,0001 kg).',
        ],
    },

    // ---- Chỉ nhận diện chủ đề (chưa có hướng dẫn thao tác chi tiết) ----
    'VL12-B14': {
        source: 'public/simulations/VL12-B14/index.html',
        objective: 'Bài 14: Từ trường (đường sức từ 3D). Mô phỏng có bảng điều khiển, phần "Nhiệm vụ khám phá", "Kiến thức cần rút ra" và "Giả thiết của mô hình".',
        notes: 'Chỉ có thông tin về chủ đề của thí nghiệm này. Chưa có dữ liệu về tên nút, bước thao tác hay thông số cụ thể: không được bịa; nếu được hỏi thao tác chi tiết, nói chưa có dữ liệu và trả lời kiến thức chung về từ trường, đường sức từ.',
    },
    'VL12-B16': {
        source: 'public/simulations/VL12-B16/index.html',
        objective: 'Bài 16: Từ thông. Hiện tượng cảm ứng điện từ. Gồm hai phần: (1) từ thông qua khung dây trong từ trường đều (đồ thị Φ theo α, bảng số liệu); (2) nam châm – cuộn dây – điện kế: chiều dòng điện cảm ứng, định luật Lenz (Φ và độ lệch kim điện kế theo thời gian).',
        notes: 'Chỉ có thông tin về chủ đề của thí nghiệm này. Chưa có dữ liệu về tên nút, bước thao tác hay thông số cụ thể: không được bịa; nếu được hỏi thao tác chi tiết, nói chưa có dữ liệu và trả lời kiến thức chung về từ thông, cảm ứng điện từ, định luật Lenz.',
    },
    'VL12-B17': {
        source: 'public/simulations/VL12-B17/index.html',
        objective: 'Bài 17: Máy phát điện xoay chiều. Gồm khung dây MNPQ quay đều quanh trục OO′ trong từ trường đều, đồ thị Φ(t), e(t), i(t), mô hình máy phát điện dạng cắt lớp, nhiệm vụ khám phá (SGK trang 74–75), kiểm chứng công thức E₀ = NBSω bằng nhiều bộ thông số, đọc đồ thị cường độ dòng điện xoay chiều (Hình 17.3).',
        notes: 'Chỉ có thông tin về chủ đề của thí nghiệm này. Chưa có dữ liệu về tên nút, bước thao tác hay thông số cụ thể: không được bịa; nếu được hỏi thao tác chi tiết, nói chưa có dữ liệu và trả lời kiến thức chung về máy phát điện xoay chiều.',
    },
}
