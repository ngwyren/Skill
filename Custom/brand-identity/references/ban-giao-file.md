# Bàn giao file: logo, icon, ảnh sàn, email, token

Thông số xem tháng 1/2027. Nền tảng đổi thường xuyên, nên mở lại link trước khi xuất file chính thức. Dòng ghi *(khuyên)* là lời khuyên nghề, không phải quy định.

Mục lục: [Bộ file](#bộ-file) · [Icon](#icon) · [Mạng xã hội và sàn](#mạng-xã-hội-và-sàn) · [Logo trong email](#logo-trong-email) · [Token màu cho web và AI](#token-màu-cho-web-và-ai) · [Quyền dùng font](#quyền-dùng-font)

## Bộ file

*(khuyên)*

| Thư mục | Bên trong |
|---|---|
| `01-goc` | vector sửa được, chữ còn sống; ghi tên font, phiên bản, giấy phép |
| `02-in` | PDF đã chuyển chữ thành nét: màu pha, CMYK, đen một màu, trắng trên nền tối |
| `03-man-hinh` | SVG đã chuyển nét; PNG 400, 1000, 2000 px, nền trong và nền đặc |
| `04-icon` | icon theo lớp, icon web, favicon |
| `05-email-mxh` | avatar vuông, ảnh bìa, logo chữ ký email |
| `README` | file nào cho việc nào, cỡ nhỏ nhất, người liên hệ |

Đặt tên không dấu: `thuonghieu_kieu_mau_nen_co`, ví dụ `sunrise_symbol_white_ondark_400.png`. Số phiên bản nằm ở tên thư mục, không dùng chữ "final".

## Icon

**Một bản gốc cho mọi nơi:** đặt dấu hiệu gọn trong hình tròn ở giữa, đường kính khoảng 61% bề ngang. Mức này tính từ quy định chặt nhất (Android 66/108) nên cũng lọt vùng an toàn của web (80%).

| Nơi dùng | Yêu cầu |
|---|---|
| [iPhone, iPad, Mac](https://developer.apple.com/design/human-interface-guidelines/app-icons) | 1024×1024 px, vuông, không tự bo góc; lớp nền và lớp hình tách riêng. Có sáu kiểu hiển thị (thường, tối, trong suốt, nhuộm màu), hệ thống tự tạo kiểu nào thiếu. Để hệ thống thêm bóng kính, đừng vẽ sẵn |
| [Android](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive) | lớp 108×108 dp, logo 48 đến 66 dp, thêm một lớp đơn sắc |
| [Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) | 512×512 px, vuông kín, không bóng, không bo góc |
| [Favicon trên Google](https://developers.google.com/search/docs/appearance/favicon-in-search) | vuông, nên trên 48 px, địa chỉ file cố định. Danh sách định dạng Google nêu **không có SVG**: luôn có bản PNG hoặc ICO, SVG chỉ là bản thêm |

Favicon phải nhìn rõ trên cả thẻ trình duyệt sáng và tối ngay ở màu mặc định, vì SVG tự đổi màu chưa chạy ổn trên mọi trình duyệt.

## Mạng xã hội và sàn

| Nơi | Cỡ | Bẫy hay gặp |
|---|---|---|
| [Trang Facebook](https://www.facebook.com/help/125379114252045) | avatar 320×320, bìa 851×315 | avatar bị cắt tròn và che góc trái ảnh bìa |
| [Trang LinkedIn](https://www.linkedin.com/help/linkedin/answer/a563309) | logo 400×400, bìa 1512×256 | logo nền trong được đặt lên nền trắng, nên logo trắng biến mất |
| [YouTube](https://support.google.com/youtube/answer/10456525) | bìa từ 2048×1152, chữ và logo nằm trong 1235×338 ở giữa | TV hiện cả ảnh, điện thoại chỉ hiện phần giữa |
| [Ảnh chính Amazon Mỹ](https://sellercentral.amazon.com/help/hub/reference/external/G1881) | nền trắng tuyệt đối, hàng chiếm khoảng 85% khung, nên từ 1000 px | sai quy định có thể bị ẩn khỏi tìm kiếm; không đưa hộp đựng vào trừ khi nó là phần quan trọng của hàng (hàng đóng gói: xem quy định riêng của ngành); người do AI tạo phải gắn thẻ |
| [Shopee Mall Singapore](https://seller.shopee.sg/edu/article/34) | từ 500×500, hàng từ 60%, logo góc trên trái tối đa 10% | cho logo trên ảnh, ngược với Amazon |
| [Alibaba.com](https://supplier.alibaba.com/trade/domestic/PX002DRDT.htm) | từ 1000×1000, nền trắng, tránh viền và dấu chìm | là lời khuyên, không phải quy định |

Muốn vào Amazon Brand Registry thì tên phải in thẳng lên bao bì, tem dán không được tính (`b2b-xuat-khau.md`).

Vì các sàn trái ngược nhau, chụp một bộ ảnh gốc sạch rồi xuất riêng cho từng sàn. Chưa tìm được quy định chính thức của Shopee Việt Nam: xem trong Kênh Người Bán.

## Logo trong email

- **Chữ ký email** *(khuyên)*: logo có nền đặc hoặc viền mảnh riêng, tên và số điện thoại để chữ thật. Thử trên Gmail và Outlook, cả giao diện sáng và tối.
- **Logo cạnh tên người gửi (BIMI):** công ty nhỏ nên làm DMARC trước, vì nó chống giả mạo ngay; BIMI để sau *(khuyên)*.
- Nếu làm BIMI: [Gmail đòi](https://knowledge.workspace.google.com/admin/security/set-up-bimi) DMARC ở mức quarantine hoặc reject với `pct` 100, kèm chứng chỉ. Loại VMC cần nhãn hiệu đã đăng ký; loại CMC thì không. CMC theo diện "đã dùng từ trước" đòi logo đã hiện trên chính tên miền của bạn ít nhất 12 tháng, chứng minh bằng archive.org ([quy định v1.8](https://bimigroup.org/resources/VMC_Requirements_latest.pdf)). Vì vậy, đưa logo mới lên website ngay ngày ra mắt và kiểm tra archive.org đã lưu lại.
- Chứng chỉ gắn với đúng file SVG đó: đổi logo là phải làm [chứng chỉ mới](https://bimigroup.org/how-to-update-your-bimi-logo/).

## Token màu cho web và AI

Khi có website, app hoặc dùng AI làm nội dung, giao thêm `brand.tokens.json` theo [định dạng Design Tokens 2025.10](https://www.designtokens.org/TR/2025.10/format/) (bản ổn định; trang "drafts" thì chưa dùng được). Chia hai tầng *(khuyên)*:

- **màu gốc:** `green.700`
- **vai trò:** `action.background`, trỏ về màu gốc

Người làm và AI chỉ gọi tên vai trò. Lần đổi màu sau chỉ sửa một chỗ.

## Quyền dùng font

| Việc | Font giấy phép mở (OFL) | Font thương mại |
|---|---|---|
| Logo, bao bì, biển | được, không cần xin | thường là quyền "desktop"; đọc xem có chữ "logo", "packaging" |
| Website | được | quyền riêng, hay tính theo lượt xem |
| App | được, kèm văn bản giấy phép | quyền riêng |
| Sửa font | được, nhưng có thể phải đổi tên font | phải hỏi |

Nguồn: [OFL FAQ](https://openfontlicense.org/ofl-faq/), ví dụ thương mại: [Klim](https://klim.co.nz/licences/). Logo gõ bằng font miễn phí là hợp pháp nhưng ai cũng gõ lại được, nên vẽ lại ít nhất một nét *(khuyên)*.
