---
title: Dựng portfolio trên GitHub khi phần lớn công việc là private
date: 2026-11-12
updated: 2026-12-28
field: code
lang: vi
ai_assisted: true
license: CC-BY-4.0
---

Nghề của mình đi qua bốn giai đoạn: mobile, indie game, hệ thống, và bây giờ là AI. Nhưng nếu bạn mở tài khoản GitHub của mình ra, bạn sẽ thấy gần như không có gì. Phần lớn công việc nằm trong repo private, repo của công ty, hoặc dưới hợp đồng không cho công khai.

Một portfolio kiểu thông thường là danh sách repo public và vài dòng mô tả. Với mình, cách đó không dùng được. Câu hỏi đặt ra từ đầu là: **làm sao cho người xem thấy đủ năng lực, khi phần lớn bằng chứng không được phép đưa ra?**

Site này, devlog này, là câu trả lời. Bài này kể nó được thiết kế thế nào.

## Điểm chính

- **GitHub làm mọi vai trò**: repo là CMS, API là nguồn dữ liệu, Actions là CI, Pages là hosting. Không có server, không có database.
- **Riêng tư ngay từ thiết kế**: site chỉ hiện những gì được khai báo; dự án private xuất hiện dưới codename; tên repo thật nằm trong secret; mọi bản build đi qua một "leak guard" trước khi lên mạng.
- **Bằng chứng theo tầng**, từ con số tổng hợp tới code thật, thay cho một danh sách repo.
- **Làm như một team**: unit test, e2e, kiểm tra accessibility và ngân sách hiệu năng chặn trước mỗi lần merge. Số mới nhất nằm ở [Site này được làm thế nào?](https://atkd1890.github.io/2026/colophon/)
- **Nhẹ**: trang chủ chỉ tải vài KB JavaScript, có 3 ngôn ngữ, sáng và tối, và một hộp tìm mở bằng ⌘K.

## Bốn nguyên tắc

Trước khi viết dòng code nào, mình chốt bốn nguyên tắc. Mọi quyết định phía sau đều quay về chúng.

1. **Chỉ hiện những gì được khai báo.** Site không tự liệt kê repo. Muốn một dự án xuất hiện, phải thêm nó vào một file khai báo duy nhất là `showcase.yml`.
2. **Dự án private dùng codename.** Tên repo thật không bao giờ xuất hiện trên site, trong code của site, hay trong log CI.
3. **Repo private chỉ đóng góp con số.** Không có dòng code nào từ repo private đi ra ngoài.
4. **Code thật là đồ mới.** Phần code người xem đọc được là những thứ làm mới, public từ đầu: thư viện tách ra, tool nhỏ.

## Bằng chứng theo tầng

Thay vì một danh sách repo, mỗi dự án được trình bày ở một "tầng bằng chứng", từ yếu tới mạnh:

| Tầng | Hình thức | Lộ gì |
| --- | --- | --- |
| Số liệu | Ngôn ngữ, lượt đóng góp theo năm, heatmap | Chỉ con số |
| Thẻ dự án | Codename, giai đoạn, lĩnh vực, vai trò, stack, năm | Metadata đã duyệt |
| Chi tiết dự án | Bối cảnh, ràng buộc, kiến trúc, quyết định, kết quả có số | Tư duy, không code |
| Đoạn trích | Đoạn code ngắn viết lại để minh hoạ một pattern | Kỹ năng, không IP |
| Demo | Video, bản build chơi được | Sản phẩm, không source |
| Mã nguồn mở, tool | Thư viện tách ra, tool HTML một file | Code thật |

Một dự án freelance cho khách hàng có thể chỉ dừng ở tầng thẻ: lĩnh vực, quy mô, vai trò. Một design system dùng chung cho mọi repo của mình có thể đi tới trang chi tiết dự án. Mỗi tầng lộ thêm một chút, và mình chọn tầng cho từng dự án.

## GitHub làm mọi vai trò

Toàn bộ site chạy trên những thứ GitHub đã có sẵn. Không có thành phần nào phải tự vận hành.

Kiến trúc: issue và PR là CMS, Actions kiểm tra và build, API cấp số liệu, Pages phục vụ site

Kiến trúc: issue và PR là CMS, Actions kiểm tra và build, API cấp số liệu, Pages phục vụ site

- **CMS là repo.** Một ý tưởng bài viết là một issue. Một bản nháp là một pull request. Merge là xuất bản. Mọi thay đổi nội dung đều là một diff có thể review.
- **Nguồn dữ liệu là GitHub API.** Mỗi ngày một lần, Actions đọc số liệu qua GraphQL rồi build lại site, nên trang chủ luôn có số mới mà không ai phải bấm gì.
- **CI là Actions.** Mỗi pull request phải qua đủ các cửa: định dạng, kiểu dữ liệu, unit test, e2e, accessibility, ngân sách hiệu năng, quét secret, và leak guard.
- **Hosting là Pages**: Actions build trong repo private rồi chỉ đẩy HTML đã build sang một repo public.

Generator là [Eleventy](https://www.11ty.dev/), với Nunjucks và CSS thuần. Không có framework UI; JavaScript chỉ có ở nơi cần tương tác, và chỉ tải ở trang dùng tới nó.

## Riêng tư ngay từ thiết kế

Đây là phần quan trọng nhất của cả hệ thống. Dữ liệu từ repo private đi qua nhiều lớp trước khi chạm tới HTML:

đọc vào xử lý build có thể chặn đưa ra

GitHub API **Đọc metadata** ngôn ngữ, ngày, lượt đóng góp showcase.yml **Gắn codename** tên thật nằm trong secret **whitelist()** chỉ giữ trường được phép Markdown **Build** Eleventy, Mermaid, Pagefind HTML, RSS, ảnh OG denylist trong secret **Leak guard** quét HTML, ảnh, tên tác giả commit log chỉ có file:dòng **Deploy** mỗi lần merge và mỗi ngày GitHub Pages

### Codename, và tên thật nằm trong secret

File khai báo dự án được commit cùng code của site. Nếu nó chứa tên repo thật thì chính nó đã là một chỗ lộ. Vì vậy trường `repo` chỉ được nhận hai giá trị:

```
- codename: signal-desk
  repo: '@secret' # hoặc null. Không bao giờ là tên thật.
  era: ai
  domain: Bot tín hiệu cho tài chính cá nhân
  evidence: [card, case-study]
```

Bảng nối codename với repo thật nằm trong một GitHub secret. Bộ kiểm tra schema từ chối mọi giá trị khác, nên ghi nhầm tên thật vào file là build fail ngay.

### Token chỉ đọc, chia theo chủ sở hữu

Để đọc số liệu từ repo private, site cần token chỉ có quyền đọc. Repo trong tài khoản cá nhân dùng chung một token, đọc được cả file để lấy phiên bản đồ nghề. Repo trong organization của công ty và khách dùng token riêng: thấy tên repo, ngôn ngữ, ngày tháng, lần chạy CI và pull request, nhưng **không mở được file code**. Lượt đóng góp theo năm lấy từ contribution calendar công khai, vốn đã đếm cả việc trong repo private dưới dạng con số.

Chừng đó vẫn đủ để biết mỗi dự án có bao nhiêu commit mỗi ngày, vì GitHub đếm sẵn con số đó. Nếu token bị lộ, cái mất nhiều nhất là code trong tài khoản cá nhân, không phải mã nguồn trong các organization.

### Whitelist, rồi mới tới template

Mọi dữ liệu từ API đi qua một hàm `whitelist()` dựng lại payload chỉ từ những trường được phép, và mọi số liệu được gắn theo codename trước khi template nhìn thấy. Một trường lạ có lọt vào response của API cũng không thể đi tiếp.

### Leak guard

Lớp cuối cùng chạy trên chính output: toàn bộ HTML đã build, file Markdown thay đổi trong pull request, và cả thông tin tác giả của commit. Nó chặn:

- **tên repo private**, khớp theo nguyên từ để một từ thông dụng trong văn xuôi không bị chặn nhầm;
- **danh sách chuỗi cấm** (tên công ty, khách hàng, thông tin liên lạc cá nhân), khớp không phân biệt hoa thường và **không phân biệt dấu**, nên "Nguyễn" và "nguyen" được coi là một;
- **EXIF** trong ảnh, vì ảnh chụp có thể mang theo toạ độ GPS;
- **tên tác giả commit** khớp danh sách chuỗi cấm.

Danh sách chuỗi cấm nằm trong secret, và khi chặn, leak guard chỉ in ra tên file, số dòng và số thứ tự của luật, **không bao giờ in giá trị bị khớp**, vì log là chỗ dễ bị chép đi nơi khác nhất. Mỗi lần CI chạy, nó còn tự cài một chuỗi "canary" vào một bản build giả để chứng minh mình vẫn bắt được.

Bạn có thể thử ngay dưới đây, với một danh sách cấm giả:

**Bị chặn:** luật 1 (mục cấm), luật 2 (mục cấm).

| Luật | Loại | Giá trị giả |
| --- | --- | --- |
| 1 | mục cấm | Acme Holdings |
| 2 | mục cấm | Nguyễn Văn A |
| 3 | mục cấm | 090-1234-5678 |
| 4 | tên repo của khách | secret-billing-api |

Thử bỏ dấu, viết hoa, hoặc viết `secret-billing-api` vào giữa câu: kết quả vẫn như nhau.

## Số liệu mà không lộ gì

Trang [Số liệu](https://atkd1890.github.io/2026/stats/) chỉ có con số: lượt đóng góp 12 tháng qua, số ngày có hoạt động, số commit và số lần lên site theo ngày, và những gì đang chạy phía sau site. Mỗi biểu đồ có kèm mô tả bằng chữ cho trình đọc màn hình.

Khi không có token (ví dụ một pull request từ fork), build dùng một bản snapshot chỉ chứa con số tổng hợp. Site không bao giờ crash vì thiếu dữ liệu.

## Craft

Một portfolio của engineer nên được làm kỹ như một sản phẩm. Vài chi tiết:

- **Design riêng của devlog**: nền xám ấm, một font Archivo, và 10 màu pastel. Mỗi lĩnh vực và mỗi dự án giữ một màu cố định ở mọi trang.
- **Biểu đồ vẽ sẵn lúc build** bằng HTML và SVG, nên trang không cần JavaScript để hiện hình.
- **Hộp tìm ⌘K** để đi tới bất kỳ đâu, kèm phím tắt `g h`, `g b`, `/`, `?`.
- **Ba ngôn ngữ**: tiếng Việt mặc định, tiếng Anh ở `/en/`, tiếng Nhật ở `/ja/`. Nút đổi ngôn ngữ đưa tới đúng trang đó ở ngôn ngữ kia, kể cả khi tắt JavaScript.
- **Accessibility có kiểm tra tự động**: axe chạy trên các trang ở cả sáng và tối, và một bài test đọc bảng token màu để chắc mọi cặp chữ/nền đạt tỷ lệ tương phản WCAG AA.
- **Nhẹ**: ngân sách JavaScript, CSS và HTML được kiểm tra trong CI, vượt là không merge được.

## Làm như một team, dù chỉ có một người

Site này được làm để chứng minh một người có thể đảm nhận mọi vai trò, không chỉ viết code. Vì vậy mỗi việc trong roadmap được gắn một vai trò (design, engineering, DevOps, QA, security, marketing, PM), và mỗi vai trò có "định nghĩa hoàn thành" riêng.

Cụ thể, mọi thay đổi đi qua pull request và chỉ merge được khi các kiểm tra đều xanh. Mỗi quyết định có ảnh hưởng lâu dài được ghi thành một ADR: vì sao chọn GitHub-native, vì sao tên repo nằm trong secret, vì sao leak guard là bắt buộc, vì sao token chỉ được đọc, mức riêng tư, và ba ngôn ngữ. Tất cả nằm ở trang [Quyết định](https://atkd1890.github.io/2026/decisions/).

## Làm cùng AI

Phần lớn code và tài liệu của site được làm cùng Claude Code, theo một cách phân vai rõ ràng: agent đề xuất và triển khai, người quyết định và duyệt. Những quyết định về mức riêng tư, về những gì được hiện ra, về giọng văn, luôn là của người.

Ranh giới được viết thành luật: site không bao giờ gọi một mô hình AI và không giữ secret của agent. Agent viết bài sau này sẽ sống ở một repo private riêng và chỉ được phép mở pull request; nó đi qua đúng những cửa kiểm tra như mọi thay đổi khác. Bài nào do agent soạn, như chính bài này, đều có nhãn "AI hỗ trợ viết" ở đầu trang.

## Tiếp theo

- **Chi tiết dự án** cho từng dự án, theo khung bối cảnh, ràng buộc, kiến trúc, quyết định, kết quả, bài học.
- **Agent viết blog**: TIL, link hay và build log hằng tuần, mỗi bài là một pull request chờ duyệt.
- **Series benchmark**: mỗi mô hình AI mới dựng cùng một prototype game theo một đề bài cố định, chấm theo cùng một bộ tiêu chí.

Nếu muốn theo dõi, feed ở [/feed.xml](https://atkd1890.github.io/2026/feed.xml).

