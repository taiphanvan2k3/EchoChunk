# Implementation Plan — Giúp Google index EchoChunk

## 1. Mục tiêu

Search Console báo 0/7 trang được index:
- 4 trang "Đã thu thập dữ liệu – chưa lập chỉ mục" (`/`, `/dien-tu`, `/gioi-thieu`, `/luyen-noi`)
- 3 trang "Đã phát hiện – chưa lập chỉ mục" (`/kho-tu-vung`, `/phan-xa`, `/youtube`)

Phần kỹ thuật đã ổn: HTML render ở server, `index, follow`, canonical đúng, robots và sitemap hợp lệ.
Nguyên nhân là **chất lượng nội dung** mà Googlebot đọc được:

| Vấn đề | Bằng chứng |
|---|---|
| Nội dung mỏng | Mỗi trang chỉ có khoảng 170–240 chữ, toàn là nhãn UI ("0 cụm từ", "Cần ôn 0"…) |
| `/` trùng hệt `/luyen-noi` | `src/app/(main)/page.tsx` trả về `<ShadowingPage />` |
| Các trang luyện tập giống nhau | Chung một khung, chỉ khác `<title>` |
| Dữ liệu tốt nhưng chưa được dùng | 361 cụm từ trong `src/data/speaking-chunks.json` chỉ hiện qua client app |

## 2. Thay đổi đề xuất

### A. Trang tĩnh cho từng cụm từ — `/cum-tu/[slug]` (361 trang, MỚI)
Đây là phần mang lại hiệu quả lớn nhất: người ta hay tìm trên Google kiểu "walk someone through nghĩa là gì".

Bố cục (Notion Clean Light, một cột, rộng tối đa khoảng 720px):
```
Breadcrumb: Kho từ vựng › 💼 Interviews › Walk someone through something
H1: Walk someone through something
    /ˈwɔk ˈsʌmˌwən ˈθruː ˈsʌmθɪŋ/  · badge B1 · nút 🔊 (client island nhỏ)
Nghĩa: Trình bày chi tiết
Ví dụ: Let me **walk you through** my recent project…   (+ IPA câu)
Dịch:  Để tôi trình bày chi tiết cho anh/chị…
Khi nào dùng: (field `context`)
[ Luyện cụm này với Shadowing → ]   (link vào app)
Cụm liên quan cùng chủ đề: 6 link
```
- Server Component, dùng `generateStaticParams` để build sẵn tại thời điểm build. Slug tạo từ `chunk`; đã kiểm tra 361 slug, không trùng nhau.
- `generateMetadata`: title kiểu "Walk someone through something nghĩa là gì? – Cách dùng & ví dụ", canonical, OG.
- JSON-LD `DefinedTerm`.

### B. Trang chủ đề — `/chu-de/[topicId]` (12 trang, MỚI)
- H1 là tên chủ đề, kèm một đoạn giới thiệu ngắn và danh sách các cụm (chunk, nghĩa, level) dẫn link sang trang A.
- Nhóm theo `sectionTitle` có sẵn trong dữ liệu.

### C. (Đã thay) Trang hướng dẫn riêng + footer

> **Cập nhật:** Không đặt khối giới thiệu dưới các trang luyện tập nữa, vì nó làm phiền người đang luyện.
> Nội dung chuyển sang `/huong-dan` và `/huong-dan/[shadowing|phan-xa|dien-tu|youtube]`.
> Thêm `SiteFooter` mỏng toàn site, link tới hướng dẫn và 12 chủ đề. `/luyen-noi` đổi canonical về `/`.
> Phương án cũ bên dưới giữ lại để tham khảo.

#### Phương án cũ: phần giới thiệu SEO dưới trang luyện tập
Thêm component server `SeoIntro` hiển thị **bên dưới** khu vực luyện tập. Nó hiện rõ trên trang, không bị ẩn, vì Google đánh giá thấp nội dung ẩn.
- Gồm: H2 + 2–3 đoạn văn giải thích phương pháp, phần "Cách luyện" (3–4 bước) và FAQ ngắn.
- Mỗi trang viết nội dung riêng: `/`, `/luyen-noi`, `/phan-xa`, `/dien-tu`, `/kho-tu-vung`, `/youtube`.
- `/` khác `/luyen-noi` nhờ phần intro tổng quan về EchoChunk, kèm link tới 12 trang chủ đề. Nhờ vậy hai trang không còn trùng nhau, mà UI app vẫn giữ nguyên.
- `/kho-tu-vung` có thêm danh sách link tĩnh tới 12 trang chủ đề, để Googlebot đi được tới trang B và A mà không phải chạy JS.

### D. Sitemap (SỬA)
- Thêm 12 trang chủ đề và 361 trang cụm từ.
- `lastModified` lấy từ `generatedAt` của dataset hoặc một hằng số ngày, không dùng `new Date()`. Hiện tại mỗi lần deploy, mọi URL đều báo là "vừa đổi" dù nội dung không đổi, nên Google bỏ qua tín hiệu này.
- Bỏ `changeFrequency`/`priority` (Google không dùng hai trường này).

## 3. File bị tác động

| File | Loại | Lý do |
|---|---|---|
| `src/lib/shared/chunkSlug.ts` | NEW | Tạo slug và tra cứu chunk/topic từ dataset |
| `src/app/(main)/cum-tu/[slug]/page.tsx` | NEW | Trang cụm từ (A) |
| `src/app/(main)/chu-de/[topicId]/page.tsx` | NEW | Trang chủ đề (B) |
| `src/components/seo/SeoIntro.tsx` | NEW | Khối nội dung dưới trang luyện tập (C) |
| `src/components/seo/seoContent.ts` | NEW | Nội dung tiếng Việt riêng cho từng trang |
| `src/components/seo/SpeakButton.tsx` | NEW | Client island nhỏ phát âm, dùng lại `lib/client/speech.ts` |
| `src/app/(main)/page.tsx`, `shadowing/`, `reflex/`, `blanks/`, `explorer/`, `youtube/` | MODIFY | Gắn `<SeoIntro>` |
| `src/app/sitemap.ts` | MODIFY | Phần D |
| `src/app/globals.css` | MODIFY | Class `.seo-*` cho trang A, B, C (Vanilla CSS, tông Notion) |

## 4. Cam kết kỹ thuật
- Không đụng vào logic luyện tập, store hay SRS. `SeoIntro` nằm ngoài cây component của app.
- Không gây layout shift: khối intro nằm cuối trang, không có trạng thái hover làm đổi kích thước.
- Trang A và B là Server Component; chỉ nút 🔊 là client.
- **Rủi ro cần kiểm tra:** `RootLayout` gọi `getInitialServerData()` (đọc session), nên mọi trang có thể bị buộc render động. Điều này vẫn ổn cho SEO, nhưng 361 trang sẽ không được build sẵn ở dạng tĩnh. Sẽ xác nhận khi chạy build.

## 5. Kiểm thử
1. `pnpm tsc --noEmit`, `pnpm eslint` trên các file mới và file sửa, `pnpm build`.
2. `curl` thử vài trang và đếm số chữ hiển thị, mục tiêu trên 400 chữ mỗi trang, và các trang không còn trùng nhau.
3. Kiểm tra `/sitemap.xml` có đủ 380 URL, và `lastmod` không đổi khi build lại.
4. Mở trang `/` và `/luyen-noi` để chắc chắn phần luyện tập vẫn chạy bình thường.

## 6. Việc bạn làm sau khi deploy (ngoài code)
- Search Console → gửi lại sitemap, rồi "Kiểm tra URL → Yêu cầu lập chỉ mục" cho `/` và vài trang chủ đề.
- Thêm link từ `taiphanvan.id.vn`, GitHub README và các group học tiếng Anh về site.
