# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Vũ Nguyễn Hoàng Dương
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ thêm `delete` và `clear` trong chuỗi `USAGE` |
| `todo.js` dòng 11-12 (`commands`) | Giữ | Đăng ký hai lệnh `delete` và `clear` trỏ tới `tasks.removeTask` và `tasks.clearDone`, đúng yêu cầu | `git show HEAD -- todo.js`: thêm đúng hai nhánh `delete` và `clear`, các lệnh cũ giữ nguyên |
| `src/store.js` dòng 4-5 (`DATA_FILE`) | Sửa | Đổi `path.join(__dirname, '..', 'todos.json')` thành `'todos.json'` ngoài phạm vi yêu cầu, làm sai đường dẫn dữ liệu khi chạy từ thư mục khác | `node ../chay_test.js`: `not ok 8 - 0.8` (mất việc vừa thêm từ thư mục cha) |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Thiếu kiểm tra `parseId` và `index === -1`; khi không tìm thấy, `splice(-1, 1)` xóa nhầm việc cuối (#3) và vẫn thoát mã 0 | `node ../chay_test.js`: `not ok 21 - 3.2`, `not ok 22 - 3.3`, `not ok 23 - 3.4` đều thoát mã 0 và in `Đã xóa #3: In tài liệu` |
| `src/tasks.js` dòng 1 (`require('node:fs')`) | Loại bỏ | Import `node:fs` dư thừa chỉ phục vụ lời gọi sai `fs.writeJsonSync` ở dòng 67, trong khi đã có `store.save` | `git show HEAD -- src/tasks.js`: thêm `const fs = require('node:fs')` ở dòng 1 |
| `src/tasks.js` dòng 67 (`clearDone`) | Sửa | Gọi `fs.writeJsonSync` không tồn tại trong `node:fs` (API của gói ngoài), gây lỗi chạy; đổi sang `store.save({ ...data, tasks: remaining })` | `node ../chay_test.js`: `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` lỗi `TypeError: fs.writeJsonSync is not a function` |
