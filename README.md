# Yuki Cold Logistics: chia việc và báo cáo tiến độ

**Dự án:** hệ thống kho lạnh và vận tải 3 dải nhiệt (khách hàng giả định) · **Mã học viên:** anhlm-3565 · **Đề:** Product B, LAB-5

## 1. Tổng quan

- **Dựa trên:** thiết kế LAB-4 bản 0.1.0, nộp ngày 29/12/2026.
- **PREMISE:** có thay đổi so với LAB-4, xem [PREMISE.md](./PREMISE.md).
- **Quy mô:** 12 epic, 90 issue, 144 sub-issue. Chấm điểm ở 181 việc nhỏ nhất: **790 SWP, 3.707 giờ**.
- **Sprint giả lập:** Sprint 1, 04/01/2027 đến 15/01/2027. Báo cáo ở [progress-report.md](./progress-report.md).

## 2. Link

| Mục | Đường dẫn |
|---|---|
| Repo | https://github.com/anhlm-3565/product-b-lab5 |
| LAB-1 đến LAB-4, mục lục cả bài (riêng tư) | https://github.com/anhlm-3565/product-b-cold-chain |
| Thiết kế LAB-4 mà backlog dựa vào (riêng tư) | https://github.com/anhlm-3565/product-b-cold-chain/tree/main/LAB-4/specs |
| GitHub Project | https://github.com/users/anhlm-3565/projects/1 |
| Báo cáo HTML của skill chấm SWP | [`anhlm-3565/estimate-swp-report.html`](./anhlm-3565/estimate-swp-report.html) |

Repo và Project **công khai**. Đã mở thử bằng cửa sổ ẩn danh ngày 29/12/2026: repo và Project (tab Backlog, Sprint 1) đều xem được mà không cần đăng nhập. Báo cáo HTML thì tải về rồi mở bằng trình duyệt, vì GitHub chỉ hiện mã nguồn. Repo LAB-1 đến LAB-4 là repo riêng tư, người chấm cần được mời; người khác sẽ thấy lỗi 404.

Trên Project, issue cha và epic mang **tổng** của các việc con. Cộng cột SWP hoặc Giờ thì lọc `Cấp = Việc`, nếu không sẽ đếm hai lần.

## 3. Cấu trúc repo

| File/thư mục | Nội dung |
|---|---|
| `README.md` | File này |
| `PREMISE.md` | Thay đổi so với LAB-4, giả định thêm, hướng đã chốt |
| `task-breakdown.md` | Cách chia việc, spec nào thành issue nào, chỗ hở của spec |
| `estimate.md` | Điểm SWP, cách quy ra giờ, so với LAB-1 |
| `progress-report.md` | Báo cáo Sprint 1 giả lập |
| `AI-report.md` | Skill và prompt đã dùng, cách soát kết quả của AI |
| `anhlm-3565/` | Báo cáo HTML của skill chấm SWP, ảnh burndown |
| `project/` | Hồ sơ quản lý dự án bằng tiếng Nhật do nhóm skill `pm-*` lập: lịch, danh sách việc, rủi ro, vấn đề, tiến độ, báo cáo tuần |
| `skills/` | Skill tự viết [`swp-to-project`](./skills/swp-to-project/SKILL.md): quy SWP ra giờ, tạo issue và Project, đọc lại để so |
| `tools/` | Dữ liệu backlog và script riêng của bài này, dùng để sinh tài liệu và tạo issue |

## 4. Spec → epic

| Spec | Epic trên Project | Ghi chú |
|---|---|---|
| Kiến trúc, `target-schema.sql`, quy ước API, đăng nhập, log, DLV-4 (file bằng chứng) | [#1 — Nền tảng, hạ tầng và đăng nhập](https://github.com/anhlm-3565/product-b-lab5/issues/1) | Nền cho mọi epic. 57 bảng, 30 API, 4 môi trường |
| YCC_AGREEMENT, APPROVE_VERSION, MST-1 đến MST-4 | [#2 — Dữ liệu gốc, hợp đồng và duyệt hai người](https://github.com/anhlm-3565/product-b-lab5/issues/2) | Cửa sổ giao 1/3, 1/2 là tập quán theo hợp đồng, không phải luật. Người lập khác người duyệt |
| YCC_RECEIVING_INSPECTION, RECEIVE_LINE, RCV-1 đến RCV-4 | [#3 — Nhập hàng](https://github.com/anhlm-3565/product-b-lab5/issues/3) | 3 dải nhiệt; 賞味期限 và 消費期限; mã bò 10 chữ số, xuất xứ gạo |
| YCC_ALLOCATION, EVALUATE_LOT, ALLOCATE_ORDER, ORD-1, ALC-1, ALC-2 | [#4 — Bộ luật lô và phân bổ](https://github.com/anhlm-3565/product-b-lab5/issues/4) | 消費期限 chặn cứng, 賞味期限 cảnh báo; cấm đảo hạn theo từng khách |
| YCC_OUTBOUND_CHECK, OUTBOUND_CHECK, OUT-1, OUT-2 | [#5 — Lấy hàng và kiểm xuất](https://github.com/anhlm-3565/product-b-lab5/issues/5) | Kiểm lại luật và nhiệt độ trước khi chất xe |
| YCC_ROUTE_PLAN phần A đến C, E đến H; PUBLISH_ROUTE; RTE-1, 2, 3, 5, 6 | [#6 — Lập tuyến giao hàng](https://github.com/anhlm-3565/product-b-lab5/issues/6) | Không gồm luật giờ lái. API kiểm giờ lái RTE-4 ở epic #7 |
| EVALUATE_ROUTE, RTE-4, YCC_ROUTE_PLAN phần D, PUBLISH_ROUTE 4.4, DEPART_ROUTE 4.2, DLV-3 mục 5, ADR-0007 | [#7 — Giới hạn giờ lái xe tải từ 2024](https://github.com/anhlm-3565/product-b-lab5/issues/7) | **Giờ lái xe tải từ 2024, tách riêng.** Giờ nhân thêm 1,2 lần |
| YCC_DRIVER_DELIVERY, DEPART_ROUTE, RECORD_POD, DLV-1, 2, 3, 5, ADR-0009 | [#8 — Giao hàng và POD](https://github.com/anhlm-3565/product-b-lab5/issues/8) | 車上渡し và 軒先渡し cần bằng chứng khác nhau; POD lưu tối đa 8 giờ khi mất mạng |
| YCC_ALARM_CASE, IMPORT_READINGS, ADVANCE_DEVIATION, TMP, DEV | [#9 — Nhiệt độ và hồ sơ sai lệch](https://github.com/anhlm-3565/product-b-lab5/issues/9) | Ngưỡng 3 dải theo phiên bản lúc đo; xem cảnh báo trong 15 phút |
| YCC_TRACE, TRACE_SEARCH, TRC-1 | [#10 — Truy xuất nguồn gốc](https://github.com/anhlm-3565/product-b-lab5/issues/10) | Chỉ gạo và bò là truy xuất theo luật |
| Kiến trúc mục 8 (N1 đến N13), mục 9 (AC1 đến AC22) | [#11 — Kiểm thử hệ thống và phi chức năng](https://github.com/anhlm-3565/product-b-lab5/issues/11) | Kiểm thử ghép, tải, bảo mật, khôi phục |
| `source-map.md`: 41 màn hình chưa thiết kế chi tiết | [#12 — Thiết kế phần còn lại](https://github.com/anhlm-3565/product-b-lab5/issues/12) | 39 màn hình ở đây, 2 màn hình giờ lái ở epic #7. Chỉ có việc viết thiết kế, chưa có việc code |

11 ADR và 6 file cơ sở dữ liệu đi vào nhiều epic, xem [task-breakdown.md](./task-breakdown.md) mục 2.
