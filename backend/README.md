# Trợ lý bản quyền dùng Gemini

## Chạy riêng trên Windows

1. Mở [Google AI Studio](https://aistudio.google.com/apikey), đăng nhập, chọn dự án Free Tier và tạo khóa Gemini. Kiểm tra [hạn mức](https://aistudio.google.com/rate-limit) của dự án. Không bật thanh toán nếu chỉ muốn dùng miễn phí.
2. Chạy file `Chay-Gemini.cmd` ở thư mục gốc. Dán khóa ở dòng nhập ẩn rồi nhấn Enter. Khóa chỉ dùng trong phiên chạy. Không dán khóa vào cuộc trò chuyện, mã nguồn hoặc GitHub.
3. Khi cửa sổ báo đã mở máy chủ, truy cập [website trên máy](http://127.0.0.1:8789/). Thử hỏi “DRM giúp nhà xuất bản quản lý sách số như thế nào?”. Câu trả lời dựa trên tài liệu có số trích dẫn. Gemini cũng trả lời câu hỏi kiến thức chung, kể cả khi không có bài viết liên quan. Lời chào được xử lý ngay trên máy. Câu hỏi trùng mục hỏi đáp được xử lý trực tiếp.
4. Nhấn Ctrl+C để dừng. Mở trực tiếp index.html vẫn dùng bộ trả lời có sẵn.

Trình khởi động dùng Node.js đi kèm Codex trên máy này hoặc Node.js 22 trở lên. Không cần cài thư viện bổ sung để chạy thử. Máy chủ chỉ lắng nghe trên địa chỉ loopback.

## Dữ liệu và phạm vi

Mỗi lần chạy, build.mjs đọc bài viết và mục hỏi đáp của website. Khi dùng Gemini, máy chủ chọn tối đa bốn bài và ba mục hỏi đáp theo từ khóa. Chỉ gửi câu hỏi, câu hỏi Gemini thành công trước đó trong cùng trang và đoạn trích cho Google. Giao diện ghép liên kết theo mã tài liệu trong kết quả. Các liên kết chỉ đến nguồn tham khảo, không chứng minh câu trả lời chính xác về pháp luật. Trợ lý không tra cứu luật trực tuyến. Khi API lỗi hoặc hết hạn mức, giao diện dùng dữ liệu tại chỗ.

Bản miễn phí có thể dùng dữ liệu gửi lên để cải thiện sản phẩm. Không gửi dữ liệu cá nhân, tài liệu mật hoặc thông tin nhạy cảm. Bộ lọc email và chuỗi số chỉ giúp giảm rủi ro. Xem [điều khoản Gemini](https://ai.google.dev/gemini-api/terms) trước khi dùng, nhất là giới hạn độ tuổi, địa lý và mục đích sử dụng. Không bật dịch vụ Gemini cho website hướng tới hoặc có khả năng được người dưới 18 tuổi truy cập. Khi chưa đáp ứng các điều kiện này, giữ bản công khai ở chế độ trả lời có sẵn.

## Cloudflare Worker cho website đủ điều kiện

Sử dụng Node.js 22 trở lên và tài khoản Cloudflare. Từ thư mục backend chạy các lệnh sau. Wrangler sẽ hỏi khóa khi chạy lệnh cuối.

```sh
node build.mjs
node --test worker.test.mjs
npx wrangler login
npx wrangler deploy
npx wrangler secret put GEMINI_API_KEY
```

Đặt `copyrightWorkerUrl` trong `js/site-interactions.js` thành địa chỉ HTTPS công khai của Worker kèm đường dẫn `/api/copyright`. Chỉ nhập URL, tuyệt đối không nhập khóa. Cập nhật GitHub Pages và thử lại. Để trống biến này để tắt Gemini trên Pages. Cập nhật `ALLOWED_ORIGINS` và `SITE_URL` trong `wrangler.toml` nếu đổi tên miền hoặc đường dẫn. Triển khai lại Worker mỗi khi cập nhật bộ bài viết.

Bộ giới hạn theo IP và tổng tại từng điểm Cloudflare giúp giảm lạm dụng, không phải giới hạn thanh toán. Mô hình sử dụng là [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-flash-lite). Gói miễn phí phụ thuộc vào dự án gắn với khóa. Không có cơ chế tự đổi sang khóa hoặc mô hình trả phí trong mã.
