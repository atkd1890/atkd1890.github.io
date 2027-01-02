# hub: trang giới thiệu atkd1890.me

Chi tiết dự án. Từ 08/11/2026, đang làm. AI hỗ trợ viết.

Trang giới thiệu của mình ở atkd1890.me, có VI, EN và JA. Đây là các khâu mỗi lần push, số commit, số lần lên site và các bài đã viết về nó.

## Tổng quan

**85** commit

**26** lần lên site

**16** bản phát hành

**10** quyết định có ghi lại

**3** workflow

**74** test tự động

## [Bài viết](https://atkd1890.github.io/2026/posts/)[2 bài`/posts`](https://atkd1890.github.io/2026/posts/)

26/12 [Trang chủ mới: một nhân vật đứng giữa màn hình, đổi vai thì đổi cảnh](https://atkd1890.github.io/2026/posts/new-hub-home/)

08/11 [Launch hub: trang chủ parallax, ba ngôn ngữ, sáng và tối](https://atkd1890.github.io/2026/posts/hub-launch/)

## [Quyết định và bài học](https://atkd1890.github.io/2026/decisions/hub/)[`/decisions/hub`](https://atkd1890.github.io/2026/decisions/hub/)

Mới nhất

[10 Tốn ít phút GitHub Actions hơn mà không bỏ lớp kiểm tra nào 27/12](https://atkd1890.github.io/2026/decisions/hub/#d10)[9 Theme theo hệ thống, lựa chọn giữ trong một lượt ghé 26/12](https://atkd1890.github.io/2026/decisions/hub/#d9)[8 Hub đổi sang layout Avatar, thêm ba vai, bỏ Covers 25/12](https://atkd1890.github.io/2026/decisions/hub/#d8)

Đã phải đổi

05/12 PR nào của Dependabot cũng merge tay Bản minor và patch tự merge khi CI xanh

25/12 Trang chủ parallax, mỗi lần cuộn một vai Một nhân vật đứng giữa màn hình, đổi vai thì đổi cảnh

26/12 Lựa chọn sáng tối được nhớ mãi Chỉ nhớ trong một lượt ghé, sau đó lại theo máy

## Design

bg

#fbfbf9 #101214

fg

#15171a #f2f3f1

muted

#5d636b #a3a9b0

line

#dedfda #2b2f33

card

#ffffff #191c1f

accent

#3d6fa5

Mã trước là bản sáng, mã sau là bản tối. Tên màu giữ như trong repo.

## Kiến trúc

Khung **Astro** 7.5

Ngôn ngữ **TypeScript** 6.0 **Node** 22.23

Test **Playwright** 1.66 **axe** 4.14

Giữ code sạch **Prettier** 3.10

Ảnh chia sẻ **Satori** 0.67 **resvg** 2.6

Chạy ở đâu **GitHub Actions** **Cloudflare Pages**

Làm cùng **Claude Code** **mise**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 08/11 tới 31/12: 85 0 50 100 85

08/11 05/12 31/12

Commit cộng dồn của hub.

**PR 23** tài liệu 28/12 1 commit

**PR 22** việc vặt 28/12 1 commit

Đẩy thẳng lên main 28/12 2 commit

**PR 21** CI 27/12 1 commit

**PR 20** CI 27/12 3 commit

Đẩy thẳng lên main 27/12 1 commit

Đẩy thẳng lên main: [Trang chủ mới: đổi vai thì đổi cảnh](https://atkd1890.github.io/2026/posts/new-hub-home/) 26/12 8 commit

Đẩy thẳng lên main 25/12 1 commit

**12/2026** (phần còn lại), 3 PR 11 commit

**11/2026** 58 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Test

**39** unit test

**35** kịch bản e2e

## Khâu deploy

Đọc từ file workflow CI. Bước nào hỏng thì dừng ở đó.

mỗi lần push

1. **Format** npm run format:check
2. **Type-check** npm run typecheck
3. **Unit test** npm test
4. **Build** npm run build
5. **PII scan** npm run pii
6. **E2E và axe** npm run test:e2e
7. **Lighthouse** node

kiểm tra code build đo bản build chặn lộ dữ liệu

| Workflow, Job | Khi nào chạy |
| --- | --- |
| CI check, secrets, auto-merge | push, pull request |
| Monitor links | thứ Hai 11:00 JST, chạy tay |
| Deploy check production | push, thứ Hai 12:00 JST, chạy tay |

## Tình trạng

Deploy check

Lần gần nhất: 28/12, 19:59, xanh

33 trên 36 lần xanh. 3 lần lỗi đều trong ngày 12/11 và 26/12.

Monitor

Lần gần nhất: 28/12, 18:21, xanh

8 trên 8 lần xanh.

CI

Lần gần nhất: 28/12, 11:30, xanh

88 trên 94 lần xanh. 6 lần lỗi đều trong ngày 12/11, 13/11 và 04/12.

Mỗi ô là một lần chạy, từ 08/11 tới nay: xanh, lỗi, bị huỷ. Giờ Nhật.

## Gói vừa cập nhật

27/12 Astro 7.5.3, Playwright 1.66.1, satori 0.67.1

26/12 12 gói font

21/12 satori 0.67.0

20/12 Astro 7.5.2, Playwright 1.66.0, Prettier 3.10.3 và 3 gói nữa

13/12 1 gói

11 lần, 39 gói từ 08/11, do Dependabot mở PR.
