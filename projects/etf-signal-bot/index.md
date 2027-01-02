# etf-signal-bot: tín hiệu ETF hai lần mỗi ngày

Chi tiết dự án. Từ 2026, đang làm.

Bot phân tích ETF Nhật và Mỹ rồi gửi tín hiệu qua Telegram hai lần mỗi ngày. Điểm số tính bằng luật cố định trong Python; AI chỉ được xác nhận, hạ bậc hoặc loại tín hiệu mua, không chặn được tín hiệu bán.

## Tổng quan

**48** commit

**26** lần lên site

**22** bản phát hành

**2** workflow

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

Dữ liệu **PostgreSQL** **SQLAlchemy** **pandas**

Chạy ở đâu **GitHub Actions** **Docker** **n8n**

Làm cùng **Claude Code** **mise**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 15/04 tới 02/01: 48 0 30 60 48

15/04 24/08 02/01

Commit cộng dồn của etf-signal-bot.

Đẩy thẳng lên main 28/12/2026 2 commit

Đẩy thẳng lên main 23/12/2026 1 commit

Đẩy thẳng lên main 03/12/2026 1 commit

Đẩy thẳng lên main 19/10/2026 1 commit

Đẩy thẳng lên main 18/10/2026 3 commit

Đẩy thẳng lên main 17/10/2026 3 commit

Đẩy thẳng lên main 19/08/2026 2 commit

Đẩy thẳng lên main 13/08/2026 1 commit

**8/2026** (phần còn lại) 8 commit

**6/2026** 10 commit

**5/2026** 13 commit

**4/2026** 3 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Khâu deploy

Đọc từ file workflow Build and Publish Docker Image. Bước nào hỏng thì dừng ở đó.

mỗi lần push

1. **Build and push Docker image** docker push

đưa ra

| Workflow, Job | Khi nào chạy |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | chạy tay |

## Tình trạng

Build and Publish Docker Image

Lần gần nhất: 18/10, 00:19, xanh

26 trên 26 lần xanh.

Mỗi ô là một lần chạy, từ 22/05 tới nay: xanh, lỗi, bị huỷ. Giờ Nhật.
