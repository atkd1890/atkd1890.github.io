# ai-lab-mac: lab AI trên máy Mac

Chi tiết dự án. Từ 2026, đang làm.

Nơi mình thử công cụ AI trên một máy Mac Studio, thử cho rộng rồi mới chốt dùng gì. Có một dashboard chạy ngay trên máy, theo dõi phiên bản và tình trạng của từng công cụ, cạnh tin mới về AI.

## Tổng quan

**66** commit

**22** bản phát hành

**213** test tự động

## Design

surface

#ffffff #151515

surface-alt

#f2f2f2 #1f1f1f

surface-strong

#e0e0e0 #383838

text-primary

#151515 #ffffff

text-secondary

#4d4d4d #c7c7c7

border-subtle

#c7c7c7 #707070

border-strong

#151515 #ffffff

border-control

#707070 #8c8c8c

interactive

#0066cc #92c5f9

interactive-hover

#003366 #b9dafc

interactive-visited

#5e40be #b6a6e9

on-interactive

#ffffff #151515

focus

#0066cc #92c5f9

brand

#ee0000

status-danger

#b1380b #f0561d

status-caution

#ca6c0f #f5921b

status-warning

#dca614 #ffcc17

status-success

#3d7317 #87bb62

status-info

#5e40be #b6a6e9

status-neutral

#4d4d4d #c7c7c7

status-danger-surface

#ffe3d9 #4c1405

status-caution-surface

#ffe8cc #4d1f00

status-warning-surface

#fff4cc #73480b

status-success-surface

#e9f7df #183301

Mã trước là bản sáng, mã sau là bản tối. Tên màu giữ như trong repo.

## Kiến trúc

Khung **Hono** **htmx**

Ngôn ngữ **TypeScript** **Node** **Bun** **Swift** **Shell**

Dữ liệu **PostgreSQL** **Redis** **ClickHouse** **Qdrant** **MinIO**

AI **LiteLLM** **Langfuse** **Open WebUI**

Chạy ở đâu **Docker** **n8n**

Làm cùng **Claude Code**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 11/05 tới 02/01: 66 0 40 80 66

11/05 06/09 02/01

Commit cộng dồn của ai-lab-mac.

**PR 1** việc vặt 28/12/2026 1 commit

Đẩy thẳng lên main 28/12/2026 2 commit

Đẩy thẳng lên main 25/12/2026 5 commit

Đẩy thẳng lên main 23/12/2026 3 commit

Đẩy thẳng lên main 17/12/2026 2 commit

Đẩy thẳng lên main 13/12/2026 4 commit

Đẩy thẳng lên main 07/12/2026 3 commit

Đẩy thẳng lên main 05/12/2026 1 commit

**12/2026** (phần còn lại) 7 commit

**11/2026** 4 commit

**10/2026** 30 commit

**5/2026** 4 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Test

**213** unit test
