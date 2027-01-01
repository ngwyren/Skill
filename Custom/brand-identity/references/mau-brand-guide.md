# Mẫu brand guide

Brand guide tốt trả lời câu hỏi của người đang phải làm một việc cụ thể trong 10 phút. Viết ngắn, có ví dụ, sửa được sau này.

## Viết quy tắc đủ rõ cho cả người lẫn AI

Con người đoán được ý của câu "dùng màu nhấn tiết chế". AI và nhà in thì không, và mỗi bên đoán một kiểu. Chỗ nào bỏ trống, kiểu mặc định của người làm sẽ lấp vào, rồi sai lệch cộng dồn.

| Mơ hồ | Rõ |
|---|---|
| Dùng màu cam tiết chế | Cam chỉ dùng cho nút bấm và giá. Tối đa một chỗ mỗi trang. Không làm nền, không làm chữ nội dung |
| Chừa khoảng trống quanh logo | Khoảng trống mỗi bên bằng chiều cao chữ cái đầu của logo |
| Giọng thân thiện | Xưng "chúng tôi", gọi "anh/chị". Câu dưới 20 từ. Không dấu chấm than trong email báo giá |

Mỗi quy tắc nên trả lời: dùng ở đâu, bao nhiêu, khi nào không dùng, vì sao.

Nhưng đừng biến mọi thứ thành "luôn luôn" và "không bao giờ", vì mọi thiết kế sẽ giống hệt nhau. Chia làm hai loại:

- **Khóa:** logo, màu chính, font, tên gọi.
- **Mở:** bố cục, ảnh, cách đặt tiêu đề. Cho giới hạn và ví dụ thay vì đáp án.

## Khung nội dung

```markdown
# [Tên thương hiệu] - Brand guide
Phiên bản, ngày, người chịu trách nhiệm

## 1. Ý tưởng
Một câu ý tưởng lõi. Ba dòng giải thích: đúng vì sao, quan trọng với ai, khác ai.

## 2. Logo
Bản chính, bản rút gọn, khi nào dùng bản nào. Khoảng trống, cỡ nhỏ nhất (mm và px).
Bốn nền được phép. Ba lỗi hay gặp, có hình.
File: [đường dẫn đến SVG, PNG, PDF]

## 3. Màu
| Tên | HEX | RGB | Pantone hoặc CMYK đã in thử | Việc của màu | Tỉ lệ |
Cặp chữ/nền được phép.

## 4. Chữ
Font tiêu đề, font nội dung, font dự phòng (Office, email, ngôn ngữ khác). Bảng cỡ chữ. Giấy phép.

## 5. Hình ảnh
Ánh sáng, khoảng cách, bối cảnh, điều cấm. 6 ảnh đúng, 3 ảnh sai.

## 6. Giọng văn
5 cặp "viết thế này / không viết thế này". Câu giới thiệu công ty dài 1 câu, 1 đoạn.
Từ luôn dùng, từ tránh, cách viết tên công ty và sản phẩm.

## 7. Ba mức âm lượng
Nhỏ, vừa, lớn: mỗi mức một ví dụ.

## 8. Ứng dụng
Mẫu có sẵn cho việc làm hằng ngày: chữ ký email, báo giá, slide, bài đăng, nhãn.

## 9. Bảng kiểm trước khi gửi
5 câu có/không.
```

Trong bảng màu, để trống cột Pantone/CMYK và ghi "chờ in thử" nếu chưa có. Không điền số đổi bằng công thức như thể đã kiểm tra.

## Giao công cụ, không chỉ giao tài liệu

Nếu một việc phải làm lại mỗi tuần, khuôn mẫu khóa sẵn phần quan trọng sẽ hiệu quả hơn mười trang hướng dẫn. Người ta không mở hướng dẫn ra đọc, nhưng họ mở file mẫu.

1. Hỏi người sẽ dùng: họ làm gì nhiều nhất, bằng phần mềm nào?
2. Làm mẫu bằng đúng phần mềm đó (Word, Excel, Canva, Google Slides), không bắt họ học phần mềm mới.
3. Chỉ mở những lựa chọn cho ra kết quả đúng.
4. Cho một người không biết thiết kế dùng thử. Chỗ họ dừng lại hỏi là chỗ phải sửa.

## Bản cho AI

Nếu người dùng làm nội dung bằng AI, xuất thêm một file `brand.md` ngắn: mã màu, font, tên gọi, quy tắc khóa, cặp câu giọng văn và đường dẫn đến file logo gốc. Ghi rõ "chỉ lấy logo từ đường dẫn này", vì AI hay lấy bản logo phổ biến trên mạng thay vì bản đúng.
