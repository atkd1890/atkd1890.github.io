# devlog: một site cho thấy việc mình làm mà không lộ việc của ai

Chi tiết dự án. Từ 12/11/2026, đang làm. AI hỗ trợ viết.

Site bạn đang đọc được làm thế nào: design, đồ nghề, quyết định, các khâu deploy và test.

## Tổng quan

**5,7 KB** JavaScript ở trang chủ

**dưới 11 KB** CSS sau nén

**9** khâu mỗi lần deploy

**23** quyết định có ghi lại

**4** workflow

**3** ngôn ngữ

## [Bài viết](https://atkd1890.github.io/2026/posts/)[2 bài`/posts`](https://atkd1890.github.io/2026/posts/)

13/11 [Devlog bản đầu: dựng lại bằng Eleventy, ba ngôn ngữ, tìm trong mọi bài](https://atkd1890.github.io/2026/posts/eleventy-rebuild/)

12/11 [Dựng portfolio trên GitHub khi phần lớn công việc là private](https://atkd1890.github.io/2026/posts/github-native-portfolio/)

## [Quyết định và bài học](https://atkd1890.github.io/2026/decisions/devlog/)[`/decisions/devlog`](https://atkd1890.github.io/2026/decisions/devlog/)

Agent đề xuất và triển khai, người quyết định và duyệt. Lựa chọn lớn nào cũng được ghi lại kèm cái giá phải trả.

Mới nhất

[25 Trạng thái dự án và cây git tự đọc từ GitHub 27/12](https://atkd1890.github.io/2026/decisions/devlog/#d25)[24 Mỗi tuần đọc commit và PR một lần, dùng cho ba việc 27/12](https://atkd1890.github.io/2026/decisions/devlog/#d24)[23 Tốn ít phút GitHub Actions hơn, giữ đủ các lớp kiểm tra 27/12](https://atkd1890.github.io/2026/decisions/devlog/#d23)

Đã phải đổi

04/12 Repo public, code cũng là phần khoe Repo private, chỉ bản build là public

05/12 Mọi commit phải dùng email noreply Chỉ kiểm tra tên tác giả, vì repo đã private

05/12 Chờ auto-merge có sẵn của GitHub Workflow riêng tự chờ CI rồi merge

## Design

Code

#d0c2fe #c8baf6

Design

#f8be97 #f0b68f

Game

#fdb8b4 #f7afab

Produce

#e7baed #dfb2e5

Writing

#e0cb8b #d8c384

Manga

#f8b6d4 #efaecc

Film

#a6d1fd #9ac9fa

Automation

#9bdeb9 #93d6b1

Video

#86dde7 #7ed4de

Shop

#bfd699 #b7ce92

Nền

#f1f0ed #202022

Chữ

#29292b #e9e7e2

Chữ phụ

#62615e #a6a49f

Đường kẻ

#d4d2cd #3c3c3f

Nền dịu

#e5e3df #2b2b2e

Mã trước là bản sáng, mã sau là bản tối. Mỗi lĩnh vực giữ một màu ở mọi trang.

Archivo, một họ chữ cho cả site

40 1771 commit

24 Trang chủ mới

18 Chữ đọc, dòng 1,5

15 Chú thích, nhãn, ngày tháng

Bốn mảnh ghép dùng lại khắp nơi

Code nhãn, luôn có chữ một ô, một commit nút trên nhánh git chân chip, rỗng là chưa có gì

## Kiến trúc

Eleventy sinh trang tĩnh, CSS thuần chỉ đọc màu và cỡ chữ từ phần Design ở trên. Site không gọi mô hình AI nào lúc chạy. Bài do agent soạn có nhãn AI hỗ trợ viết.

Khung **Eleventy** 3.2

Ngôn ngữ **TypeScript** 7.1 **Node** 22.23

Test **Playwright** 1.66 **axe** 4.14 **Lighthouse** 13.9

Giữ code sạch **Prettier** 3.10 **ESLint** 10.17 **Stylelint** 18.3 **html-validate** 11.30

Sơ đồ, tìm kiếm **Mermaid** 12.4 **Pagefind** 1.6

Ảnh chia sẻ **Playwright** 1.66

Chạy ở đâu **GitHub Actions** **GitHub Pages**

Làm cùng **Claude Code** **mise**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 12/11 tới 31/12: 81 0 50 100 81

12/11 07/12 31/12

Commit cộng dồn của devlog.

Đẩy thẳng lên main 31/12 1 commit

**PR 74** tài liệu 28/12 1 commit

**PR 73** sửa lỗi 28/12 1 commit

**PR 70** việc vặt 28/12 1 commit

**PR 69** tài liệu 28/12 1 commit

**PR 68** sửa lỗi 28/12 1 commit

**PR 67** tính năng 28/12 13 commit

**PR 65** tính năng 28/12 1 commit

**12/2026** (phần còn lại), 22 PR 96 commit

**11/2026**, 18 PR 60 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Test

**196** unit test

**53** kịch bản e2e

**≥ 95** điểm Lighthouse, thấp hơn là lỗi

## Khâu deploy

Đọc từ file workflow Deploy. Bước nào hỏng thì dừng ở đó.

push main, mỗi ngày

1. **check** npm run check
2. **Build** npm run build
3. **check-data** node scripts/check-data.js
4. **og** npm run og
5. **budget** npm run budget
6. **Yearly snapshots** nhánh snapshots
7. **Leak guard** node scripts/leak-guard.js
8. **Publish** atkd1890.github.io
9. **Live site** node scripts/check-live.js

GitHub Pages

kiểm tra code build sinh thêm đo bản build chặn lộ dữ liệu đưa ra

| Workflow, Job | Khi nào chạy |
| --- | --- |
| CI check, gitleaks, auto-merge | pull request |
| Deploy gitleaks, build | push, hằng ngày, chạy tay |
| Monitor links | thứ Hai 09:41 JST, chạy tay |
| Snapshot snapshot | 31/12 hằng năm, 12:00 JST, chạy tay |

## Tình trạng

Deploy

Lần gần nhất: 31/12, 10:43, xanh

97 trên 100 lần xanh, 2 lần bị huỷ. 1 lần lỗi đều trong ngày 28/12.

CI

Lần gần nhất: 31/12, 09:08, xanh

89 trên 100 lần xanh, 3 lần bị huỷ. 8 lần lỗi, gần nhất 27/12.

Monitor

Lần gần nhất: 28/12, 16:21, xanh

92 trên 96 lần xanh. 4 lần lỗi đều trong ngày 13 và 14/11.

Snapshot

Lần gần nhất: 27/12, 22:11, xanh

1 trên 1 lần xanh.

Mỗi ô là một lần chạy, từ 12/11 tới nay: xanh, lỗi, bị huỷ. Giờ Nhật.

## Gói vừa cập nhật

31/12 1 gói

28/12 Eleventy 3.2.0

27/12 Stylelint 18.3.0 và 1 gói nữa

25/12 Playwright 1.66.1, html-validate 11.30.0, Lighthouse 13.9.1 và 2 gói nữa

23/12 1 gói

17 lần, 44 gói từ 08/11, do Dependabot mở PR.
