# Làng Lươn — Tiệc Nhà Phú Hộ

Game đấu trí chơi đơn lấy cảm hứng từ làng quê Việt Nam, với đồ họa pixel và âm thanh tạo bằng code.

**[Chơi ngay](https://phuoctri1603.github.io/luon-village/)** · Alpha 0.8 release candidate

## Cách chơi
Bạn là Mèo Mun, dự tiệc cùng năm NPC. Chọn H (mặc định 3), giữ cố định trong 10 lượt. Mỗi lượt chọn lời hứa hoặc không hứa, rồi chọn giữ chữ tín (C) hoặc lật kèo (D). Bảng lợi tức ghi tiền của bạn / đối thủ. Người nhiều tiền nhất thắng, đồng hạng được ghi nhận. Danh tiếng và bốn kết cục là thành tích riêng, không thay đổi payoff.

Âm thanh mặc định tắt. Sổ kết cục và thiết lập âm lượng lưu trên trình duyệt; không có tài khoản hay đồng bộ thiết bị. Trận đang chơi không được lưu khi tải lại trang.

## Development
```bash
npm install
npm run dev
npm run check
npm test
npm run build
```
Phaser 3, TypeScript, Vite; GitHub Pages base /luon-village/. No backend required for solo. Multiplayer code is retained but deferred and not initialized. Original Trust Garden economy and approved bot policies remain unchanged. See docs/game-design.md, docs/roadmap.md and docs/release-checklist.md.
