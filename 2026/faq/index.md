# FAQ

Mười câu mà người mở site này lần đầu có thể hỏi.

## Về việc mình làm

### Sao gần như không thấy repo public nào?

Phần lớn công việc nằm trong repo private, repo của công ty, hoặc dưới hợp đồng không cho công khai. Site này cho thấy số liệu của chúng, không cho thấy code.

Căn cứ: [quyết định 2](https://atkd1890.github.io/2026/decisions/devlog/#d2) [quyết định 15](https://atkd1890.github.io/2026/decisions/devlog/#d15)

### Vậy tin vào đâu?

Vào con số có nguồn. Commit, ngày tạo, ngôn ngữ và quy trình đều đọc thẳng từ GitHub lúc build, không ai gõ tay.

Căn cứ: [quyết định 17](https://atkd1890.github.io/2026/decisions/devlog/#d17)

### Codename là gì?

Tên thay cho tên thật của một dự án làm cho khách, vì có hợp đồng. File khai báo từ chối tên thật, và mỗi lần deploy đều có một bước quét để chắc là không lọt.

Căn cứ: [quyết định 3](https://atkd1890.github.io/2026/decisions/devlog/#d3) [quyết định 15](https://atkd1890.github.io/2026/decisions/devlog/#d15)

## Về site này

### Bài ở đây do người hay AI viết?

Cả hai. Agent đề xuất và soạn nháp, người quyết định và duyệt. Bài do agent soạn có nhãn AI hỗ trợ viết.

### Số liệu mới tới đâu?

Đọc lại mỗi ngày một lần, và mỗi lần có thay đổi được merge.

Căn cứ: [quyết định 1](https://atkd1890.github.io/2026/decisions/devlog/#d1)

### Sao không có server hay database?

Để không có gì phải trông. Tìm kiếm, ảnh chia sẻ và sơ đồ đều làm sẵn lúc build, GitHub chỉ việc phát file tĩnh.

Căn cứ: [quyết định 1](https://atkd1890.github.io/2026/decisions/devlog/#d1) [quyết định 8](https://atkd1890.github.io/2026/decisions/devlog/#d8)

### Site có theo dõi người đọc không?

Không có script đo lường nào. Trình duyệt chặn mọi script không phải của site.

Căn cứ: [quyết định 8](https://atkd1890.github.io/2026/decisions/devlog/#d8)

## Dùng lại và liên hệ

### Dùng lại bài và code được không?

Được. Bài theo CC BY 4.0, chỉ cần ghi nguồn. Code trong bài theo MIT.

### Cho agent của tôi đọc site này được không?

Được, có sẵn bản cho máy đọc, không cần key. Xem [API cho AI](https://atkd1890.github.io/2026/api/).

### Liên hệ thế nào?

Email [hi@atkd1890.me](mailto:hi@atkd1890.me).
