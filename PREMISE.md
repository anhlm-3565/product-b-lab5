# PREMISE LAB-5

## 1. Spec thêm, bỏ, sửa so với LAB-4

Không bỏ spec nào. S1, S2 tìm ra khi chia việc. S3 đến S7 LAB-4 đã tự ghi là chưa thiết kế, nay đưa vào phạm vi. Bản thiết kế chi tiết được viết trong chính các issue ở cột cuối, LAB-4 chưa bị sửa.

| Spec | Thêm/Bỏ/Sửa | Trước → sau | Vì sao | Issue bị ảnh hưởng |
|---|---|---|---|---|
| S1. Nạp giờ công cũ của tài xế | Thêm | Bảng `driver_work_days` có loại `MIGRATION` nhưng không nói ai nạp → sẽ có thiết kế và script nạp | EVALUATE_ROUTE 4.1 cộng giờ từ đầu năm. Chạy thật giữa năm mà thiếu số cũ thì giới hạn tháng, năm bị tính thiếu | [#143](https://github.com/anhlm-3565/product-b-lab5/issues/143), [#144](https://github.com/anhlm-3565/product-b-lab5/issues/144), [#145](https://github.com/anhlm-3565/product-b-lab5/issues/145) |
| S2. Nạp dữ liệu gốc và quy định giờ lái lần đầu | Thêm | Chưa có màn hình cho SCR-001 đến 003, 005, 006 → nạp bằng script, có người lập và người duyệt | PUBLISH_ROUTE 4.4: không có `driver_rules` thì không công bố được tuyến (E-RTE-004). MST-3 chỉ lập được phiên bản hợp đồng | [#66](https://github.com/anhlm-3565/product-b-lab5/issues/66), [#125](https://github.com/anhlm-3565/product-b-lab5/issues/125) |
| S3. API danh sách yêu cầu chờ duyệt | Thêm | Phải biết số phiếu mới mở được → có danh sách theo vai trò | YCC_RECEIVING_INSPECTION_SPEC mục 6 ghi rõ chưa thiết kế | [#70](https://github.com/anhlm-3565/product-b-lab5/issues/70) |
| S4. API xác nhận xong phiếu nhập | Thêm | Phiếu luôn ở `open` → chuyển được sang `confirmed` | YCC_RECEIVING_INSPECTION_SPEC mục 6; RCV-3 đã có lỗi E-COM-008 cho phiếu `confirmed` | [#83](https://github.com/anhlm-3565/product-b-lab5/issues/83) |
| S5. API trả phân bổ và hủy dòng đơn | Thêm | Sơ đồ trạng thái có mũi tên, không có API → có hợp đồng API và code | `common-spec.md` mục 5 và `api-list.md` (phần chưa viết hợp đồng) | [#98](https://github.com/anhlm-3565/product-b-lab5/issues/98), [#99](https://github.com/anhlm-3565/product-b-lab5/issues/99) |
| S6. Xử lý POD bị lệch và đảo lần giao | Thêm | POD lệch được nhận, không ai xử lý được → có thiết kế và API | RECORD_POD_TECH mục 5 ghi "chưa thiết kế trong LAB-4". Để vậy thì mốc đảo hạn của khách sai mãi | [#172](https://github.com/anhlm-3565/product-b-lab5/issues/172), [#173](https://github.com/anhlm-3565/product-b-lab5/issues/173) |
| S7. API xem file bằng chứng | Thêm | DLV-4 chỉ tải lên → có đường xem theo quyền | `api-list.md` (phần chưa viết hợp đồng); ảnh và chữ ký là dữ liệu cá nhân | [#47](https://github.com/anhlm-3565/product-b-lab5/issues/47) |

## 2. Giả định bổ sung

| Giả định | Chỗ spec/RFP để ngỏ | Ảnh hưởng tới issue/estimate |
|---|---|---|
| G1. Đội 8 người: 3 backend, 2 frontend, 1 hạ tầng, 1 QA, 1 BrSE. PL không nhận issue. Kiến trúc và luật do PL duyệt | RFP và LAB-4 không nêu đội | Ngày kết thúc và cột Người làm. Đổi số người thì lịch đổi, SWP không đổi |
| G2. Mỗi người 6 giờ làm việc thật một ngày. Sprint 2 tuần, bắt đầu 04/01/2027. Nghỉ Tết 04/02 đến 10/02/2027 (dự kiến, chờ lịch công ty), nghỉ thêm 16/04, 30/04, 03/05. Chưa trừ ngày nghỉ phía khách | LAB-4 chỉ có thứ tự triển khai, chưa có lịch | 16 sprint, xong phần có issue ngày 13/08/2027 |
| G3. Khách trả lời câu hỏi trong 5 ngày làm việc; lịch Sprint 1 chừa ít hơn mức này, xem báo cáo tiến độ. Chưa có trả lời thì code theo giả định của LAB-4 | 20 câu gửi khách của LAB-4 còn mở, nhiều câu có hạn "trước khi code" | [#124](https://github.com/anhlm-3565/product-b-lab5/issues/124), [#71](https://github.com/anhlm-3565/product-b-lab5/issues/71), [#177](https://github.com/anhlm-3565/product-b-lab5/issues/177), [#190](https://github.com/anhlm-3565/product-b-lab5/issues/190), [#246](https://github.com/anhlm-3565/product-b-lab5/issues/246), [#54](https://github.com/anhlm-3565/product-b-lab5/issues/54) xếp hết vào Sprint 1 |
| G4. Khách xuất được bảng giờ công của tài xế từ đầu năm | RFP có dữ liệu cũ về tuyến và POD, không nói tới giờ công | Không có thì [#144](https://github.com/anhlm-3565/product-b-lab5/issues/144) chỉ nhập tay được, và phải chạy thật từ đầu năm hoặc chấp nhận cảnh báo |
| G5. Hai người lập kế hoạch khác nhau lập và duyệt phiên bản quy định giờ lái | APPROVE_VERSION giao cho vai trò `planner`; khách chưa xác nhận có đủ người | [#125](https://github.com/anhlm-3565/product-b-lab5/issues/125), [#147](https://github.com/anhlm-3565/product-b-lab5/issues/147) |
| G6. Giờ gồm: đọc spec, AI viết, chạy thử, người khác soát, sửa sau soát. Không gồm PM, UAT, đào tạo, chuyển hệ thống | Đề không quy định giờ gồm gì | Toàn bộ 3.707 giờ |

## 3. Hướng đã chốt

| Vấn đề | Các phương án ở LAB-4 | Phương án chốt | Vì sao |
|---|---|---|---|
| Kiến trúc production | A. Viết lại theo LAB-1 · B. Nâng thẳng prototype · C. Ghi lại prototype | A, giữ như LAB-4 | Khớp báo giá. Kéo theo: không có issue nào sửa code prototype |
| Luật giờ lái nằm ở đâu trong backlog | LAB-4 đặt trong tính năng lập tuyến (route-planning), có một phần ở delivery-pod | Epic riêng [#7](https://github.com/anhlm-3565/product-b-lab5/issues/7) | Đề yêu cầu tách. Luật này rải ở 4 spec, để chung thì không thấy được tổng công |
| 41 màn hình chưa thiết kế | PREMISE LAB-4 mục 3: chỉ chia thành việc viết thiết kế | Giữ. Chưa ước lượng phần code | Chưa có spec mà cho điểm là đoán. Con số còn thiếu ghi rõ ở [estimate.md](./estimate.md) mục 5 |
| Câu hỏi chưa có trả lời | LAB-4 ghi phương án đang thiết kế cho từng câu | Code theo phương án đó, hỏi song song từ Sprint 1 | Chờ đủ trả lời thì cả đội đứng. Các con số nằm trong bảng có phiên bản nên đổi được |
| Migration trước hay hạ tầng trước | Kiến trúc mục 10: hạ tầng, rồi migration | Thứ tự triển khai giữ nguyên. Lúc phát triển thì chạy song song trên Postgres ở máy | Xếp nối tiếp thì cả đội chờ [#13](https://github.com/anhlm-3565/product-b-lab5/issues/13) trong hai tuần đầu |
