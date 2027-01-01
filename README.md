# Video hoạt hình Mai bán phở

Bộ dựng video hoạt hình 2D theo file giọng đọc, kèm hai video đã làm.

| Thư mục | Nội dung |
|---|---|
| `video-2/` | Bản mới "Cô gái bán phở chặn xe tải bằng một tay": kịch bản, giọng, cảnh vẽ, video trong `out/` |
| `video-1/` | Bản đầu |
| `nhan-vat.json` | Mẫu nhân vật Mai |
| `cong-cu/` | Script đọc giọng, sửa chữ, so chữ với kịch bản |
| `engine/`, `plugin/` | Bộ vẽ và hướng dẫn gốc |

## Cài trên máy mới

Cần Python 3, Node và ffmpeg.

```
cd engine && npm install
pip install faster-whisper
python go.py doctor
```

Giọng đọc dùng [CIT Voice Studio](https://github.com/Cuongyd196/cit-voice-studio), cài riêng. Mở app ở cổng 8011 (đặt biến `PORT=8011`) rồi chạy script.

## Làm một video mới

1. Tạo thư mục, ví dụ `video-3/`. Viết `kich-ban.txt`, mỗi đoạn cách nhau một dòng trống. Chép `cast.json` và `custom.mjs` từ `video-2/` sang.
2. Đọc giọng: `python cong-cu/doc-giong.py video-3 <thư mục tạm>` (tạo sẵn thư mục con `v2` trong thư mục tạm).
3. Khớp lời: `python engine/go.py align video-3 video-3/giong.wav --lang vi`, rồi `python cong-cu/sua-chu.py video-3`.
4. Xếp cảnh trong `episode.json` (xem mẫu `video-2/xep-canh.py`).
5. Xem thử: `python engine/go.py shots video-3`. Xuất: `render`, `finish`, `thumb`.

Máy nghe tải về lần đầu khoảng 1,6 GB. Trên ổ mạng, đặt `HF_HUB_CACHE` sang thư mục đã có sẵn bộ nghe.

## Bản quyền

- `engine/` và `plugin/` là của Thanh Hải Learn AI (Hoạt hình tự động 1.3.0). Giữ repo này riêng tư, muốn công khai thì xin phép trước.
- Giọng đọc tạo bằng CIT Voice Studio. Khi đăng công khai, điều khoản yêu cầu ghi "Giọng đọc được tạo bằng AI".
