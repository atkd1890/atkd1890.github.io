# jxsj-auto-suite: bộ công cụ tự động cho game Kiếm Thế

Chi tiết dự án. Từ 2016, đang làm.

Bộ công cụ tự động cho game Kiếm Thế trên PC, đang viết lại thành bản 2. Phần quyết định nằm trong một app C# test được ngoài game; phần chạy trong game chỉ là một lớp Lua mỏng, hai bên trao đổi qua file.

## Tổng quan

**12** commit

**3** bản phát hành

**2** workflow

**11** test tự động

## Kiến trúc

Khung **.NET**

Ngôn ngữ **Python** **C#** **Lua**

Test **xUnit**

Chạy ở đâu **GitHub Actions**

Làm cùng **Claude Code** **mise**

Đọc từ GitHub: ngôn ngữ, file khai báo và workflow của repo.

## Code

Commit cộng dồn từ 22/12 tới 02/01: 12 0 10 20 12

22/12 28/12 02/01

Commit cộng dồn của jxsj-auto-suite.

Đẩy thẳng lên main 28/12/2026 2 commit

Đẩy thẳng lên main 23/12/2026 3 commit

Đẩy thẳng lên main 22/12/2026 7 commit

Đẩy thẳng lên main 05/08/2018 1 commit

Đẩy thẳng lên main 01/03/2017 1 commit

Đẩy thẳng lên main 09/02/2017 1 commit

Đẩy thẳng lên main 16/01/2017 1 commit

Đẩy thẳng lên main 26/07/2016 1 commit

**main**

Mỗi nhánh là một PR đã nhập về main, nút rỗng là PR còn mở, nút trên main là commit đẩy thẳng. Việc cũ hơn gộp theo tháng.

## Test

**11** unit test

## Khâu deploy

Đọc từ file workflow CI. Bước nào hỏng thì dừng ở đó.

mỗi lần push

1. **Build solution** dotnet build
2. **Run unit tests** dotnet test

kiểm tra code build

| Workflow, Job | Khi nào chạy |
| --- | --- |
| CI dotnet, lua-and-schemas | push, pull request |
| Release Windows Bundle build-release | tag v*, chạy tay |

## Tình trạng

CI

Lần gần nhất: 28/12, 01:31, xanh

9 trên 9 lần xanh.

Mỗi ô là một lần chạy, từ 22/12 tới nay: xanh, lỗi, bị huỷ. Giờ Nhật.
