# In ấn, thùng hàng và ký hiệu môi trường

Số liệu in là thông số công bố của từng nhà in, dùng để vẽ nháp. **Nhà in của bạn chốt số cuối cùng.** Xem tháng 1/2027.

Mục lục: [Mức an toàn khi vẽ](#mức-an-toàn-khi-vẽ) · [File gửi nhà in](#file-gửi-nhà-in) · [Chọn kiểu in](#chọn-kiểu-in) · [Duyệt màu](#duyệt-màu) · [Thùng hàng](#thùng-hàng) · [Ký hiệu môi trường](#ký-hiệu-môi-trường)

## Mức an toàn khi vẽ

| Mục | Mức khởi điểm |
|---|---|
| Chữ đậm trên nền sáng | từ 6 pt ([Quad](https://www.quad.com/wp-content/uploads/2023/10/quad-packaging-flexographic-print-specs.pdf), [TC](https://tctranscontinental.com/sites/default/files/Packaging%20-%20Short%20Runs/Short%20Run%20Downloads%20Document-2.pdf)) |
| Chữ trắng khoét trên nền màu | từ 8 đến 10 pt; khoét khỏi một màu mực, không phải bốn |
| Nét mảnh | từ 0.75 pt; nét trắng khoét từ 1.1 pt |
| Tràn lề | khoảng 3.2 mm |
| Cách mép cắt và nếp gấp | từ 2.4 mm |
| Ảnh | 300 dpi ở cỡ thật; chữ và logo giữ vector |
| Chữ đen nhỏ | chỉ 100% đen, không pha bốn màu |

Dấu tiếng Việt là nét nhỏ nhất trên nhãn. Xem bản in thử ở dấu, không chỉ ở thân chữ.

## File gửi nhà in

- [ ] Khuôn bế ở lớp riêng, màu riêng
- [ ] Chữ đã chuyển thành nét, kèm một bản giữ chữ sống
- [ ] Màu thương hiệu giữ dạng màu pha, không tự đổi sang CMYK
- [ ] **Mực trắng là một bản in riêng có tên** trên phim trong, phim kim loại, và nên làm vậy với kraft. Ghi rõ chỗ nào để trong
- [ ] Mã vạch một màu đặc, đúng cỡ trong `nhan-xuat-khau.md`
- [ ] Chữ theo từng nước gom vào **một màu mực**: đổi nước chỉ thay một bản in

## Chọn kiểu in

| Kiểu | Hợp khi |
|---|---|
| Kỹ thuật số | lô nhỏ, nhiều vị, còn hay sửa |
| Flexo | lô vừa đến lớn |
| Ống đồng | lô rất lớn, cần ảnh đẹp nhất |
| Offset | hộp giấy, lô nhỏ đến vừa |

Theo [Esko](https://www.esko.com/en/blog/flexo-vs-other-printing-methods-how-do-they-compare), riêng offset mới xem qua kết quả tìm kiếm. Cách đi ít rủi ro: ra mắt bằng kỹ thuật số, chuyển sang flexo hoặc ống đồng khi chữ trên nhãn đã ổn định. Điểm hòa vốn phải lấy từ báo giá.

## Duyệt màu

1. **PDF trên màn hình:** chỉ duyệt chữ và bố cục, không duyệt màu.
2. **Bản in thử có cam kết màu:** thống nhất mức lệch cho phép bằng số. Mức tham khảo cho bản thử là ΔE00 tối đa 2.5 với màu pha đặc; mức cho máy in chạy thật phải thỏa thuận riêng.
3. **In thử trên đúng phim hoặc giấy thật,** với màu thương hiệu, mực trắng và mã vạch. Xem dưới đèn D50, rồi xem lại dưới đèn siêu thị.

Giữ một mẫu đã ký duyệt cho lần in sau.

## Thùng hàng

- Chừa một ô trơn cho ký mã hiệu người mua yêu cầu: người gửi, xuất xứ, khối lượng, số kiện, kích thước, cảng đến.
- Ký hiệu xếp dỡ theo [ISO 780](https://cdn.standards.iteh.ai/samples/59933/c2869e00e9fc44f798fa6d23b7390de2/ISO-780-2015.pdf): màu đen, cao 100, 150 hoặc 200 mm, tránh đỏ, cam, vàng. Chỉ dùng cái thật sự cần.
- Thùng là thứ người mua sỉ thấy đầu tiên: logo lớn một màu, tên hàng, mã hàng, hướng xếp.

## Ký hiệu môi trường

Gom vào **một ô dễ thay**, đừng khắc vào khuôn hay trục in, vì luật EU sắp đổi.

| Nơi | Tình trạng |
|---|---|
| Pháp | dấu Triman kèm hướng dẫn phân loại; Ủy ban châu Âu đã kiện Pháp về quy định này. Hỏi nhà nhập khẩu |
| Ý | mã vật liệu trên mọi bao bì, hướng dẫn bỏ rác trên bao bì tiêu dùng; được dùng QR hoặc website |
| Toàn EU | một bộ ký hiệu chung, sớm nhất từ 12/8/2028, có thời gian bán hết hàng cũ ([2025/40](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025R0040)) |
