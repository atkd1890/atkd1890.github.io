# ipo-chusen-bot: theo dõi các đợt bốc thăm IPO

Chi tiết dự án. Từ 2026, đang làm.

Gom lịch bốc thăm mua cổ phiếu IPO ở Nhật vào một dashboard để không lỡ hạn. Một IPO được lưu thành nhiều cơ hội, vì mỗi công ty chứng khoán có hạn nộp và luật bốc thăm riêng.

## Tổng quan

**13** commit

**7** lần lên site

**8** bản phát hành

**2** workflow

**16** test tự động

## Design

bg

#0a0d12

surface-deep

#070b10

surface-inset

#0b1118

surface-sunken

#0d131b

surface

#111720

surface-2

#151d28

surface-hover

#101a26

accent-soft

#19283a

accent-subtle

#0d1826

line

#263241

line-strong

#3a5068

text

#e8edf3

text-2

#c7d5e6

muted

#8d99a8

faint

#4a5a6a

accent

#5aa7ff

ok

#2dd48f

danger

#ff5c7a

warn

#f2bb46

accent-text

#bcd8ff

warn-text

#ffe2a3

danger-text

#ffc4cf

Tên màu giữ như trong repo. Dự án chỉ có một theme.

## Kiến trúc

Khung **Flask**

Ngôn ngữ **Python** **JavaScript** **CSS**

Dữ liệu **PostgreSQL** **SQLAlchemy** **Beautiful Soup**

Test **pytest**

Giữ code sạch **Ruff**

Chạy ở đâu **GitHub Actions** **Docker** **n8n**

Làm cùng **Claude Code** **mise**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 09/08 tới 02/01: 13 0 10 20 13

09/08 21/10 02/01

Commit cộng dồn của ipo-chusen-bot.

**PR 1** việc vặt 28/12/2026 1 commit

Đẩy thẳng lên main 28/12/2026 2 commit

Đẩy thẳng lên main 23/12/2026 1 commit

Đẩy thẳng lên main 03/12/2026 1 commit

Đẩy thẳng lên main 19/10/2026 1 commit

Đẩy thẳng lên main 18/10/2026 3 commit

Đẩy thẳng lên main 17/10/2026 1 commit

Đẩy thẳng lên main 02/09/2026 1 commit

**8/2026** 2 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Test

**16** unit test

## Khâu deploy

Đọc từ file workflow Build and Publish Docker Image. Bước nào hỏng thì dừng ở đó.

mỗi lần push

1. **Lint** ruff
2. **Test** pytest
3. **Build and push Docker image** docker push

kiểm tra code đưa ra

| Workflow, Job | Khi nào chạy |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | chạy tay |

## Tình trạng

Build and Publish Docker Image

Lần gần nhất: 28/12, 00:50, xanh

7 trên 7 lần xanh.

Mỗi ô là một lần chạy, từ 09/08 tới nay: xanh, lỗi, bị huỷ. Giờ Nhật.
