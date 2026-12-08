# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Vũ Nguyễn Hoàng Dương
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Chưa có gói Claude Code; thực hiện cùng Antigravity
- Chế độ đã dùng: Làm từng bước theo vòng Lần 0-3, kiểm tra diff và chạy test sau mỗi lần
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0 | Giữ: đạt đủ 8/8 test lần 0 theo HOP_DONG.md |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0 (lần 0: 8/8, lần 1: 4/4) | Giữ: thêm rename đạt đủ 12/12 test, giữ nguyên phần cũ |
| 2 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3` (phần lần 0-2): test 2.1-2.7 qua đủ 7/7 (19/19 cho lần 0-2) | Giữ: thêm --due và kiểm tra ngày theo UTC đạt đủ 19/19 test lần 0-2 |
| 3 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3` và `node kiem_tra.mjs todo-vibe`: lần 0 (8/8), lần 1 (4/4), lần 2 (7/7), lần 3 (6/6) -> tổng 25/25 qua | Giữ: thêm delete giữ nguyên nextId không dùng lại số, đạt 25/25 test |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | ?? todo.js, M NHAT_KY.md | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | M todo.js, M NHAT_KY.md | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | M todo.js | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | M todo.js, M NHAT_KY.md | 25 / 25 | 25 / 25 | 1 | 0 |
