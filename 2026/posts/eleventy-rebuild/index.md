---
title: "Devlog bản đầu: dựng lại bằng Eleventy, ba ngôn ngữ, tìm trong mọi bài"
date: 2026-11-13
field: code
lang: vi
ai_assisted: true
license: CC-BY-4.0
---

Site Jekyll cũ được gỡ hết và dựng lại bằng [Eleventy](https://www.11ty.dev/). Không framework giao diện, không server, không database. Số liệu GitHub được đọc lại mỗi ngày lúc build.

- **Ba ngôn ngữ:** tiếng Việt là mặc định, tiếng Anh ở `/en/`, tiếng Nhật ở `/ja/`. Nút đổi ngôn ngữ dẫn tới đúng trang đang đọc, chạy được cả khi tắt JavaScript.
- **Tìm trong mọi bài:** bảng lệnh ⌘K tìm theo ngôn ngữ của trang, phím `/` mở thẳng ô tìm. Chỉ mục được tạo lúc build bằng [Pagefind](https://pagefind.app/), trình duyệt chỉ tải khi người đọc bắt đầu gõ.
- **Trang dự án:** mỗi dự án có thể có trang riêng, và site có trang kể cách nó được làm, kèm điểm Lighthouse thấp nhất và thời gian build của lần deploy trước.

