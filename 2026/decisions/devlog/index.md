# Quyết định của devlog

Mỗi lựa chọn lớn được ghi lại lúc chọn, rồi đọc lại sau một thời gian xem còn đúng không.

## Bối cảnh

Nghề của mình đi qua bốn giai đoạn: mobile, indie game, hệ thống, và bây giờ là AI. Nhưng nếu bạn mở tài khoản GitHub của mình ra, bạn sẽ thấy gần như không có gì. Phần lớn công việc nằm trong repo private, repo của công ty, hoặc dưới hợp đồng không cho công khai.

## Ràng buộc

- Tên khách hàng và repo của họ không được xuất hiện ở bất cứ đâu, kể cả trong log CI
- Không có server hay database phải trông
- Một người làm mọi vai, từ design tới vận hành
- Agent được viết bài nhưng không giữ secret của site

## Sơ đồ quyết định

Quyết định 13 làm đổi quyết định 5; Quyết định 15 làm đổi quyết định 5; Quyết định 14 làm đổi quyết định 6; Quyết định 15 làm đổi quyết định 7; Quyết định 12 làm đổi quyết định 10; Quyết định 20 làm đổi quyết định 14

[5](#d5)[6](#d6)[7](#d7)[8](#d8)[9](#d9)[10](#d10)[12](#d12)[13](#d13)[14](#d14)[15](#d15)[16](#d16)[17](#d17)[18](#d18)[19](#d19)[20](#d20)[21](#d21)[22](#d22)[23](#d23)[24](#d24)[25](#d25)

đang dùng 15 đã sửa 7 đã thay 1 làm đổi dựa vào

## Mọi quyết định

25 Trạng thái dự án và cây git tự đọc từ GitHub 27/12 Chưa nhìn lại

Bối cảnh

Trạng thái gõ tay nên sai dần, và hình vẽ mọi dự án như nhánh của một main chung thì không ai đọc được.

Chọn

Commit cuối quyết định đang làm hay tạm nghỉ, archive trên GitHub là lưu trữ. Trang Dự án thành dòng thời gian, cây git về trang của từng dự án.

Đã loại

Giữ trạng thái gõ tay Vẽ từng commit

Cái giá

Chỉ lấy loại của PR, không lấy tiêu đề, nên cây kín đáo hơn nhưng kém rõ hơn.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

24 Mỗi tuần đọc commit và PR một lần, dùng cho ba việc 27/12 Chưa nhìn lại

Bối cảnh

Số liệu thì site tự hiện, còn bài viết, ghi chú phát hành và lời giới thiệu dự án phải có người viết. Chất liệu nằm sẵn trong commit nhưng không ai ngồi đọc lại.

Chọn

Một script gom commit và PR từ lượt trước, che tên khách ngay lúc đọc. Claude đề xuất cả ba thứ, mình chọn và duyệt.

Đã loại

Chạy trên GitHub Actions hay Cloudflare Worker Chọn chủ đề theo số dòng hay số commit

Cái giá

Chỉ chạy khi máy bật, và danh sách từ của khách phải tự bổ sung.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

23 Tốn ít phút GitHub Actions hơn, giữ đủ các lớp kiểm tra 27/12 Chưa nhìn lại

Bối cảnh

Repo private có 2.000 phút miễn phí mỗi tháng. Hai site nhỏ đã dùng gần 1.200 phút trong 27 ngày, nhiều phút trong đó chỉ để chờ hoặc do làm tròn.

Chọn

Để GitHub chờ thay vì giữ máy, chạy việc nhẹ trên máy nhỏ, lấy ảnh chia sẻ từ cache, cập nhật gói mỗi tháng, và thôi gọi site mỗi 6 giờ xem còn sống không.

Đã loại

Bỏ bớt test hoặc quét secret Mở mã nguồn để Actions miễn phí

Cái giá

Site sập ngoài lúc deploy thì không có gì tự báo. PR chỉ sửa tài liệu không chạy test trình duyệt, nên lỗi giao diện có thể lộ muộn một PR.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

22 Mọi dự án có trang chi tiết 27/12 Chưa nhìn lại

Bối cảnh

Chỉ hub và devlog có trang chi tiết, dù repo khác cũng có workflow, test và bảng màu.

Chọn

Đọc tên workflow, tên khâu, số test và mã màu của mọi repo cá nhân và studio, xếp vào một khung chung. Dự án công ty và khách chỉ hiện kiến trúc và con số. Phần không có dữ liệu thì ẩn.

Đã loại

Khai tay từng dự án Hiện cả tên workflow và tên khâu của công ty và khách

Cái giá

Tên workflow và tên khâu của repo private thành chữ công khai, và mỗi lần dựng gọi GitHub nhiều hơn.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

21 Quyết định của mọi dự án, một khung cho trang dự án 27/12 Chưa nhìn lại

Bối cảnh

Trang Quyết định chỉ có devlog dù repo khác cũng ghi lại quyết định. Trang kể cách làm site thì trùng với trang dự án devlog.

Chọn

Đọc số, ngày và tiêu đề của ADR trong mọi repo. Dự án của công ty và của khách chỉ hiện con số. Cách làm site gộp vào trang dự án devlog.

Đã loại

Lấy cả nội dung quyết định của repo private Đếm cả plan của từng việc và quyết định trên Notion

Cái giá

Tiêu đề giữ nguyên ngôn ngữ trong repo, và quyết định trong repo của organization cập nhật mỗi tuần, chậm hơn repo khác.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

20 Một luật cho mọi repo 27/12 Chưa nhìn lại

Bối cảnh

Lần deploy và đồ nghề chỉ đếm cho hub và devlog, còn mỗi dự án một màu thì 10 màu không đủ cho 19 dự án.

Chọn

Màu theo phạm vi dự án. Deploy nhận theo tên workflow. Đồ nghề đọc từ file của từng repo, chỉ hiện tên có trong một danh mục chung.

Đã loại

Khai tay workflow và đồ nghề cho từng repo Hiện mọi gói tìm thấy

Cái giá

Công nghệ chưa có trong danh mục thì không hiện, và workflow deploy đặt tên lạ thì không được đếm.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai. Làm đổi [quyết định 14](#d14).

19 Một token chỉ đọc cho mọi repo 27/12 Chưa nhìn lại

Bối cảnh

Hub từng cần một token riêng, có từ lúc site chỉ đọc hai repo.

Chọn

Một token chỉ đọc cho mọi repo cá nhân, đọc được cả file, và một token cùng quyền cho studio. Token cho organization của công ty và khách không mở được file code.

Đã loại

Token riêng cho hub Cho đọc cả file code của công ty và khách

Cái giá

Token lộ thì mất code của các repo cá nhân.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

18 Vào nhánh chính là đã phát hành 27/12 Chưa nhìn lại

Bối cảnh

Bản phát hành dựa vào nhãn gắn tay trong bài viết, nên commit đã chạy thật vẫn hiện là chưa phát hành.

Chọn

Commit trên nhánh chính là đã phát hành, PR đang mở là chưa. Mọi dự án tính như nhau, không gắn nhãn tay.

Đã loại

Chờ bản đóng gói trên GitHub Chỉ tính PR đã merge

Cái giá

Ngoài hub và devlog, site không biết bản đó đã chạy ở đâu chưa.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

17 Đếm commit của mọi dự án 27/12 Chưa nhìn lại

Bối cảnh

Site chỉ đếm commit của hub và devlog, trong khi phần lớn công việc nằm ở chỗ khác.

Chọn

Lấy số commit mỗi ngày mà GitHub tính sẵn cho từng repo. Token vẫn chỉ đọc metadata.

Đã loại

Cho token đọc được code để tự đếm Một chương trình bên ngoài đếm rồi gửi số sang

Cái giá

Chỉ có số của 52 tuần gần nhất, và tính cả commit của bot.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

16 Việc vận hành về một hệ chung, không có repo riêng 27/12 Chưa nhìn lại

Bối cảnh

Agent soạn bài và đồng bộ dữ liệu cần secret, site thì không nên giữ. Hệ chạy việc chung cho mọi site đang lên kế hoạch.

Chọn

Chờ hệ chung. Trước mắt, một tác vụ hằng tuần trên máy của mình gợi ý bài, mình chọn và duyệt.

Đã loại

Tạo repo vận hành riêng cho site này

Cái giá

Máy tắt thì tuần đó không có gợi ý.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai.

15 Chỉ việc của khách mới dùng codename 27/12 Chưa nhìn lại

Bối cảnh

Mọi repo private đều phải có codename, kể cả repo của chính mình. Biết tên một repo private cũng không vào được, còn việc của khách thì có hợp đồng.

Chọn

Repo của mình tự lên site với tên thật. Repo của khách giữ codename, và leak guard chỉ dò tên của chúng.

Đã loại

Codename cho tất cả, thêm tiền tố theo nhóm

Cái giá

Mọi người biết tên các repo private của mình.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai. Làm đổi [quyết định 2](#d2), [quyết định 3](#d3), [quyết định 5](#d5), [quyết định 7](#d7).

14 Devlog có design system riêng 27/12 Chưa nhìn lại

Bối cảnh

Site ghi việc của cả mười lĩnh vực nhưng vẫn mặc giao diện của một lĩnh vực trên atkd1890.me.

Chọn

Vẽ lại từ đầu, một màu cho mỗi lĩnh vực, và chỉ giữ những trang tĩnh hoặc tự gen từ GitHub.

Đã loại

Giữ design chung, chỉ đổi màu Dùng khung trung tính của atkd1890.me

Cái giá

Phải làm lại toàn bộ lớp giao diện, và từ nay phải tự nuôi hai design system.

Chưa nhìn lại

Quyết định còn mới, chưa đủ lâu để nói đúng hay sai. Bị đổi bởi [quyết định 20](#d20). Làm đổi [quyết định 6](#d6).

13 Không bắt email noreply nữa 05/12 Đúng

Bối cảnh

Repo đã private, luật email chỉ còn gây phiền.

Chọn

Chỉ kiểm tra tên tác giả commit.

Cái giá

Muốn mở lại repo thì phải viết lại lịch sử commit trước.

Nhìn lại, sau 22 ngày

Từ đó tới nay không phải đụng lại. Làm đổi [quyết định 3](#d3), [quyết định 5](#d5).

12 Mã nguồn private, chỉ bản build là public 04/12 Đúng, có giá

Bối cảnh

Muốn mã nguồn private mà vẫn giữ địa chỉ cũ.

Chọn

Repo nguồn private, đẩy bản build sang một repo public.

Đã loại

Giữ một repo, để public Dùng tên miền mới

Cái giá

Mất branch protection và auto-merge của GitHub.

Nhìn lại, sau 23 ngày

Cách tách hai repo vẫn chạy tốt. Nhưng nó kéo theo hai quyết định cũ phải sửa và một quyết định mới. Làm đổi [quyết định 1](#d1), [quyết định 10](#d10).

10 Dependabot gộp theo tháng, bản nhỏ tự merge 13/11 Đúng, có sửa

Bối cảnh

Một tuần đã có 5 PR mở cùng lúc, merge một cái thì mấy cái kia phải chạy lại.

Chọn

Gộp patch và minor, CI xanh thì tự merge. Bản major chờ người.

Đã loại

Merge tay Tắt Dependabot

Cái giá

Một bản minor lỗi có thể lọt nếu test không bắt được.

Nhìn lại, sau 44 ngày

Repo chuyển sang private thì mất auto-merge của GitHub, phải viết workflow tự chờ CI. Tới nay 14 PR đã vào main. Bị đổi bởi [quyết định 12](#d12).

9 Mỗi năm đóng băng một bản site 12/11 Chưa rõ

Bối cảnh

Muốn xem lại được site của từng năm.

Chọn

Lưu bản build vào một nhánh riêng, mỗi lần deploy ghép vào. Tự chạy ngày 31/12.

Đã loại

Build lại từ tag mỗi lần deploy Lưu bằng artifact, hết hạn sau 90 ngày

Cái giá

Thêm một mục cấm mới có thể làm bản lưu cũ chặn deploy.

Nhìn lại, sau 45 ngày

Bản đầu tiên, của năm 2026, đã lưu ngày 27/12 bằng cách chạy tay. Lần tự chạy ngày 31/12 chưa tới.

8 Tìm kiếm, ảnh chia sẻ và CSP làm sẵn lúc build 12/11 Đúng

Bối cảnh

Site tĩnh thường phải nhờ dịch vụ ngoài cho ba thứ này.

Chọn

Pagefind, Playwright và thẻ meta, đều chạy lúc build.

Đã loại

Dịch vụ tìm kiếm có API key Một ảnh chung cho cả site

Cái giá

Build phải cài Chromium.

Nhìn lại, sau 45 ngày

Không có key hay dịch vụ nào phải gia hạn. Cả lần deploy thường mất 2 phút.

7 Repo ngoài GitHub: của mình thì import, của khách thì để yên 12/11 Chưa làm xong

Bối cảnh

Việc thời mobile và indie game nằm ở nơi khác.

Chọn

Import repo cá nhân, giữ lịch sử. Repo khách hàng đọc qua API.

Đã loại

Chuyển hết sang GitHub Dựng site riêng ngoài GitHub Pages

Cái giá

Phải tự phân loại từng repo.

Nhìn lại, sau 45 ngày

Phần đọc qua API chưa làm. Hai giai đoạn đó vẫn dùng dữ liệu mẫu. Bị đổi bởi [quyết định 15](#d15).

6 Ba ngôn ngữ, mặc định tiếng Việt 12/11 Chưa rõ

Bối cảnh

Người đọc gồm Việt Nam, Nhật và quốc tế.

Chọn

Mỗi ngôn ngữ một trang tĩnh. Không tự chuyển theo trình duyệt.

Cái giá

Chữ giao diện nào cũng phải có đủ ba bản.

Nhìn lại, sau 45 ngày

Bài dài đầu tiên có đủ ba bản. Bản tiếng Nhật vẫn cần người đọc lại. Bị đổi bởi [quyết định 14](#d14).

5 Kín đáo, không ẩn danh tuyệt đối 12/11 Đúng, có sửa

Bối cảnh

Plan gốc muốn ẩn danh, nhưng tài khoản GitHub vốn đã nối được với các trang khác.

Chọn

Chấp nhận nối được danh tính. Giữ kín khách hàng, nơi làm việc, tên repo private.

Cái giá

Viết lại lịch sử git một lần, mọi mã commit đều đổi.

Nhìn lại, sau 45 ngày

Mức này giữ được. Luật email đi kèm thì không, bỏ sau 23 ngày. Bị đổi bởi [quyết định 13](#d13), [quyết định 15](#d15).

3 Leak guard là bước build bắt buộc 12/11 Đúng, có sửa

Bối cảnh

Một phần bài do agent viết, người không duyệt kịp từng chữ.

Chọn

Quét bản build trước khi phát hành, khớp là dừng deploy. Log không in giá trị bị khớp.

Cái giá

Bắt nhầm cũng chặn deploy. Không bắt được thứ ngoài danh sách.

Nhìn lại, sau 45 ngày

Luật cấm email cá nhân trong commit đặt quá chặt, 23 ngày sau phải bỏ. Phần quét nội dung giữ nguyên. Bị đổi bởi [quyết định 13](#d13), [quyết định 15](#d15).

2 Tên repo private nằm trong secret 12/11 Đúng, có sửa

Bối cảnh

Bản đầu ghi thẳng tên repo vào file khai báo, tức là công khai luôn mọi cái tên.

Chọn

File khai báo chỉ nhận null hoặc "@secret". Ghi tên thật là build fail.

Cái giá

Thêm một dự án phải làm hai bước.

Nhìn lại, sau 45 ngày

Quá tay với repo của chính mình: 45 ngày sau chỉ còn áp dụng cho repo của khách. Bị đổi bởi [quyết định 15](#d15).

1 Site chạy hoàn toàn trên GitHub, dựng bằng Eleventy 12/11 Đúng, có sửa

Bối cảnh

Site phải cho thấy năng lực mà gần như không tốn công vận hành.

Chọn

Repo là CMS, Actions là CI, Pages là hosting. Không framework giao diện.

Cái giá

Không có trình soạn thảo kiểu CMS.

Nhìn lại, sau 45 ngày

81 trên 83 lần deploy xanh, 2 lần còn lại bị huỷ. Sai một điểm: lúc đó mình coi repo public là một phần để khoe, 22 ngày sau phải đổi sang private. Bị đổi bởi [quyết định 12](#d12).
