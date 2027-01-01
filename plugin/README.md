# Thanh Hải Learn AI · Hoạt hình tự động
Plugin cho Claude, phát hành bởi **Thanh Hải Learn AI**.

Plugin dựng video hoạt hình ra file MP4 theo **file giọng đọc của bạn**, với nhân vật bạn tự thiết kế (người que hoặc con muỗi). Chưa có kịch bản thì plugin viết giúp để bạn thu giọng. Mỗi video có thêm 3 mẫu thumbnail cùng nhân vật.

Plugin không tạo giọng đọc. Có file giọng thì mới dựng video.

## Cần có
- Ứng dụng Claude trên máy tính (Windows hoặc Mac), dùng tab **Code**, tài khoản dùng được Claude Code.
- Internet và khoảng 4 GB ổ đĩa trống.
- File giọng đọc của bạn (mp3, wav, m4a). Chưa có thì xin kịch bản trước rồi thu sau.
- Không cần cài sẵn gì khác. Thiếu phần nào Claude sẽ báo, hỏi bạn rồi cài giúp.

## Cài một lần
1. Tải file `plugin-hoat-hinh-claude.zip`, **không cần giải nén**.
2. Mở Claude, vào trang **Plugins** (Tuỳ chỉnh / Customize), bấm **Add** rồi **Upload plugin**, chọn file zip.
3. Trong danh sách plugin sẽ thấy tên `thanh-hai-learn-ai-hoat-hinh`. Tắt hẳn ứng dụng Claude rồi mở lại.

Không thấy nút Upload plugin: giải nén file vào một chỗ cố định, mở tab Code ngay trong thư mục đó và dán câu này:

> Cài plugin trong thư mục này giúp mình: chạy `claude plugin marketplace add` với đường dẫn đầy đủ của thư mục này, rồi `claude plugin install thanh-hai-learn-ai-hoat-hinh@thanh-hai-learn-ai`. Nếu máy không có lệnh claude thì chép thư mục `skills/hoat-hinh-tu-dong` vào thư mục `.claude/skills` trong thư mục người dùng của mình.

Cách này xong thì mở một phiên mới.

## Dùng
1. Tạo một thư mục trống để chứa video, ví dụ `Video hoat hinh`.
2. Trong tab **Code**, chọn thư mục đó, mở phiên mới và gõ: `Bắt đầu làm video hoạt hình`
3. Trả lời lần lượt: ngôn ngữ, gửi file giọng đọc, **thiết kế nhân vật**, rồi chờ video.

Claude hỏi quyền chạy lệnh thì đọc rồi bấm cho phép. Lần đầu mất thêm vài phút để cài phần còn thiếu và tải bộ nghe giọng (tiếng Việt khoảng 1,6 GB), tất cả nằm trong thư mục video của bạn. File MP4, phụ đề và thumbnail (1280x720) nằm trong thư mục `out`.

Chỉ cần thumbnail thì gõ: `Làm thumbnail hoạt hình`, rồi cho biết tiêu đề và nhân vật. Việc này không cần file giọng.

Nhân vật đã duyệt được lưu lại, video sau dùng tiếp được.

Video dài hoặc nhiều cảnh tốn nhiều hạn mức Claude. Lần đầu nên thử 20 đến 30 giây.
