# Track 1 - Day 27 - AI Team Lab

## Team 3 Chìm 7 Nổi - AI Document Compliance Reviewer

> **Trạng thái:** Đã cập nhật thông tin và phân công cho 3 thành viên. Các mục về Team Health, feedback stakeholder và bằng chứng pilot vẫn phải do thành viên thật xác nhận trước khi nộp; AI không tự bịa evidence, feedback hoặc điểm đánh giá.

---

# 1. Thông tin Team

| Thông tin                            | Nội dung                                                                                                                                                              |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Team**                        | Team 3 Chìm 7 Nổi                                                                                                                                                  |
| **Tên dự án**                | AI Document Compliance Reviewer                                                                                                                                        |
| **Số thành viên**            | 3                                                                                                                                                                      |
| **Trưởng nhóm / Repo Owner** | **Hoàng Văn Thành - 2A202601428**                                                                                                                             |
| **Demo**                        | React/Vite demo trong repository - chạy bằng`npm install` và `npm run dev`                                                                                      |
| **GitHub Repository**           | [github.com/HLTTT02/Track1_Day27_Team3chim7noi_AI-Document-Compliance-Reviewer](https://github.com/HLTTT02/Track1_Day27_Team3chim7noi_AI-Document-Compliance-Reviewer)  |

| STT | Họ và tên                  | Mã sinh viên        | Vai trò                           | Trách nhiệm chính trong Lab                                                                    |
| --: | ----------------------------- | --------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
|   1 | **Hoàng Văn Thành**  | **2A202601428** | Product/PM - Repo Owner            | Scope, stakeholder, pitch, backlog, điều phối và tổng hợp hồ sơ nộp                      |
|   2 | **Nguyễn Châu Thanh** | **2A202601382** | AI/Backend Engineer                | Kiến trúc AI, luồng xử lý tài liệu, retrieval, API, audit log và tích hợp demo          |
|   3 | **Bùi Hữu Nghĩa**    | **2A202601880** | QA/Evaluation & Compliance Analyst | Yêu cầu nghiệp vụ, bộ quy tắc, test case, benchmark, kiểm thử và chất lượng báo cáo |

## 1.1. Phân công chi tiết và đầu ra

| Thành viên                  | Phạm vi công việc                                                                                                                             | Đầu ra chịu trách nhiệm                                                                                                                    | Tiêu chí hoàn thành                                                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hoàng Văn Thành**  | Quản lý phạm vi, stakeholder, roadmap, ưu tiên backlog; điều phối Compliance SME và Security/DPO; quản lý repository và bản nộp    | Problem Statement, Stakeholder Map, Pitch, RACI, kế hoạch pilot, README/PDF và kịch bản demo                                               | Phạm vi và tiêu chí chấp nhận nhất quán; mỗi việc có owner; hồ sơ nộp chạy được và không tuyên bố metric chưa kiểm chứng        |
| **Nguyễn Châu Thanh** | Thiết kế kiến trúc; parser/OCR; chunking, retrieval và LLM guardrails; API, phân quyền, nhật ký kiểm toán; tích hợp giao diện demo | Sơ đồ kiến trúc, prototype luồng phân tích, cấu trúc finding có trích dẫn kép, mô phỏng upload/report và tài liệu kỹ thuật | Tài liệu đi qua đủ các trạng thái; finding truy ngược được nguồn; không tự động phê duyệt; thao tác người dùng được ghi nhận |
| **Bùi Hữu Nghĩa**    | Phân tích quy trình rà soát hợp đồng/tài liệu pháp lý; chuẩn hóa rule set; thiết kế test, rubric, golden set và UAT             | Business Requirements, bộ test theo severity, checklist pháp luật/quy định nội bộ, báo cáo lỗi và Growth Plan về AI Evaluation      | Mỗi yêu cầu có test case; kiểm tra citation và false negative; báo cáo chỉ được phê duyệt khi không còn finding chờ xử lý             |

### Nguyên tắc phối hợp

- **Hoàng Văn Thành** quyết định ưu tiên và chịu trách nhiệm cuối về phạm vi/sản phẩm; không thay Domain Expert đưa ra kết luận pháp lý.
- **Nguyễn Châu Thanh** chịu trách nhiệm tính khả thi kỹ thuật; mọi thay đổi model, prompt hoặc rule index phải có phiên bản và khả năng truy vết.
- **Bùi Hữu Nghĩa** giữ quyền độc lập về kiểm thử; lỗi citation, bỏ sót mức nghiêm trọng hoặc sai phiên bản quy tắc là lỗi chặn phê duyệt.
- Cả ba cùng review demo và hồ sơ trước khi nộp; thay đổi ảnh hưởng pháp lý hoặc dữ liệu nhạy cảm phải xin ý kiến Compliance SME/Security-DPO.

---

# 2. Project Scope - Gate 0

## 2.1. Problem Statement

Compliance, Legal và Document Control phải đọc thủ công tài liệu dài, đối chiếu quy định/chính sách và ghi lại từng vi phạm. Quy trình tốn thời gian, khó nhất quán và dễ bỏ sót khi bộ quy tắc thay đổi.

Team đề xuất trợ lý AI tiếp nhận tài liệu, truy xuất quy tắc liên quan, phát hiện điểm có nguy cơ không tuân thủ và tạo báo cáo có trích dẫn để chuyên gia phê duyệt. Sản phẩm chỉ hỗ trợ ra quyết định; kết luận cuối cùng luôn thuộc về con người.

## 2.2. Target User / Customer

- **Người dùng trực tiếp:** Compliance Officer, Legal Reviewer, QA/Document Control và Domain Expert.
- **Buyer / người quyết định:** Compliance Manager, Head of Legal hoặc Business Owner.
- **Người bị ảnh hưởng:** Tác giả tài liệu, IT Security/DPO, Internal Audit và phòng ban sử dụng tài liệu.

## 2.3. MVP dự kiến sau Day 27

1. Nhận PDF/DOCX, trích xuất nội dung; OCR cho tài liệu scan.
2. Quản lý bộ quy tắc/chính sách có phiên bản và ngày hiệu lực.
3. Retrieval quy tắc; phân loại `Compliant`, `Potential issue`, `Insufficient evidence`.
4. Mỗi finding có severity, giải thích, trích dẫn tài liệu và trích dẫn quy tắc.
5. Reviewer chấp nhận/sửa/từ chối finding và ghi lý do.
6. Xuất báo cáo; lưu audit log của input, rule, model/prompt và thao tác review.

### Tiêu chí thành công MVP

- 100% finding hiển thị được cả nguồn tài liệu và nguồn quy tắc.
- Tất cả báo cáo phải qua human review trước trạng thái `Approved`.
- Benchmark/ngưỡng chất lượng chỉ chốt sau khi Domain Expert gán nhãn tập pilot.

### Out of Scope

- Tự đưa ra ý kiến pháp lý hoặc auto-approve tài liệu.
- Huấn luyện foundation model, tự sửa tài liệu, tích hợp enterprise diện rộng hoặc mở nhiều domain trong MVP đầu.
- Dùng tài liệu nhạy cảm bên ngoài khi chưa có phê duyệt Security/DPO.
- Bịa feedback, evidence hoặc metric khi chưa chạy pilot.

## 2.4. Business Requirements và quyền sở hữu

| ID              | Yêu cầu nghiệp vụ                                   | Tiêu chí chấp nhận chính                                                                                                                                                         | A (chịu trách nhiệm cuối) | R (thực hiện chính) |
| --------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ---------------------- |
| **BR-01** | Tiếp nhận và quản lý PDF/DOCX                      | Kiểm tra loại/dung lượng; hiển thị trạng thái tải lên, phân tích, rà soát và phê duyệt; OCR được thiết kế cho bản scan                                         | Hoàng Văn Thành            | Nguyễn Châu Thanh    |
| **BR-02** | Quản lý quy định công ty và pháp luật Việt Nam | Mỗi bộ quy tắc có tên, phiên bản, ngày hiệu lực, phạm vi, chủ sở hữu và nguồn chính thức; không dùng bản hết hiệu lực mà không cảnh báo                   | Hoàng Văn Thành            | Bùi Hữu Nghĩa       |
| **BR-03** | Phát hiện điểm có nguy cơ không tuân thủ       | Mỗi finding có severity, độ tin cậy, đoạn trích tài liệu, quy tắc đối chiếu, giải thích và đề xuất; thiếu căn cứ phải trả`Insufficient evidence`           | Nguyễn Châu Thanh           | Nguyễn Châu Thanh    |
| **BR-04** | Rà soát có con người                               | Reviewer có thể chấp nhận, chỉnh sửa, loại hoặc mở lại finding; báo cáo không thể phê duyệt khi còn finding chờ xử lý                                             | Hoàng Văn Thành            | Bùi Hữu Nghĩa       |
| **BR-05** | Đối chiếu tài liệu liên quan                      | Người dùng mở được từng tài liệu liên quan, chuyển trang, quay lại tài liệu chính và nhận biết rõ hồ sơ đang chọn                                             | Nguyễn Châu Thanh           | Nguyễn Châu Thanh    |
| **BR-06** | Báo cáo và nhật ký kiểm toán                     | Báo cáo tổng hợp quyết định; nhật ký lưu người dùng, thời điểm, tài liệu, phiên bản quy tắc và hành động; không cho sửa dấu vết đã chốt               | Bùi Hữu Nghĩa              | Nguyễn Châu Thanh    |
| **BR-07** | Quản trị dữ liệu và an toàn                       | Discovery chỉ dùng dữ liệu giả lập/ẩn danh; quyền truy cập tối thiểu; retention, data-flow và AI vendor phải được Security/DPO xem xét trước pilot dữ liệu thật | Hoàng Văn Thành            | Nguyễn Châu Thanh    |
| **BR-08** | Đánh giá chất lượng AI                            | Golden set do SME hỗ trợ gán nhãn; đo citation faithfulness, false positive/false negative và regression theo phiên bản                                                       | Bùi Hữu Nghĩa              | Bùi Hữu Nghĩa       |

### Quy trình nghiệp vụ mục tiêu

1. **Tiếp nhận:** Reviewer tải tài liệu và chọn bộ quy tắc phù hợp với loại hồ sơ.
2. **Phân tích:** Hệ thống trích xuất nội dung, truy xuất quy tắc còn hiệu lực và tạo finding có trích dẫn kép.
3. **Đối chiếu:** Reviewer xem điều khoản gốc, quy tắc, tài liệu liên quan, giải thích và đề xuất sửa.
4. **Quyết định:** Reviewer chấp nhận, sửa, loại hoặc mở lại từng finding; mọi hành động được ghi nhật ký.
5. **Phê duyệt:** Chỉ xuất trạng thái `Approved` khi không còn finding chờ và người có thẩm quyền xác nhận.
6. **Theo dõi:** Kết quả đã xác nhận được dùng làm dữ liệu evaluation có phiên bản, không tự động trở thành tư vấn pháp lý.

**Lab Owner:** Repo Owner **Hoàng Văn Thành - 2A202601428**, chịu trách nhiệm tính nhất quán, PDF, repository và link nộp bài.

### Gate 0

- [X] Cả team dùng AI Document Compliance Reviewer; scope Day 27 và MVP đã tách rõ.
- [X] Đã điền 3 thành viên, vai trò và Repo Owner theo thông tin nhóm cung cấp.
- [ ] Cả ba thành viên xác nhận lại phạm vi công việc trước khi nộp.

---

# 3. Artefact 1 - Stakeholder Map & Strategy

Quadrant dùng **Influence x Interest**. Stance dưới đây là giả thuyết để kiểm tra bằng trao đổi thật, không phải feedback đã thu thập.

| Stakeholder                   | Influence | Interest | Quadrant  | Stance dự kiến          | Vì sao liên quan                                  |
| ----------------------------- | --------- | -------- | --------- | ------------------------- | --------------------------------------------------- |
| Compliance Manager            | Cao       | Cao      | Champion  | Ủng hộ có điều kiện | Sở hữu workflow, release criteria và pilot       |
| Head of Legal / Domain Expert | Cao       | Cao      | Champion  | Trung lập                | Xác nhận cách diễn giải quy tắc               |
| Business Owner / Operations   | Cao       | Cao      | Champion  | Trung lập                | Chịu chi phí và quyết định áp dụng          |
| IT Security / DPO             | Cao       | Thấp    | Blocker   | Chưa ủng hộ            | Có quyền chặn xử lý dữ liệu                  |
| QA / Document Control         | Thấp     | Cao      | Supporter | Ủng hộ dự kiến        | Người dùng trực tiếp, hiểu lỗi thường gặp |
| Internal Audit                | Cao       | Thấp    | Blocker   | Trung lập                | Yêu cầu audit trail và bằng chứng kiểm soát  |
| Tác giả tài liệu          | Thấp     | Thấp    | Bystander | Trung lập                | Nhận finding và sửa tài liệu                   |

## 3.1. Bốn stakeholder ưu tiên

**1. Compliance Manager - tận dụng ủng hộ**

- Quan tâm: độ tin cậy, thời gian review, trách nhiệm kết luận.
- Có thể giúp: chốt use case, Domain Expert và tập pilot.
- Action: workshop 45 phút để chốt loại tài liệu, rule set và acceptance criteria trước **12/09/2026**.
- Outcome: biên bản scope và người phê duyệt nghiệp vụ.

**2. QA / Document Control - tận dụng ủng hộ**

- Quan tâm: finding dễ kiểm tra, citation đúng, review nhanh.
- Có thể giúp: cung cấp workflow, mẫu report và lỗi thường gặp.
- Action: walkthrough 5 tài liệu ẩn danh trước **12/09/2026**.
- Outcome: workflow map và yêu cầu UI/MVP đã xác nhận.

**3. IT Security / DPO - ưu tiên thuyết phục**

- Mối lo: rò rỉ tài liệu, retention, quyền truy cập, AI vendor.
- Có thể cản trở: không cho dùng dữ liệu thật/model bên ngoài.
- Action: gửi data-flow, threat checklist và phương án dữ liệu giả lập/ẩn danh trước **12/09/2026**.
- Outcome: điều kiện cho phép discovery/pilot bằng văn bản.

**4. Head of Legal / Domain Expert - ưu tiên thuyết phục**

- Mối lo: AI biến suy luận thành ý kiến pháp lý, dẫn sai rule version.
- Có thể cản trở: không duyệt benchmark, rule set hoặc pilot.
- Action: review concept dual citation và `Insufficient evidence` trước **12/09/2026**.
- Outcome: rubric gán nhãn và ranh giới AI được phép hỗ trợ.

### Gate 1

- [X] Có 7 stakeholder, đủ 4 quadrant, 4 ưu tiên, action/deadline/outcome.
- [ ] Team xác nhận stance qua trao đổi thực tế.

---

# 4. Artefact 2 - Pitch & RACI

## 4.1. Stakeholder được Pitch

**Compliance Manager**, vì có thể chốt use case, chỉ định Domain Expert và cho phép discovery. Khi chưa có sản phẩm, xin discovery nhỏ hợp lý hơn xin release hoặc hứa hiệu quả chưa kiểm chứng.

## 4.2. Conclusion-First Pitch

> **Proposal:** Compliance Manager phê duyệt discovery 2 tuần trên một loại tài liệu, dùng tối đa 5 tài liệu ẩn danh và một bộ quy tắc có phiên bản, với Domain Expert tham gia xác nhận.

**Reasons**

1. Phạm vi nhỏ xác minh nhu cầu/workflow trước khi đầu tư MVP.
2. Finding bắt buộc có dual citation và human review.
3. Security/DPO review trước khi đưa dữ liệu thật vào hệ thống.

**Evidence hiện có**

- Repository, scope, workflow, kiểm soát human-in-the-loop và audit trail đã được thiết kế trong hồ sơ này.
- **Tại thời điểm lập hồ sơ Day 27 chưa có** demo, test result, user feedback hoặc metric; pitch không tuyên bố accuracy hay mức tiết kiệm thời gian. Frontend demo được xây sau đó và vẫn không được xem là evidence về chất lượng AI thực tế.

> **Small Ask:** Trước **12/09/2026**, chấp thuận loại tài liệu pilot, chỉ định 01 Domain Expert và cho phép dùng tối đa 5 tài liệu ẩn danh cho discovery.

## 4.3. Main Objection & Response

**Objection:** "AI chưa đủ đáng tin để đánh giá tuân thủ và có thể làm lộ tài liệu nhạy cảm."

- Không auto-approve; mọi finding có dual citation và Domain Expert review.
- Không đủ căn cứ thì trả `Insufficient evidence`, không đoán.
- Discovery chỉ dùng dữ liệu giả lập/ẩn danh; dữ liệu thật chờ Security/DPO duyệt data-flow, retention, access control.
- Benchmark/ngưỡng release do Domain Expert cùng gán nhãn, không do AI tự đặt.

> **Response:** Team không giao quyền quyết định cho AI. Team xin discovery giới hạn, không dùng dữ liệu nhạy cảm, để kiểm chứng finding có trích dẫn và được con người phê duyệt.

## 4.4. RACI - 1-2 tháng tới

`A/R` là một vai trò vừa thực hiện vừa chịu trách nhiệm cuối; mỗi task có đúng 01 `A`.

| Công việc                                | Hoàng Văn Thành (Product/PM) | Nguyễn Châu Thanh (AI/Backend) | Bùi Hữu Nghĩa (QA/Eval) | Compliance SME | Security/DPO |
| ------------------------------------------ | ------------------------------- | -------------------------------- | -------------------------- | -------------- | ------------ |
| Chốt use case/acceptance criteria         | A/R                             | C                                | C                          | C              | I            |
| Ẩn danh dữ liệu và chuẩn bị rule set | C                               | R                                | C                          | A              | C            |
| Xây retrieval và finding prototype       | C                               | A/R                              | C                          | C              | I            |
| Tạo benchmark, chạy evaluation           | C                               | R                                | A/R                        | C              | I            |
| Security/privacy review                    | I                               | R                                | C                          | C              | A            |
| Demo, pilot, release decision              | A                               | R                                | R                          | C              | C            |

### 4.5. Work Breakdown theo thành viên

| Mốc                 | Hoàng Văn Thành                                                          | Nguyễn Châu Thanh                                                               | Bùi Hữu Nghĩa                                                                          |
| -------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Discovery**  | Chốt problem, stakeholder, loại tài liệu pilot và acceptance criteria  | Khảo sát định dạng đầu vào, data-flow và ràng buộc tích hợp          | Vẽ workflow rà soát, thu thập lỗi thường gặp và dự thảo rubric                 |
| **Prototype**  | Ưu tiên backlog, review UX và quản lý thay đổi phạm vi              | Xây parser/retrieval/finding schema, audit log và nối demo                     | Chuẩn hóa rule set, viết test case severity/citation và UAT từng luồng              |
| **Evaluation** | Chốt ngưỡng release cùng SME, quản lý rủi ro và quyết định pilot | Chạy pipeline trên golden set, sửa lỗi kỹ thuật và version hóa cấu hình | Chạy benchmark/regression, phân tích false positive/false negative và lập báo cáo  |
| **Bàn giao**  | Tổng hợp README/PDF, pitch, demo script và repository                    | Tài liệu kiến trúc, hướng dẫn chạy, giới hạn kỹ thuật và vận hành  | Báo cáo test, danh sách lỗi tồn, checklist nghiệp vụ và khuyến nghị phát hành |

### Gate 2

- [X] Conclusion First, reasons, evidence thật, Small Ask, objection/risk mitigation.
- [X] 6 RACI task, mỗi task đúng 01 Accountable.
- [X] Đã gán tên thành viên vào ba vai trò nội bộ và từng workstream.
- [ ] Thành viên, Compliance SME và Security/DPO xác nhận khả năng tham gia thực tế.

---

# 5. Artefact 3 - AI Team Design

## 5.1. Architecture: Hybrid

Squad 3 người giữ ownership product, engineering và evaluation. Compliance SME và Security/DPO tham gia theo milestone như capability partner. Cấu trúc này giữ tốc độ cho team nhỏ nhưng không giao quyết định domain/privacy cho AI Engineer.

```text
PDF/DOCX -> Parser/OCR -> Chunk + metadata -> Rule/Policy retrieval
                                              |
                                              v
Reviewer UI <- Findings + dual citations <- LLM guardrails
     |
     +-> Accept/Edit/Reject -> Audit log -> Evaluation dataset
```

## 5.2. Core Roles

| Role               | Trách nhiệm                                | Hiện có?                                                       |
| ------------------ | -------------------------------------------- | ---------------------------------------------------------------- |
| AI Product / PM    | Scope, user need, priority, release criteria | **Hoàng Văn Thành**                                     |
| AI Engineer        | Parser, retrieval, LLM workflow, backend     | **Nguyễn Châu Thanh**                                    |
| Data / Backend     | Pipeline, API, access control                | **Nguyễn Châu Thanh** kiêm nhiệm; cần Security review |
| Evaluation / QA    | Benchmark, test, quality gates               | **Bùi Hữu Nghĩa**                                       |
| Domain Expert      | Rule interpretation, labeling, sign-off      | Thiếu; Partner                                                  |
| Security / Privacy | Threat model, data-flow, approval            | Thiếu; Partner                                                  |

**Extended khi scale:** MLOps/Observability, UX Research, Legal/AI Governance, Forward Deployed Engineer.

## 5.3. Capability Gap & Priority Resourcing

| Gap                           | Impact                                                                  | Phương án          | Lý do / thời điểm                         |
| ----------------------------- | ----------------------------------------------------------------------- | --------------------- | --------------------------------------------- |
| Compliance evaluation         | Chưa có rubric/benchmark SME duyệt; chưa đặt được quality gate | Partner               | SME cùng gán nhãn/sign-off từ discovery   |
| Security/privacy architecture | Chưa có classification, threat model, retention, vendor review        | Outsource/Partner     | Review độc lập trước dữ liệu thật     |
| AI evaluation/observability   | Cần regression, citation, drift ownership liên tục                   | Hire/Build internally | Năng lực lõi trước pilot và sau release |

- **Partner** Domain Expert vì cần nghiệp vụ và quyền sign-off.
- **Outsource/Partner** security vì scope review độc lập, ngắn hạn, không phải core IP.
- **Hire/Build internally** evaluation vì benchmark/regression là ownership dài hạn.

## 5.4. Squad Goal

> Squad sở hữu luồng review có human-in-the-loop và đưa scope hiện tại đến prototype review được 5 tài liệu ẩn danh; mọi finding có dual citation, audit log và evaluation được Domain Expert xác nhận.

### Gate 3

- [X] Có architecture/lý do, core roles, gaps, resourcing và Squad Goal kiểm chứng được.
- [ ] Team/stakeholder xác nhận khả năng tham gia của từng role.

---

# 6. Artefact 4 - Team Health & Growth Plan

## 6.1. Team Health Score

Đề bài yêu cầu từng thành viên tự chấm trước khi thống nhất, nên AI không tự đặt điểm. Mỗi người điền điểm 1-5 và một evidence ngắn; team lấy median và ghi nhận chênh lệch.

| Khía cạnh             |                 Team Score | Nhận định / evidence                                      |
| ----------------------- | -------------------------: | ------------------------------------------------------------ |
| Chất lượng AI        | **[TEAM CHẤM 1-5]** | Chưa có prototype/evaluation; team đánh giá readiness   |
| Tiến độ              | **[TEAM CHẤM 1-5]** | Đối chiếu commitment và artefact thực tế               |
| Tinh thần team         | **[TEAM CHẤM 1-5]** | Từng người đánh giá psychological safety/collaboration |
| Tốc độ ra sản phẩm | **[TEAM CHẤM 1-5]** | Thời gian từ thay đổi đến bản user-testable           |

## 6.2. Vấn đề ưu tiên

- **Khía cạnh thấp nhất / chênh lệch lớn:** **[TEAM XÁC NHẬN SAU KHI CHẤM]**.
- **Cách tìm nguyên nhân:** Mỗi thành viên ghi một evidence trước retrospective.
- **Rủi ro quan sát từ hồ sơ:** Chưa có Domain Expert xác nhận rubric/benchmark; prototype có thể xong kỹ thuật nhưng chưa thể kết luận chất lượng nghiệp vụ.

## 6.3. Competency cần nâng

- **Role/Owner:** QA/Evaluation - **Bùi Hữu Nghĩa (2A202601880)**.
- **Level hiện tại:** **[TEAM TỰ ĐÁNH GIÁ L1/L2/L3]**.
- **Competency:** AI Evaluation cho RAG/LLM có citation: golden set, rubric, citation faithfulness, false negative và regression.
- **Action:** Trong 30 ngày, owner phối hợp SME tạo/chạy benchmark nhỏ trên tài liệu ẩn danh; version hóa kết quả, lỗi và thay đổi prompt/rule.

## 6.4. Growth Plan - 30 ngày

Đây là đề xuất chờ team chấp thuận, chưa phải cam kết cá nhân.

| Vấn đề                         | Hành động                                                | Owner                         | Deadline   | Dấu hiệu hoàn thành                   |
| --------------------------------- | ----------------------------------------------------------- | ----------------------------- | ---------- | ----------------------------------------- |
| Chưa có rubric/benchmark        | Workshop SME, tạo golden set/rubric cho 1 loại tài liệu | **Bùi Hữu Nghĩa**    | 28/09/2026 | Dataset versioned, rubric, SME sign-off   |
| Chưa có privacy gate            | Lập data-flow, classification, retention, threat checklist | **Nguyễn Châu Thanh** | 21/09/2026 | Security/DPO nêu điều kiện pilot      |
| Ownership/điểm chưa xác nhận | Health retrospective; ký RACI/Growth Plan                  | **Hoàng Văn Thành**  | 05/09/2026 | Biên bản có điểm, evidence và owner |

### Gate 4

- [X] Đủ 4 dimensions, priority risk, competency và tối đa 3 action có role/deadline/evidence.
- [X] Đã gán tên owner cho 3 hành động trong Growth Plan.
- [ ] Thành viên tự chấm Team Health, đánh giá level và xác nhận cam kết/deadline.

---

# 7. Consistency Check

| Quan hệ              | Kết quả                                                                             |
| --------------------- | ------------------------------------------------------------------------------------- |
| Stakeholder -> Pitch  | Compliance Manager có trong map; small discovery đúng influence và mối quan tâm |
| Pitch -> RACI         | Product/PM là A scope/pilot; SME và Security/DPO có ownership                      |
| RACI -> Team Design   | Mọi trách nhiệm có role; capability thiếu có Partner/Outsource                  |
| Team Design -> Health | Domain Evaluation gap dẫn trực tiếp đến competency/action benchmark              |
| Health -> RACI        | Growth owner map về 3 core role; deadline nằm trong 30 ngày                        |

- [X] Logic giữa 4 artefact đã kiểm tra.
- [X] Ownership nội bộ đã được gán cho Hoàng Văn Thành, Nguyễn Châu Thanh và Bùi Hữu Nghĩa.
- [ ] Team xác nhận stance stakeholder, Team Health score và cam kết/deadline.

---

# 8. AI Usage Log

**AI được dùng để:** chuyển template thành hồ sơ dự án, gợi ý stakeholder/architecture/gap, rút gọn pitch, kiểm tra RACI và format README/PDF.

**AI không được dùng để:** bịa contact/stance đã xác nhận/feedback/metric/test/evidence; chấm Team Health hoặc cam kết Growth Plan thay team. Họ tên/mã sinh viên do người dùng cung cấp; phân công trong README là đề xuất theo yêu cầu và cần cả ba thành viên xác nhận.

| Nội dung AI hỗ trợ | Team xác minh bằng cách nào?                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| Stakeholder/stance    | Đối chiếu người thật và ghi kết quả trao đổi                                                       |
| Pitch/evidence        | Chỉ giữ evidence tồn tại; stakeholder xác nhận Small Ask                                                |
| RACI/roles            | Team và stakeholder review ownership/nguồn lực                                                             |
| Health/Growth         | Thành viên tự chấm; owner gán tên và nhận deadline                                                    |
| Business Requirements | PM, AI/Backend và QA/Eval đối chiếu tiêu chí chấp nhận; Compliance SME xác nhận nội dung pháp lý |

---

# 9. Final Deliverables

```text
Track1_Day27_Team3chim7noi_AI-Document-Compliance-Reviewer/
|-- README.md
`-- Day27_AI-Team-Lab_Team3.pdf
```

## Final Gate Checklist

- [X] Scope Day 27 đúng dự án; frontend demo được triển khai sau phần Lab.
- [X] Stakeholder Map >= 6, đủ quadrant, stance và actions.
- [X] Pitch có Conclusion First, evidence thật, Small Ask, objection.
- [X] RACI 6 task, mỗi task đúng 01 A.
- [X] Team Design đủ architecture, roles, gap, resourcing, Squad Goal.
- [X] Growth Plan <= 3 action, có role, deadline và evidence.
- [X] Có `README.md` và đúng 01 PDF 4 trang.
- [ ] Điền họ tên 3-5 thành viên, Repo Owner và GitHub URL.
- [ ] Team xác nhận stance, RACI, Health Score, competency và Growth Plan.
- [ ] Mở quyền repository và kiểm tra link cuối.

## Submission

- **Repository:** **[TEAM CẬP NHẬT GITHUB URL]**
- **PDF:** [Day27_AI-Team-Lab_Team3.pdf](./Day27_AI-Team-Lab_Team3.pdf)
- **Demo local:** `http://127.0.0.1:4173/` sau khi chạy `npm install` và `npm run dev`.

## Chạy Frontend Demo

```bash
npm install
npm run dev
```

Demo gồm Không gian review có tài liệu mẫu tiếng Việt, document highlighting và dual citation, hàng đợi phát hiện với Accept/Dismiss/Edit, Documents Dashboard, Thư viện quy tắc, Audit Log, upload/analysis simulation và report approval gate. Thư viện hiện tách 5 bộ quy định công ty và 7 nguồn pháp luật Việt Nam liên quan đến hợp đồng, giao dịch điện tử, dữ liệu cá nhân, công chứng, lưu trữ và người tiêu dùng; mỗi nguồn luật có số hiệu, ngày hiệu lực và link tới Cổng Thông tin điện tử Chính phủ.

Đây là frontend demo dùng dữ liệu mẫu; chưa kết nối model, backend hoặc dữ liệu doanh nghiệp thật. Các kiểm tra pháp luật chỉ dùng để sàng lọc và luôn phải được Pháp chế xác nhận trước khi sử dụng cho quyết định thực tế.

## Declaration

Team chỉ ký xác nhận sau khi thay các nhãn **[TEAM XÁC NHẬN]**, review toàn bộ nội dung và bảo đảm stakeholder/evidence/score/ownership phản ánh đúng thực tế.

---

**Track 1 - Day 27 AI Team Lab**
**Team 3 Chim 7 Nổi - AI Document Compliance Reviewer**
