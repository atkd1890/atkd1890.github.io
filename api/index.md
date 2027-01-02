# API cho AI

Mọi thứ trên site đều có bản cho máy đọc. Toàn file tĩnh: không cần key, không cần đăng ký, sinh lại mỗi lần deploy.

## Endpoint

GET /llms.txt

```
# atkd1890.io
> Devlog của một người làm mọi vai: code, design, game, nhạc, truyện, phim.

## Bài
- [Dựng portfolio trên GitHub khi phần lớn công việc là private](/posts/github-native-portfolio/index.md)

## Dữ liệu
- [Bài](/api/posts.json)
- [Dự án](/api/projects.json)
- [Quyết định](/api/decisions.json)
- [Phát hành](/api/releases.json)
- [Số liệu](/api/stats.json)

## Luật dùng
- Ghi nguồn bằng link bài gốc (CC BY 4.0)
- Dự án của khách mang codename, đừng đoán tên thật
```

## Dán câu này cho agent của bạn

```
Đọc https://atkd1890.github.io/llms.txt, rồi trả lời dựa trên các file liệt kê ở đó. Ghi nguồn bằng link bài gốc.
```

## Agent cần biết

- Dự án của khách mang codename, đừng đoán tên thật
- null nghĩa là chưa có dữ liệu, không phải bằng 0
- Nội dung CC BY 4.0, trích thì ghi nguồn

## Độ mới và ngôn ngữ

- Sinh lại mỗi ngày, stats.json ghi giờ sinh gần nhất
- Bản tiếng Anh và tiếng Nhật thêm /en, /ja ở đầu đường dẫn
- Trang nào cũng có thẻ trỏ sang bản Markdown của nó
