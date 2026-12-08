'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

/**
 * Đọc dữ liệu từ todos.json; trả về cấu trúc mặc định nếu tệp chưa tồn tại.
 */
function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
    return { nextId: maxId + 1, items: parsed };
  }
  return {
    nextId: Number(parsed.nextId) || 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

/**
 * Ghi dữ liệu ra todos.json.
 */
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/**
 * In một dòng lý do lỗi và thoát với mã 1.
 */
function fail(message) {
  console.error(message);
  process.exit(1);
}

/**
 * Phân tích số nguyên dương từ tham số dòng lệnh.
 */
function parsePositiveId(rawId) {
  if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id >= 1 ? id : null;
}

/**
 * Kiểm tra chuỗi ngày YYYY-MM-DD hợp lệ độc lập với múi giờ.
 */
function parseIsoDate(rawDate) {
  if (typeof rawDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    return null;
  }
  const [year, month, day] = rawDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() + 1 !== month ||
    utc.getUTCDate() !== day
  ) {
    return null;
  }
  return rawDate;
}

function handleAdd(args) {
  let title = null;
  let due = null;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--due') {
      if (due !== null) {
        fail('Lỗi: Chỉ được truyền một lần tùy chọn --due.');
      }
      if (i + 1 >= args.length) {
        fail('Lỗi: Thiếu ngày hạn sau --due.');
      }
      const parsedDue = parseIsoDate(args[i + 1]);
      if (parsedDue === null) {
        fail(`Lỗi: Ngày hạn không hợp lệ "${args[i + 1]}" (dùng YYYY-MM-DD).`);
      }
      due = parsedDue;
      i += 1;
    } else if (arg.startsWith('--')) {
      fail(`Lỗi: Không hỗ trợ tùy chọn "${arg}".`);
    } else if (title === null) {
      title = arg;
    } else {
      fail('Lỗi: Tham số không hợp lệ cho lệnh add.');
    }
  }

  if (title === null) {
    fail('Lỗi: Thiếu tên việc.');
  }
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Lỗi: Tên việc không được rỗng.');
  }

  const data = loadData();
  const item = {
    id: data.nextId,
    title,
    done: false,
  };
  if (due !== null) {
    item.due = due;
  }
  data.nextId += 1;
  data.items.push(item);
  saveData(data);

  console.log(`Đã thêm #${item.id}: ${item.title}`);
}

function handleList(args) {
  if (args.length > 0) {
    fail('Lỗi: Lệnh list không nhận thêm tham số.');
  }
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const mark = item.done ? 'x' : ' ';
    const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
    console.log(`#${item.id} [${mark}] ${item.title}${dueSuffix}`);
  }
}

function handleDone(args) {
  if (args.length !== 1) {
    fail('Lỗi: Cần truyền đúng một số của việc cho lệnh done.');
  }
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }

  const data = loadData();
  const item = data.items.find((entry) => entry.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }

  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
}

function handleRename(args) {
  if (args.length < 2) {
    fail('Lỗi: Cần truyền số việc và tên mới cho lệnh rename.');
  }
  if (args.length > 2) {
    fail('Lỗi: Tham số không hợp lệ cho lệnh rename.');
  }
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Lỗi: Tên việc mới không được rỗng.');
  }

  const data = loadData();
  const item = data.items.find((entry) => entry.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }

  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
}

function handleDelete(args) {
  if (args.length !== 1) {
    fail('Lỗi: Cần truyền đúng một số của việc cho lệnh delete.');
  }
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }

  const data = loadData();
  const index = data.items.findIndex((entry) => entry.id === id);
  if (index === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }

  const [removed] = data.items.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  if (!command) {
    fail('Lỗi: Thiếu lệnh. Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
  }

  switch (command) {
    case 'add':
      handleAdd(args);
      break;
    case 'list':
      handleList(args);
      break;
    case 'done':
      handleDone(args);
      break;
    case 'rename':
      handleRename(args);
      break;
    case 'delete':
      handleDelete(args);
      break;
    default:
      fail(`Lỗi: Không hỗ trợ lệnh "${command}".`);
  }
}

main();
