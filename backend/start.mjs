import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import './build.mjs';

const address = 'http://127.0.0.1:8789/';
function openPage() {
  if (process.platform !== 'win32' || process.env.GEMINI_NO_BROWSER === '1') return;
  const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', address], {stdio:'ignore', windowsHide:true});
  browser.on('error', () => console.log('Mở trình duyệt và truy cập ' + address));
  browser.unref();
}

if (!process.env.GEMINI_API_KEY) {
  if (!process.stdin.isTTY) throw new Error('Hãy mở Chay-Gemini.cmd trong File Explorer.');
  console.log('\nDán khóa Gemini bằng Ctrl + V hoặc nhấp chuột phải, rồi nhấn Enter.');
  console.log('Khóa được ẩn và chỉ dùng cho phiên này. Nhấn Ctrl + C để thoát.');
  console.log('Tạo khóa tại https://aistudio.google.com/apikey\n');
  const rl = createInterface({
    input: process.stdin, terminal: true, historySize: 0,
    output: new Writable({write(_chunk, _encoding, done) { done(); }})
  });
  const refresh = () => process.stdout.write('\rKhóa Gemini   ' + (rl.line ? '********  (đã nhập)' : '                    ') + '\r');
  process.stdin.on('keypress', refresh);
  rl.on('SIGINT', () => process.exit(0));
  try {
    while (!process.env.GEMINI_API_KEY) {
      process.stdout.write('Khóa Gemini   ');
      const value = (await rl.question('')).trim();
      if (value && !/\s/.test(value)) process.env.GEMINI_API_KEY = value;
      else console.log('\nChưa nhận được khóa hợp lệ. Hãy sao chép và dán lại.');
    }
  } finally {
    process.stdin.off('keypress', refresh);
    rl.close();
    console.log();
  }
}
const {server} = await import('./local.mjs');
try {
  const ready = once(server, 'listening');
  server.listen(8789, '127.0.0.1');
  await ready;
  console.log('Mở website tại ' + address);
  console.log('Giữ cửa sổ này mở khi sử dụng chatbot. Nhấn Ctrl + C để dừng.');
  openPage();
} catch (error) {
  console.error(error.code === 'EADDRINUSE'
    ? 'Cổng 8789 đã được sử dụng. Hãy đóng cửa sổ Gemini cũ rồi thử lại.'
    : 'Không mở được máy chủ trên máy này. ' + error.code);
  process.exitCode = 1;
}
