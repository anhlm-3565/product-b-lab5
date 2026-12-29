# Báo cáo tiến độ Sprint 1

**Iteration trên Project:** [Sprint 1](https://github.com/users/anhlm-3565/projects/1/views/2) · **Khoảng thời gian giả lập:** 04/01/2027 đến 15/01/2027 · **Bản gửi khách:** [báo cáo tuần tiếng Nhật](./project/01_management/reports/2027-01-15-weekly-report.md)

> Số liệu giả lập cho bài LAB-5. Trạng thái khớp với GitHub Project.
>
> **SWP** là điểm đo độ lớn của việc, không phải giờ. **BE, FE, INF, QA, BrSE** là vai trò: lập trình phía máy chủ, giao diện, hạ tầng, kiểm thử, kỹ sư cầu nối.

**Kết luận: Sprint 1 trễ.** Xong 33 trên 67 SWP (49%). Các mốc lùi tối đa 5 ngày làm việc, **do phần dựng bảng dữ liệu của đội xong muộn**, không do phía khách. Đổi người làm một việc ở Sprint 5 thì ba mốc sau về lại đúng kế hoạch, mốc đầu vẫn lùi 3 ngày. Khách còn 3 nhóm câu hỏi cần trả lời, gấp nhất là giờ lái.

## 1. Sprint và kỳ báo cáo

**Sprint 1**, 04/01/2027 đến 15/01/2027, 10 ngày làm việc. Chốt số cuối ngày 15/01/2027.

| Mục tiêu | Kết quả |
|---|---|
| Có đủ bảng dữ liệu | **Chưa đạt.** 45 trên 57 bảng |
| Có bộ luật chọn lô | **Chưa đạt.** 3 trên 4 luật, còn luật cửa sổ giao 1/3, 1/2 đang soát |
| Có đăng nhập | **Chưa đạt.** Code xong, đang soát |
| Có khung giao diện | **Đạt.** Khung và phần gọi API xong, muộn 2 ngày |
| Gửi hết câu hỏi cho khách | **Đạt.** Đã gửi 6 nhóm, 3 nhóm đã chốt |

## 2. Trạng thái

| Trạng thái | Số issue | Tổng SWP | Ghi chú |
|---|---|---|---|
| Xong | 10 | 33 | [#14](https://github.com/anhlm-3565/product-b-lab5/issues/14) Dựng tài khoản, quyền và nơi giữ khóa cho 4 môi trường<br>[#30](https://github.com/anhlm-3565/product-b-lab5/issues/30) Viết định dạng lỗi, kiểm đầu vào và mã theo dõi<br>[#42](https://github.com/anhlm-3565/product-b-lab5/issues/42) Dựng khung màn hình, menu theo vai trò và chữ dùng chung<br>[#44](https://github.com/anhlm-3565/product-b-lab5/issues/44) Viết lớp gọi API và hành vi lỗi chung<br>[#54](https://github.com/anhlm-3565/product-b-lab5/issues/54) Làm rõ người duyệt phía khách và 3 chỗ hở của form<br>[#71](https://github.com/anhlm-3565/product-b-lab5/issues/71) Làm rõ 4 câu hỏi về hạn dùng và hợp đồng với khách<br>[#85](https://github.com/anhlm-3565/product-b-lab5/issues/85) Tách nhánh 消費期限 và 賞味期限<br>[#86](https://github.com/anhlm-3565/product-b-lab5/issues/86) Loại lô lệch nhiệt và lô cách ly<br>[#88](https://github.com/anhlm-3565/product-b-lab5/issues/88) Kiểm đảo hạn theo lịch sử từng khách<br>[#246](https://github.com/anhlm-3565/product-b-lab5/issues/246) Làm rõ 3 câu hỏi về file và tích hợp với khách |
| Đang soát | 2 | 9 | [#36](https://github.com/anhlm-3565/product-b-lab5/issues/36) Nối đăng nhập OIDC và phiên trong Redis<br>[#87](https://github.com/anhlm-3565/product-b-lab5/issues/87) Tính cửa sổ giao 1/3 và 1/2 theo hợp đồng<br>Code xong, dự kiến soát xong 18/01 |
| Đang làm | 1 | 8 | [#24](https://github.com/anhlm-3565/product-b-lab5/issues/24) Viết migration cho các bảng nghiệp vụ và khóa ngoại: xong 45 trên 57 bảng, còn 12 bảng và phần khóa ngoại sửa sau khi soát. Dự kiến 18/01 |
| Chờ khách | 3 | 11 | [#124](https://github.com/anhlm-3565/product-b-lab5/issues/124) Đối chiếu lại quy định và làm rõ 5 câu hỏi giờ lái với khách<br>[#177](https://github.com/anhlm-3565/product-b-lab5/issues/177) Làm rõ 3 câu hỏi về giao hàng và xuất kho với khách<br>[#190](https://github.com/anhlm-3565/product-b-lab5/issues/190) Làm rõ 4 câu hỏi về nhiệt độ và truy xuất với khách<br>Đã gửi câu hỏi, chưa có trả lời |
| Chưa làm | 2 | 6 | [#110](https://github.com/anhlm-3565/product-b-lab5/issues/110) Quét lấy hàng theo từng phân bổ<br>[#116](https://github.com/anhlm-3565/product-b-lab5/issues/116) Gọi dịch vụ bản đồ có giới hạn chờ và thử lại<br>Phải chờ bảng dữ liệu hoặc phần gọi API |
| **Cộng** | **18** | **67** | Không tính ở trên: [#15](https://github.com/anhlm-3565/product-b-lab5/issues/15) Dựng mạng hai vùng sẵn sàng bằng Terraform của Sprint 2 đang làm, bắt đầu 13/01 thay vì 12/01 |

Việc chưa xong tính là 0 điểm, không tính phần trăm.

**Sprint 2 đang quá tải.** Đã có sẵn 87 SWP, cộng 34 SWP chuyển sang là 121 SWP, trong khi Sprint 1 chỉ xong 33. Buổi lập kế hoạch 18/01 phải bỏ bớt việc ra khỏi Sprint 2.

## 3. Burndown

![Burndown Sprint 1](./anhlm-3565/burndown-sprint-1.svg)

| SWP còn lại | Đầu | 04/01 | 05/01 | 06/01 | 07/01 | 08/01 | 11/01 | 12/01 | 13/01 | 14/01 | 15/01 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Kế hoạch | 67 | 67 | 67 | 64 | 51 | 47 | 36 | 28 | 17 | 10 | 0 |
| Thực tế | 67 | 67 | 67 | 64 | 64 | 56 | 56 | 45 | 44 | 41 | 34 |

Từ 07/01 tới hết sprint, thực tế luôn chậm hơn kế hoạch, vì ba lý do:

- **Dựng bảng dữ liệu trễ 4 ngày (8 SWP).** Phần khóa ngoại phải viết lại sau khi soát. Việc chưa xong hẳn nên chưa trừ được điểm nào, và [#116](https://github.com/anhlm-3565/product-b-lab5/issues/116) Gọi dịch vụ bản đồ có giới hạn chờ và thử lại phải chờ theo.
- **Đội xếp lịch hỏi khách quá sát (11 SWP).** Kế hoạch chỉ chừa 3 đến 4 ngày cho mỗi nhóm, trong khi chính đội giả định khách cần 5 ngày làm việc. Ngày 11/01 lại là ngày nghỉ ở Nhật. Lần sau, gửi câu hỏi và nhận trả lời sẽ tính thành hai việc.
- **Vài việc lập trình xong muộn 1 đến 2 ngày** vì phải sửa sau khi soát, như [#36](https://github.com/anhlm-3565/product-b-lab5/issues/36) Nối đăng nhập OIDC và phiên trong Redis và [#88](https://github.com/anhlm-3565/product-b-lab5/issues/88) Kiểm đảo hạn theo lịch sử từng khách: thiếu trường hợp lần giao bị đảo.

Ngày 12/01 giảm mạnh vì [#14](https://github.com/anhlm-3565/product-b-lab5/issues/14) Dựng tài khoản, quyền và nơi giữ khóa cho 4 môi trường (8 SWP) xong trọn một lần, không phải vì đội nhanh lên.

## 4. Rủi ro trễ

Dự báo tính lại từ thứ tự các việc, với ngày xong mới của những việc trễ:

| Mốc | Kế hoạch | Dự báo nếu không làm gì | Lùi (ngày làm việc) | Dự báo sau khi đổi người |
|---|---|---|---|---|
| M1. API dùng chung và phân quyền xong | 27/04/2027 | 04/05/2027 | 3 | 04/05/2027 |
| M2. Giờ lái: tính, chặn công bố, kiểm lúc xuất phát | 25/05/2027 | 01/06/2027 | 5 | 24/05/2027 |
| M3. Nhập hàng tới kiểm xuất chạy trọn | 29/06/2027 | 06/07/2027 | 5 | 29/06/2027 |
| M4. Kiểm thử hệ thống phần cốt lõi xong | 13/08/2027 | 20/08/2027 | 5 | 13/08/2027 |

Hai cột dự báo đều giả sử từ Sprint 2 trở đi việc nào cũng đúng giờ ước tính. Sprint 1 cho thấy điều này **chưa chắc**. Nếu Sprint 2 cũng chỉ xong khoảng 49% thì các mốc phải lùi tính bằng tuần, không phải bằng ngày.

| Rủi ro | Issue | Ảnh hưởng tới mốc nào | Hành động | Ai làm, khi nào |
|---|---|---|---|---|
| Người dựng bảng dữ liệu (BE-A) còn bận, các việc sau của người này dồn lại | [#24](https://github.com/anhlm-3565/product-b-lab5/issues/24) Viết migration cho các bảng nghiệp vụ và khóa ngoại<br>[#116](https://github.com/anhlm-3565/product-b-lab5/issues/116) Gọi dịch vụ bản đồ có giới hạn chờ và thử lại<br>[#32](https://github.com/anhlm-3565/product-b-lab5/issues/32) Viết chống ghi đè và chờ khóa có hạn | Cả bốn mốc. M1 còn lùi vì [#36](https://github.com/anhlm-3565/product-b-lab5/issues/36) xong muộn, đổi người không lấy lại được | Chuyển [#32](https://github.com/anhlm-3565/product-b-lab5/issues/32) sang BE-C, người còn trống ở Sprint 5. Soát riêng phần khóa ngoại trước khi gộp | BE-A xong bảng ngày 18/01. PL đổi người ngày 18/01, có hiệu lực từ Sprint 5 |
| Sprint 2 quá tải | Các issue Sprint 2 | Cả bốn mốc, nếu tốc độ vẫn như Sprint 1 | Chỉ nhận phần việc đủ sức làm; giữ các việc nằm trên chuỗi dài nhất, lùi việc khác | PL, buổi lập kế hoạch 18/01; tính lại mốc ngày 29/01 |
| Khách chưa xác nhận giờ lái: phút trước và sau ca, cách tính làm thêm, dỡ hàng có tính nghỉ | [#124](https://github.com/anhlm-3565/product-b-lab5/issues/124) Đối chiếu lại quy định và làm rõ 5 câu hỏi giờ lái với khách<br>[#125](https://github.com/anhlm-3565/product-b-lab5/issues/125) Nạp phiên bản quy định giờ lái đầu tiên | M2. Chưa làm lùi mốc: quy định được nạp ngày 15/02. Trả lời khác giả định thì phải sửa công thức | Họp 30 phút với bộ phận vận tải và nhân sự, đi qua 5 câu kèm ví dụ tuyến. Tới hạn chưa có trả lời thì làm theo giả định đã gửi | BrSE hẹn 18/01, cần trả lời trước 22/01 |
| Khách chưa trả lời về giao hàng và nhiệt độ | [#177](https://github.com/anhlm-3565/product-b-lab5/issues/177) Làm rõ 3 câu hỏi về giao hàng và xuất kho với khách<br>[#190](https://github.com/anhlm-3565/product-b-lab5/issues/190) Làm rõ 4 câu hỏi về nhiệt độ và truy xuất với khách | M3, M4. Chưa làm lùi mốc: việc đầu tiên cần tới là [#74](https://github.com/anhlm-3565/product-b-lab5/issues/74) Kiểm quy tắc nhập theo loại hạn và nhóm truy xuất, bắt đầu 08/03 | Nhắc một lần. Tới hạn chưa có trả lời thì làm theo giả định đã gửi | BrSE nhắc 18/01, hạn 20/01 |
| Chuỗi việc dài nhất dồn vào một người (BE-C) từ tháng 3 tới đầu tháng 6 | [#155](https://github.com/anhlm-3565/product-b-lab5/issues/155) Trừ tồn và ghi di chuyển khi xuất kho<br>[#159](https://github.com/anhlm-3565/product-b-lab5/issues/159) Khóa, chống trùng và mã băm bằng chứng<br>[#161](https://github.com/anhlm-3565/product-b-lab5/issues/161) Kiểm đảo hạn ở cổng 4 và đánh dấu POD lệch<br>[#162](https://github.com/anhlm-3565/product-b-lab5/issues/162) Ghi POD, lịch sử giao và hàng trả | M3, M4. Người này nghỉ hoặc trễ thì mốc cuối trễ theo | Chuyển một phần sang BE-B, người còn trống ở Sprint 10 và 11. BE-B đọc trước thiết kế phần giao hàng | PL quyết ngày 01/02 |

**Cần khách làm:** trả lời 3 nhóm câu hỏi ở trên; cử một người đầu mối cho giờ lái.
