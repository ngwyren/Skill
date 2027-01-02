# Ảnh, hình AI, minh họa, chuyển động và âm thanh

Dùng khi viết brief chụp ảnh, định tạo hình bằng AI, dựng bộ icon, làm video hoặc chọn nhạc cho thương hiệu. Nguồn xem ngày 2/1/2027. Chỗ ghi *(khuyên)* là kinh nghiệm nghề, không có nguồn riêng.

Mục lục: [Hình AI được dùng đến đâu](#hình-ai-được-dùng-đến-đâu) · [Luật và sàn về hình AI](#luật-và-sàn-về-hình-ai) · [Giữ hình AI đồng nhất](#giữ-hình-ai-đồng-nhất) · [Ảnh chụp](#ảnh-chụp) · [Icon và minh họa](#icon-và-minh-họa) · [Chuyển động](#chuyển-động) · [Âm thanh](#âm-thanh) · [Màu, hình và vị](#màu-hình-và-vị) · [Chưa chắc](#chưa-chắc)

## Hình AI được dùng đến đâu

| Định làm | Được không |
|---|---|
| AI vẽ chính sản phẩm, trên bao bì hoặc quảng cáo | Không. Chụp thật |
| Sản phẩm chụp thật, nền AI | Được, nếu nền không làm hiểu sai về hàng |
| AI giả xưởng, vùng trồng, nông dân, nhân viên | Không: gây hiểu sai về nguồn gốc |
| Người AI trông như thật | Tránh. Bắt buộc phải dùng thì dán nhãn |
| Tranh vẽ nhìn là biết minh họa, kể cả tranh người nông dân | Được, nếu không gắn tên hay lời kể như người thật |
| Chỉnh sáng, màu, khử nhiễu, nới nền | Được, thường không cần nhãn |

Ảnh chụp thật thì nên nói ra: trong một [nghiên cứu 2024](https://doi.org/10.1016/j.foodqual.2024.105149) (mới đọc tóm tắt), ghi "ảnh thật" làm món hấp dẫn hơn.

## Luật và sàn về hình AI

| Nơi | Quy định | Từ |
|---|---|---|
| **EU** | Hình AI giống thật mà gây hiểu sai ("deepfake") phải có nhãn nhìn thấy ngay. [Hướng dẫn của Ủy ban, 5/11/2026](https://ec.europa.eu/newsroom/dae/redirection/document/131215) nêu đích danh ảnh AI của **sản phẩm trên quảng cáo hoặc bao bì** làm hàng trông khác hoặc hấp dẫn hơn thật. Áp dụng cả với công ty ngoài EU nếu hình dùng trong EU | 2/8/2026 |
| **Việt Nam** | Gắn nhãn khi giả người thật hoặc tái hiện sự kiện thật; thông báo khi dễ gây nhầm về sự kiện, nhân vật. Chỉnh sửa kỹ thuật được miễn ([Nghị định 142/2026, Điều 18](https://lsvn.vn/thong-bao-va-gan-nhan-nhan-biet-noi-dung-do-ai-tao-ra-the-nao-a172678.html)) | 1/5/2026 |
| **New York** | Quảng cáo có người do AI tạo phải nói rõ ([S8420-A](https://legislation.nysenate.gov/pdf/bills/2025/S8420A)) | 6/2026 |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881) | Người do AI tạo: thêm từ khóa `contains-synthetic-performer` vào trường `dc:subject` (XMP) trước khi tải lên | |
| [Google Ads](https://support.google.com/google-ads/answer/17140115?hl=en) | Tự khai từng ảnh, video; ở Việt Nam và EU nhãn hiện ngay trên quảng cáo | |
| [TikTok](https://www.tiktok.com/support/faq_detail?id=7636670084747893268), [Meta](https://www.meta.com/help/artificial-intelligence/355108217670024/), [YouTube](https://support.google.com/youtube/answer/14328491) | Khai hình, video AI trông như thật. Chỉnh màu, đổi cỡ thì không cần | |

Hướng dẫn EU không ràng buộc và không đòi sửa bao bì đã in. Nhãn đặt trong hình, chỗ không bị che; dấu ẩn trong file không thay được nhãn.

## Giữ hình AI đồng nhất

1. **Bộ tham chiếu cố định:** 6 đến 10 ảnh của chính mình, cùng ánh sáng và bề mặt.
2. **Một đoạn mô tả phong cách**, dán nguyên văn mỗi lần; chỉ đổi dòng chủ thể.
3. **Đừng trông vào seed.** Midjourney nói rõ seed không giữ được phong cách ([tài liệu](https://docs.midjourney.com/hc/en-us/articles/32604356340877-Seeds)).
4. **Ghép lớp:** sản phẩm, nhãn, logo và chữ lấy từ file thật, đặt lên nền AI.
5. **Lưu hồ sơ:** công cụ, phiên bản, câu lệnh, ảnh tham chiếu, người duyệt, ngày. Cần khi bị hỏi về nhãn hoặc bản quyền.

```text
PHONG CÁCH (khóa): ánh sáng [mềm, từ trái phía sau, khoảng 45°]; bóng [dài, mép mềm];
mặt bàn [gỗ sáng, mờ]; màu nền [HEX]; góc [ngang / 45° / trên xuống];
độ nét [toàn bộ / mờ sau]; không có [khói giả, giọt nước, chữ, tay người].
CHỦ THỂ (đổi): ...
```

**Kiểm bằng mắt, sai một mục là loại:** số miếng và kích cỡ đúng như gói thật; nguyên liệu trong hình có trong bảng thành phần (hàng là nguyên liệu nấu ăn thì được chụp món hoàn chỉnh, kèm dòng "gợi ý cách dùng" bằng tiếng nước bán); chữ và logo đúng từng nét; bóng đổ cùng hướng; tay, đũa, bát hợp lý; không có dấu chứng nhận lạ.

## Ảnh chụp

Viết được thành số hoặc có/không thì mới là quy tắc:

| Mơ hồ | Kiểm được |
|---|---|
| sáng, tự nhiên | một nguồn sáng mềm bên trái phía sau; chỗ sáng nhất trên món vẫn còn chi tiết |
| góc đẹp | ba góc: 0°, 45°, 90° |
| sản phẩm nổi bật | hàng chiếm 50 đến 70% khung; thấy ít nhất 80% món |
| ít đạo cụ | tối đa hai, không che hàng, chỉ nguyên liệu có thật trong món |

Nền tảng giao món viết quy tắc ảnh rõ hơn phần lớn brand guide, nên mượn cách viết của họ ([DoorDash](https://help.doordash.com/en-us/merchants/article/common-photo-issues-explained)). Các hãng lớn chọn trái nhau: [IBM](https://www.ibm.com/design/language/photography/tips-and-techniques/) nét toàn khung, [GitLab](https://design.gitlab.com/brand-design/photography) mờ nền. Giá trị nằm ở việc chọn một và giữ.

**Brief:**

```text
Mục đích, nơi dùng:            Tỉ lệ cần: 1:1, 4:5, 9:16, 16:9
Ý tưởng lõi mà ảnh phải cho thấy:
Ánh sáng: hướng __ / mềm hay gắt __ / nhiệt độ màu __ K (khóa cả ngày)
Góc: 0° / 45° / 90°     Ống kính: 50–100 mm quy đổi
Mặt bàn: __   Nền: __ (HEX)   Đạo cụ cho phép: __   Cấm: __
Người: không / chỉ tay / nhân viên thật, đã ký đồng ý
Khoảng trống cho chữ: bên __, __% khung
Món: nấu theo hướng dẫn trên bao, số miếng = một khẩu phần ghi trên nhãn
Giao: RAW + TIFF/JPEG. Quyền dùng: nước, kênh, thời hạn
```

**Một ngày chụp cho khoảng 3 sản phẩm** *(khuyên)*, nền trắng trước, món nóng sau, người cuối cùng; chừa lề để cắt được cả ngang lẫn dọc:

| Cảnh | Góc | Dùng cho |
|---|---|---|
| Thẻ màu, ảnh mẫu để khóa sáng | | chuẩn cả ngày |
| Mặt trước, mặt sau, nghiêng trên nền trắng | 0° | sàn, catalogue |
| Hàng bỏ ra khỏi bao, cạnh vật quen để thấy cỡ | 45° | sàn, chào hàng |
| Món hoàn chỉnh, mỗi sản phẩm hai góc | 45°, 90° | web, bao bì |
| Cận kết cấu, mặt cắt | cận | web, mạng xã hội |
| Cả dòng hàng; thùng hàng | 0° | hội chợ, nhà nhập khẩu |
| Người làm thật, clip dọc 5 đến 10 giây | ngang mắt | mạng xã hội, giới thiệu |

**Thử:** xếp 9 ảnh thành lưới, che logo. Người lạ có nói được đây là một hãng không? Ảnh nào nổi lên sai thì bỏ.

## Icon và minh họa

- **Icon:** lấy một bộ mở (ví dụ [Material Symbols](https://developers.google.com/fonts/docs/material_symbols)), khóa một kiểu và một độ đậm. Chỉ tự vẽ 5 đến 8 icon riêng của nghề, trên cùng lưới, cùng nét. Mốc tham khảo: [IBM](https://www.ibm.com/design/language/iconography/ui-icons/design/) dùng lưới 32 px, nét 2 px, nhìn thẳng. Ghi chữ cạnh icon.
- **Minh họa:** khóa một góc nhìn, hai độ dày nét, một bán kính góc, 4 màu và 10 đến 15 chi tiết ghép lại được (bát, đũa, lá, lửa, tay). Đạt khi người thứ hai ghép được hình mới mà không hỏi *(khuyên)*.

## Chuyển động

| Việc | Thời lượng | Đường cong |
|---|---|---|
| Nút, phản hồi nhỏ | 70 đến 150 ms | |
| Mở rộng, thông báo | 240 đến 400 ms | |
| Đi vào | | `cubic-bezier(0, 0, 0.3, 1)` |
| Đi ra | | `cubic-bezier(0.4, 0.14, 1, 1)` |
| Đang ở trên màn hình rồi đổi | | `cubic-bezier(0.4, 0.14, 0.3, 1)` |

Mốc lấy từ [IBM Carbon](https://carbondesignsystem.com/elements/motion/overview/), kiểu biểu cảm. Chọn đường cong sâu hơn thì dùng skill `motion-curves`.

- **Logo động** *(khuyên, không có chuẩn chính thức)*: 0.6 đến 1.2 giây ở đầu video, tối đa 2 giây ở cuối, kèm bản tĩnh.
- **Video ngắn:** mở bằng món hoặc tình huống có bao bì trong khung, không mở bằng logo trống. TikTok khuyên nêu ý chính trong [3 giây đầu](https://ads.tiktok.com/help/article/creative-best-practices); Google kiểm tra logo có rõ trong [5 giây đầu](https://support.google.com/google-ads/answer/13812351?hl=en).
- **An toàn:** không quá [3 lần chớp trong một giây](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html), nhất là đỏ đậm. Trên web, tôn trọng `prefers-reduced-motion`, và thứ tự chạy quá 5 giây phải dừng được.

## Âm thanh

**Nhạc cho tài khoản công ty.** Đây là lỗi hay gặp nhất:

- [TikTok](https://ads.tiktok.com/help/article/commercial-music-library): doanh nghiệp không được dùng thư viện nhạc chung, kể cả bài đăng thường. Chỉ dùng Commercial Music Library. Bài đang hot dùng được khi có trong đó, hoặc khi mua quyền riêng. Trung Quốc đại lục dùng Douyin, luật nhạc khác, chưa tra.
- [Instagram, Facebook](https://help.instagram.com/402084904469945): thư viện nhạc có bản quyền chỉ cho cá nhân, phi thương mại. Dùng Meta Sound Collection.
- Giấy phép của nền tảng này không tự động dùng được ở nền tảng khác. Ghi bảng: bài, nguồn, kênh được phép, ngày hết hạn.

**Thứ tự cho công ty nhỏ** *(khuyên)*: một giọng đọc cố định; một âm thanh thật của sản phẩm (tiếng giòn, tiếng chảo); 2 đến 3 bản nhạc có giấy phép; cuối cùng mới tới logo âm thanh, khi đã đăng video có tiếng đều đặn.

Con số "âm thanh hiệu quả gấp 8,53 lần" của [Ipsos](https://www.ipsos.com/sites/default/files/ct/publication/documents/2020-02/power-of-you-ipsos.pdf) là tương quan trong dữ liệu quảng cáo Mỹ của chính họ, không phải mức tăng hiệu quả. Đừng dẫn nó như lời hứa.

```text
BRIEF LOGO ÂM THANH
Ý tưởng lõi: __   Cảm giác: __ , không phải: __
Dài 1–3 giây, có bản 0.5 giây. Nghe ở: điện thoại, tổng đài, hội chợ ồn
Chất liệu: ưu tiên tiếng thật của sản phẩm. Cấm: giống bài có sẵn, khuôn sáo "phương Đông"
Giao: WAV 48 kHz, từng lớp riêng. Quyền: chuyển nhượng bằng văn bản, khai phần AI
Thử: 30 người mua nghe lẫn với 2 đoạn của đối thủ, hỏi "nghĩ tới hãng nào?"
```

## Màu, hình và vị

Bao bì đổi được **kỳ vọng** về vị nhiều hơn đổi vị thật. Một [tổng quan hệ thống](https://ora.ox.ac.uk/objects/uuid:62a62412-b374-46c4-83c2-ac2f68375ab6/files/r0g354g174) thấy phần lớn nghiên cứu về màu và hình *bên ngoài món ăn* cho kết quả lẫn lộn hoặc không có tác dụng lên vị.

- Khi màu và hình dáng báo hai vị khác nhau, màu thường thắng ([hai thí nghiệm 2019](https://ora.ox.ac.uk/objects/uuid:aa4b922a-34c3-4a58-a7e3-366043bd6312/files/rjw827b77z)). Muốn gợi vị thì sửa màu trước.
- Cách ghép màu với vị khác nhau giữa các nước ([452 người, 4 nước](https://doi.org/10.3389/fpsyg.2014.01365), mới đọc tóm tắt). Không mang kết quả từ cà phê sang chả giò.
- Chỉ dùng tín hiệu vị để phá thế hòa giữa hai phương án đã đủ khác biệt.

**Thử:** khoảng 30 người mỗi nước chỉ nhìn mặt trước và chấm "món này cay, ngọt, béo cỡ nào, từ 1 đến 7?". Lệch xa vị thật thì sửa.

## Chưa chắc

- Nghị định 142/2026 đọc qua bài của Tạp chí Luật sư và trang luật, chưa đối chiếu công báo. Chưa thấy mức phạt riêng cho việc không dán nhãn, và chưa rõ thời gian chuyển tiếp có áp cho công ty dùng công cụ cũ không. Cứ dán nhãn từ bây giờ.
- Chưa tìm được quy định ảnh AI của Shopee, Lazada, Alibaba. California, Hàn Quốc, Ấn Độ cũng có luật riêng, chưa đọc.
- "An toàn thương mại" của công cụ tạo hình tùy hợp đồng và mô hình đang dùng; đọc điều khoản của gói mình trả tiền.
