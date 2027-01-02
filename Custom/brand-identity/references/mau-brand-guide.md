# Mẫu brand guide

Brand guide tốt trả lời câu hỏi của người đang phải làm một việc cụ thể trong 10 phút. Viết ngắn, có ví dụ, sửa được sau này. Con số tham khảo lấy từ hơn 20 brand guide công khai, xem ngày 2/1/2027; danh sách nguồn ở `nguon-va-vi-du.md`.

Mục lục: [Viết quy tắc đủ rõ](#viết-quy-tắc-đủ-rõ-cho-cả-người-lẫn-ai) · [Con số để bắt đầu](#con-số-để-bắt-đầu) · [Khung nội dung](#khung-nội-dung) · [Bản một trang](#bản-một-trang-cho-đối-tác-và-báo-chí) · [Giao công cụ](#giao-công-cụ-không-chỉ-giao-tài-liệu) · [Bản cho AI](#bản-cho-ai) · [Soát trước khi giao](#soát-trước-khi-giao)

## Viết quy tắc đủ rõ cho cả người lẫn AI

Con người đoán được ý của câu "dùng màu nhấn tiết chế". AI và nhà in thì không, và mỗi bên đoán một kiểu. Chỗ nào bỏ trống, kiểu mặc định của người làm sẽ lấp vào, rồi sai lệch cộng dồn.

| Mơ hồ | Rõ |
|---|---|
| Dùng màu cam tiết chế | Cam chỉ dùng cho nút bấm và giá. Tối đa một chỗ mỗi trang. Không làm nền, không làm chữ nội dung |
| Chừa khoảng trống quanh logo | Khoảng trống mỗi bên bằng chiều cao chữ cái đầu của logo |
| Giọng thân thiện | Email khách quen: xưng "tôi", gọi "anh/chị" kèm tên. Câu dưới 20 từ. Không dấu chấm than trong báo giá |
| Chú ý tương phản | Liệt kê sẵn cặp chữ/nền được dùng, kèm tỉ số |

Mỗi quy tắc nên trả lời: dùng ở đâu, bao nhiêu, khi nào không dùng, vì sao.

Nhưng đừng biến mọi thứ thành "luôn luôn" và "không bao giờ", vì mọi thiết kế sẽ giống hệt nhau. Chia làm hai loại:

- **Khóa:** logo, màu chính, font, tên gọi.
- **Mở:** bố cục, ảnh, cách đặt tiêu đề. Cho giới hạn và ví dụ thay vì đáp án.

Đặt cặp đúng và sai cạnh nhau ngay tại mục liên quan, đừng dồn hết lỗi về cuối.

## Con số để bắt đầu

Đây là điểm khởi đầu để thử, không phải chuẩn bắt buộc:

| Mục | Hay gặp trong guide thật | Dùng thế nào |
|---|---|---|
| Khoảng trống logo | bằng chiều cao logo hoặc biểu tượng (khoảng rộng: từ nửa chữ thường đến trọn logo) | đo bằng **một phần của chính logo** và gọi tên phần đó, không dùng số mm cố định |
| Logo nhỏ nhất | cao 20 px trên màn hình, khoảng 4 mm khi in | luôn ghi **đo cạnh nào**. Tự in thử rồi chốt số của mình; logo có hình nhiều chi tiết thường cần lớn hơn. Chưa xem được file logo thì ghi số là (giả định, chờ in thử) |
| Nhỏ hơn mức đó | viết tên bằng chữ, hoặc dùng bản rút gọn | phần lớn guide quên mục này |
| Logo so với khổ | 1/4 bề ngang; 1/2 khi là nhân vật chính, 1/6 đến 1/8 ở chỗ hẹp | một quy tắc dùng được từ tem đến biển |
| Lề | 4 đến 6% cạnh ngắn | tính theo phần trăm thì đổi khổ không phải nghĩ lại |
| Cỡ chữ | tiêu đề X, phụ đề X/2, nội dung X/3 | chốt chữ **nội dung** trước rồi tính ngược lên. Bài đăng rộng 1080 px xem trên điện thoại nhỏ đi khoảng ba lần, nên nội dung từ 32 px *(khuyên)* |
| Cỡ chữ theo tầm nhìn | 6 pt cầm tay, 12 pt ở 0,5–1 m, 24 pt ở 1–2 m, 48 pt ở 2–4 m ([IBM](https://www.ibm.com/design/language/2x-grid/)) | mức nhỏ nhất; gian hội chợ dùng bảng trong `b2b-xuat-khau.md` |

**Đừng chép khoảng cách dòng 80 đến 110% của guide nước ngoài cho tiếng Việt:** dấu sẽ chạm nhau. Giữ mức trong `he-thong-nhan-dien.md`.

Màu nhận diện mạnh thường không đủ tương phản để làm chữ nội dung trên nền trắng. Giao cho nó việc khác (mảng lớn, nút, hình) thay vì làm nhạt nó đi.

## Khung nội dung

Mục nào không có gì để nói thì bỏ. Phần chưa xong ghi "chưa có", đừng điền cho đầy.

**Dưới 20 người:** giữ mục 0, 2 đến 6, 9 và 10, tối đa ba trang *(khuyên)*. Có nhiều dòng hàng thì thêm một bảng: tên dòng, màu phân biệt, cách viết tên, thứ không đổi giữa các dòng.

```markdown
# [Tên thương hiệu] - Brand guide
Phiên bản, ngày, người chịu trách nhiệm, bản chuẩn nằm ở: [link]

## 0. Năm điều cần biết
Một trang cho người không đọc hết: viết tên thế nào, lấy logo ở đâu, màu chính,
font, một câu giới thiệu.

## 1. Ý tưởng
Một câu ý tưởng lõi. Ba dòng giải thích: đúng vì sao, quan trọng với ai, khác ai.
| Ý tưởng thấy ở | Logo | Màu | Chữ | Ảnh | Giọng |
(không viết được ô nào thì ý chưa dẫn dắt phần đó)

## 2. Giọng văn
5 dòng ba cột: quá rụt rè / đúng giọng / quá đà. Ba điều "giọng ta không phải".
Xưng hô theo kênh. Nói với người mua sỉ khác gì nói với người ăn.
Bảng thay từ. Cách viết tên công ty và sản phẩm.
Số, đơn vị, tiền, ngày: 1.000 hay 1,000; kg; USD 1,200; 02 Jan 2027.
Câu giới thiệu công ty: 1 câu, 1 đoạn, và bản 80 ký tự cho hồ sơ mạng xã hội.

## 3. Logo
| Tình huống | Bản logo | File |     (có dòng "nếu chưa rõ thì dùng...")
Khoảng trống, cỡ nhỏ nhất (mm và px, đo cạnh nào), nhỏ hơn thì làm gì.
Nền được phép. Bản một màu cho thùng carton, in phun, tem nhiệt. Ba lỗi hay gặp, có hình.

## 4. Màu
| Tên | HEX | RGB | In giấy bóng | In giấy không tráng | Việc của màu | Không dùng cho |
Cặp chữ/nền được phép. Tỉ lệ giữa các màu.

## 5. Chữ
Font thương hiệu (ấn phẩm) và font có sẵn trên mọi máy (thư, báo giá).
Font thay thế ghi theo phần mềm: Office, Google, email, chữ Trung, Thái...
Bảng cỡ chữ và khoảng cách dòng theo vai. Giấy phép.

## 6. Hình ảnh
Ánh sáng, góc, bối cảnh, điều cấm. Chia phần: bao nhiêu sản phẩm, món ăn, người, xưởng.
Xin phép người trong ảnh; trẻ em cần người giám hộ. Quy tắc hình AI.
6 ảnh đúng, 3 ảnh sai.

## 7. Ba mức âm lượng
Nhỏ, vừa, lớn: mỗi mức một ví dụ, gắn với kênh (chứng từ, web, hội chợ).

## 8. Đứng cạnh logo khác
Ai dẫn dắt, ai đứng trước, khoảng cách, khung ngang và dọc. Logo chứng nhận.

## 9. Ứng dụng
Mẫu có sẵn cho việc làm hằng ngày: chữ ký email, báo giá, spec sheet, slide, bài đăng, nhãn.

## 10. Ai được dùng, hỏi ai
Việc làm không cần hỏi. Việc phải duyệt, duyệt trong mấy ngày, email nào.
Bao bì cũ dùng đến khi nào.

## 11. Bảng kiểm trước khi gửi
5 câu có/không.

## Nhật ký thay đổi
```

Trong bảng màu, để trống cột in và ghi "chờ in thử" nếu chưa có. Không điền số đổi bằng công thức như thể đã kiểm tra.

Công ty nhỏ cần bản ngắn cộng file mẫu, không cần 15 màu hay 89 trang. Bộ gần nhất với cỡ này mà vẫn đủ: [Norsk helsenett](https://brandpad.io/norsk-helsenett/), một trang web có sẵn mẫu Word và PowerPoint.

**Nhãn và bao bì** là chỗ các guide công khai đã đọc hầu như bỏ trống: logo cạnh mã vạch và dấu chứng nhận, nhiều thứ tiếng trên một mặt, in một màu lên thùng, cách duyệt mẫu in. Công ty bán hàng đóng gói cần tự viết phần này, theo `bao-bi.md` và `in-an.md`.

## Bản một trang cho đối tác và báo chí

Tên viết đúng và sai, logo chính và bản rút gọn, khoảng trống, cỡ nhỏ nhất, nền được phép, 5 lỗi có hình, được và không được làm gì, nút tải SVG và PNG, email xin phép, ngày cập nhật. Với nhà phân phối thì dùng mẫu trong `b2b-xuat-khau.md`.

Lấy nó từ **cùng một nguồn** với bản đầy đủ. Hai bản viết riêng sẽ lệch nhau: [trang web của Mastercard Foundation](https://mastercardfdn.org/en/mastercard-foundation-brand-guidelines/) ghi logo nhỏ nhất 12,7 mm, bản PDF của chính họ ghi 8,9 mm, và người dùng không biết theo bên nào.

## Giao công cụ, không chỉ giao tài liệu

Nếu một việc phải làm lại mỗi tuần, khuôn mẫu khóa sẵn phần quan trọng sẽ hiệu quả hơn mười trang hướng dẫn. Người ta không mở hướng dẫn ra đọc, nhưng họ mở file mẫu.

1. Hỏi người sẽ dùng: họ làm gì nhiều nhất, bằng phần mềm nào?
2. Làm mẫu bằng đúng phần mềm đó (Word, Excel, Canva, Google Slides), không bắt họ học phần mềm mới.
3. Chỉ mở những lựa chọn cho ra kết quả đúng.
4. Cho một người không biết thiết kế dùng thử. Chỗ họ dừng lại hỏi là chỗ phải sửa.

## Bản cho AI

Nếu người dùng làm nội dung bằng AI, xuất thêm một file `brand.md` ngắn. Ví dụ thật, công khai: [design.md của Vercel](https://vercel.com/design.md).

```markdown
# [Tên] - brand.md, phiên bản, ngày
Khi quy tắc xung đột, ưu tiên: luật và thông tin bắt buộc > đọc được > quy tắc khóa > thẩm mỹ.
Hỏi người trước khi: đổi lời hứa, thêm chứng nhận, ghép logo đối tác, làm bao bì.

Logo: chỉ lấy từ các link này, không vẽ lại, không gõ chữ thay logo.
  nền sáng: [link SVG]   nền tối: [link SVG]   một màu: [link]
Màu: [HEX + việc + không dùng cho]. Cặp chữ/nền: [...]
Font: [...], thay thế: [...]
Khổ hay dùng: [1080×1350: lề, cỡ tiêu đề, cỡ logo] [slide 16:9: ...] [A4: ...]
Giọng: [5 dòng ba cột]. Xưng hô theo kênh: [...]
Lời hứa được nói: [danh sách]. Ngoài danh sách: không viết.
Thói quen phải bỏ: [chuyển màu tím xanh, emoji đầu dòng, "nâng tầm", icon trang trí...]
Trước khi giao: xem ở cỡ thật và cỡ thu nhỏ; che logo đi còn nhận ra không?
```

Nhắc "chỉ lấy logo từ link này" vì AI hay lấy bản logo phổ biến trên mạng, hoặc tự vẽ một bản gần giống.

## Soát trước khi giao

Mấy lỗi này có thật trong guide đã phát hành của các hãng lớn nhỏ:

- [ ] HEX và RGB của từng màu là **cùng một màu** (máy tính kiểm được).
- [ ] Không sót chữ của khách hàng hay dự án khác.
- [ ] Bản web, bản PDF, bản một trang và `brand.md` có cùng con số.
- [ ] Chỉ một bản được ghi là bản chuẩn.
- [ ] Mọi link tải logo mở được, đúng bản.
- [ ] Một người ngoài làm được một việc thật (bài đăng, báo giá) mà không phải hỏi.
