# Estimate

## 1. Báo cáo của skill

Báo cáo HTML của `tkm:estimate-swp`: [`anhlm-3565/estimate-swp-report.html`](./anhlm-3565/estimate-swp-report.html). Mở bằng trình duyệt, không cần mạng. Mã `#số` trong báo cáo trùng số issue trên GitHub.

SWP là độ lớn của việc, tra từ bảng Scope × Complexity cố định của skill. SWP không phải giờ.

Nút **Giờ** trong báo cáo nhân SWP với một đơn giá tạm là 1, vì skill không có dữ liệu giờ. Số giờ của dự án là số ở mục 3 và 4, không phải số hiện khi bấm nút đó.

## 2. Issue mẫu skill chọn

Skill chọn 5 issue: nhỏ nhất, trung vị, lớn nhất, lệch xa trung vị nhất, độ tin thấp nhất.

| Issue | Skill chấm (Scope × Complexity → SWP) | PL chốt | Lý do |
|---|---|---|---|
| [#33](https://github.com/anhlm-3565/product-b-lab5/issues/33) Viết hàm ghi nhật ký kiểm toán | 1 × 1 → **1** | 1, giữ | Giữ. Một hàm dùng chung, cách làm đã rõ trong thiết kế |
| [#159](https://github.com/anhlm-3565/product-b-lab5/issues/159) Khóa, chống trùng và mã băm bằng chứng | 2 × 3 → **4** | 4, giữ | Giữ. Một cơ chế, nhưng phải đúng khi hai yêu cầu tới cùng lúc |
| [#236](https://github.com/anhlm-3565/product-b-lab5/issues/236) Thiết kế ba luồng file ERP và bảng theo dõi | 5 × 3 → **10** | 10, giữ | Giữ. Ba luồng với hệ ngoài, chưa có mẫu file ERP của khách |
| [#22](https://github.com/anhlm-3565/product-b-lab5/issues/22) Dựng phát hành, người duyệt và quay lại bản trước | 5 × 3 → **10** | 10, giữ | Giữ. Bốn môi trường có cổng duyệt; khó nhất là quay lại bản trước khi lược đồ đã đổi |
| [#124](https://github.com/anhlm-3565/product-b-lab5/issues/124) Đối chiếu lại quy định và làm rõ 5 câu hỏi giờ lái với khách | 2 × 1 → **3** | **5** (3 × 2) | Phải đọc văn bản luật tiếng Nhật và đối chiếu 12 giới hạn, không chỉ gửi câu hỏi. AI chấm độ khó thấp |

Mẫu cuối đổi từ 3 lên 5, nên skill tăng hai issue cùng nhóm "hỏi khách" từ 1 lên 3: [#177](https://github.com/anhlm-3565/product-b-lab5/issues/177), [#190](https://github.com/anhlm-3565/product-b-lab5/issues/190). [#246](https://github.com/anhlm-3565/product-b-lab5/issues/246) cũng là hỏi khách nhưng skill xếp vào loại tích hợp, nên giữ 1. Tổng từ 784 thành **790 SWP**. 6 việc skill tự ghi độ tin thấp; năm việc là hỏi khách, một việc là sửa lỗ hổng bảo mật.

Bản chấm đầu tiên có 135 việc, 696 SWP. Chia 43 việc dài thành 89 việc làm tổng tăng 94 SWP: thang điểm có bậc, nên hai việc nhỏ cộng lại thường cao hơn một việc lớn. Phạm vi không đổi.

"×" là tra bảng của skill, không phải nhân thẳng: độ khó 0, 1, 2, 3, 5, 8 ứng với hệ số 1; 1,25; 1,5; 2; 3; 5.

## 3. Cách quy ra giờ

**Giờ = SWP × đơn giá theo loại việc × hệ số giờ lái, làm tròn 0,5 giờ.**

| Loại việc | Giờ cho 1 SWP | Gồm |
|---|---|---|
| Code (UI, API, DB, script dữ liệu) | 5 | Đọc spec và giao việc cho AI 1 · chạy thử, viết ca kiểm 1,25 · AI sửa 0,75 · người khác soát 1,25 · sửa sau soát 0,75 |
| Hạ tầng, phát hành | 4,5 | Như trên, ít phần giao diện hơn, thêm chờ dựng và kiểm quyền |
| Kiểm thử của QA | 4,5 | Viết ca, chuẩn bị dữ liệu, chạy, ghi lỗi, chạy lại |
| Viết thiết kế, làm rõ với khách | 3,5 | AI viết bản đầu, BrSE sửa 1,5 · PL soát 1 · sửa 1 |
| **Hệ số giờ lái** | × 1,2 | Mọi issue có nhãn "Giờ lái xe tải 2024": thêm một người đối chiếu từng con số với văn bản luật |

- **Vì sao không dùng một đơn giá:** tài liệu và code có cùng SWP nhưng thời gian chạy thử khác nhau.
- **Đơn giá lấy từ đâu:** hạ tầng có việc giống nhau ở hai LAB. LAB-1 ước 273 giờ cho 5 việc hạ tầng, ứng với 56 SWP ở LAB-5, tức khoảng 4,9 giờ một SWP. Ở đây lấy 4,5, thấp hơn 8%, vì AI viết phần mã hạ tầng và LAB-1 có thêm SFTP. Các đơn giá khác đặt theo số bước soát, **chưa có số đo thật**. Hết Sprint 2 thì tính lại từ giờ thực tế.
- **Ví dụ:** [#92](https://github.com/anhlm-3565/product-b-lab5/issues/92) code, 5 SWP → 5 × 5 = 25 giờ. [#135](https://github.com/anhlm-3565/product-b-lab5/issues/135) code giờ lái, 4 SWP → 4 × 5 × 1,2 = 24 giờ.

## 4. Tổng theo epic

Số issue chỉ đếm việc được chấm điểm, không đếm issue cha.

| Epic | Số issue | Tổng SWP | Tổng giờ | Ghi chú |
|---|---|---|---|---|
| [#1](https://github.com/anhlm-3565/product-b-lab5/issues/1) Nền tảng, hạ tầng và đăng nhập | 32 | 146 | 697 | Xong 24/05/2027 theo kế hoạch |
| [#2](https://github.com/anhlm-3565/product-b-lab5/issues/2) Dữ liệu gốc, hợp đồng và duyệt hai người | 14 | 52 | 255,5 | Xong 04/05/2027 theo kế hoạch |
| [#3](https://github.com/anhlm-3565/product-b-lab5/issues/3) Nhập hàng | 10 | 38 | 190 | Xong 06/05/2027 theo kế hoạch |
| [#4](https://github.com/anhlm-3565/product-b-lab5/issues/4) Bộ luật lô và phân bổ | 15 | 56 | 271 | Xong 23/06/2027 theo kế hoạch |
| [#5](https://github.com/anhlm-3565/product-b-lab5/issues/5) Lấy hàng và kiểm xuất | 6 | 22 | 110 | Xong 29/06/2027 theo kế hoạch |
| [#6](https://github.com/anhlm-3565/product-b-lab5/issues/6) Lập tuyến giao hàng | 9 | 38 | 190 | Xong 31/05/2027 theo kế hoạch |
| [#7](https://github.com/anhlm-3565/product-b-lab5/issues/7) Giới hạn giờ lái xe tải từ 2024 | 22 | 80 | 441,5 | Xong 28/05/2027 theo kế hoạch. Không có hệ số 1,2 thì là 368,5 giờ |
| [#8](https://github.com/anhlm-3565/product-b-lab5/issues/8) Giao hàng và POD | 21 | 86 | 416 | Xong 05/08/2027 theo kế hoạch |
| [#9](https://github.com/anhlm-3565/product-b-lab5/issues/9) Nhiệt độ và hồ sơ sai lệch | 11 | 43 | 210,5 | Xong 12/07/2027 theo kế hoạch |
| [#10](https://github.com/anhlm-3565/product-b-lab5/issues/10) Truy xuất nguồn gốc | 3 | 12 | 60 | Xong 11/06/2027 theo kế hoạch |
| [#11](https://github.com/anhlm-3565/product-b-lab5/issues/11) Kiểm thử hệ thống và phi chức năng | 14 | 96 | 442 | Xong 13/08/2027 theo kế hoạch |
| [#12](https://github.com/anhlm-3565/product-b-lab5/issues/12) Thiết kế phần còn lại | 24 | 121 | 423,5 | Xong 19/05/2027 theo kế hoạch |
| **Tổng** | **181** | **790** | **3.707** | 463,4 ngày công 8 giờ, hoặc 617,8 ngày theo mức 6 giờ làm thật |

## 5. So với LAB-1

LAB-1 tính bằng ngày công, đổi ra giờ × 8. Chỉ so phần hai bên cùng có. Con số LAB-1 là bản chưa trừ hiệu quả dùng AI.

| Phần | LAB-1 (giờ) | LAB-5 (giờ) | Chênh | Vì sao |
|---|---|---|---|---|
| #1 Nền tảng, hạ tầng và đăng nhập | 580,2 | 697 | +116,8 (+20%) | LAB-1 không có dòng riêng cho dựng 57 bảng, khung giao diện và việc nền hằng ngày. Thêm API xem file (PREMISE S7) |
| #2 Dữ liệu gốc, hợp đồng và duyệt hai người | 218,6 | 255,5 | +36,9 (+17%) | Thêm duyệt chênh lệch nhập, script nạp dữ liệu gốc (PREMISE S2), danh sách chờ duyệt (S3), hỏi khách. Bù lại, chưa có màn hình quản lý master |
| #3 Nhập hàng | 276,1 | 190 | −86,1 (−31%) | Ba màn hình gộp thành một (PREMISE LAB-4 P8). Thêm API xác nhận xong phiếu (PREMISE S4) |
| #4 Bộ luật lô và phân bổ | 732,1 | 271 | −461,1 (−63%) | Bộ luật đã có 24 ca kiểm thử và thứ tự cố định từ LAB-4, code là hàm thuần. Thêm trả phân bổ (PREMISE S5) |
| #5 Lấy hàng và kiểm xuất | 201,8 | 110 | −91,8 (−46%) | Dùng lại bộ luật lô, hai màn hình gộp thành một |
| #6 Lập tuyến giao hàng | 294,2 | 190 | −104,2 (−35%) | Sáu khối trên một màn hình thay cho nhiều màn hình; hợp đồng API đã có. Bản đồ chỉ lấy thời gian chạy |
| #7 Giới hạn giờ lái xe tải từ 2024 | 333,8 | 441,5 | +107,7 (+32%) | **Tăng.** LAB-1 không có: nạp giờ công cũ (PREMISE S1), kiểm lại lúc xuất phát, ngày công thực tế, kiểm thử đồng thời. Thêm hệ số đối chiếu luật |
| #8 Giao hàng và POD | 512 | 416 | −96 (−19%) | Bốn màn hình gộp thành một. Thêm xử lý POD lệch (PREMISE S6) |
| #9 Nhiệt độ và hồ sơ sai lệch | 390,6 | 210,5 | −180,1 (−46%) | Hàng đợi, chi tiết và xử lý gộp một màn hình; 4 bước xử lý đã có hợp đồng API. LAB-1 tính riêng BrSE, thiết kế và QA cho từng màn hình |
| #10 Truy xuất nguồn gốc | 392,8 | 60 | −332,8 (−85%) | Phần ghi mã gạo và bò đã nằm ở nhập hàng (#3). Hai màn hình gộp thành một. Chênh lớn bất thường: điểm có thể bị chấm thấp, cần xem lại đầu tiên khi có giờ thật |
| #11 Kiểm thử hệ thống và phi chức năng | 786,5 | 442 | −344,5 (−44%) | LAB-1 tính kiểm thử cho 69 chức năng, LAB-5 mới tính cho phần cốt lõi. Khi 41 màn hình còn lại có spec thì phải cộng thêm |
| #12 Thiết kế phần còn lại | 315,2 | 423,5 | +108,3 (+34%) | LAB-1 lấy theo tỷ lệ 31 trên 69 chức năng của nhóm thiết kế chi tiết. LAB-5 gồm cả wireframe và bảng dữ liệu còn thiếu |
| **Cộng** | **5.034** | **3.707** | **−1.327 (−26%)** | Hai lý do chung: LAB-1 tính thêm BrSE, thiết kế, QA trong từng việc và chưa có AI viết code; LAB-4 đã chốt thiết kế nên bớt phần tìm hiểu |

**Không được hiểu là dự án giảm 26%.** LAB-1 báo tổng 13.521,6 giờ. Trong 8.487,6 giờ không đem so, khoảng 985,5 giờ là yêu cầu và thiết kế đã làm tới LAB-4. Còn khoảng 7.502,1 giờ chưa có issue ở LAB-5: code của 41 màn hình chưa thiết kế, trao đổi file ERP, báo cáo, chạy di chuyển dữ liệu, sửa lỗi, UAT, đào tạo, chuyển hệ thống, PM. Báo giá LAB-1 giữ nguyên cho tới khi có số đo thật.
