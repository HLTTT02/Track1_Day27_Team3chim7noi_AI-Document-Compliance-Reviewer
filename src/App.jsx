import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  Bell,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  Clock3,
  Download,
  ExternalLink,
  FileCheck2,
  Files,
  FileSearch2,
  FileText,
  Filter,
  History,
  Library,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Upload,
  UserRound,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const severityRank = { critical: 0, high: 1, medium: 2, low: 3 };

const initialFindings = [
  {
    id: 'F-001',
    title: 'Thiếu thời hạn thông báo sự cố dữ liệu',
    rule: 'PRIV-04.2',
    category: 'Bảo vệ dữ liệu cá nhân',
    severity: 'critical',
    confidence: 96,
    page: 2,
    section: '4.2 Thông báo sự cố an toàn dữ liệu',
    status: 'pending',
    excerpt:
      'Bên Xử lý phải thông báo cho Bên Kiểm soát ngay khi có thể sau khi phát hiện hành vi vi phạm dữ liệu cá nhân.',
    policy:
      'Nhà cung cấp phải thông báo sự cố dữ liệu trong vòng không quá 24 giờ kể từ thời điểm phát hiện.',
    policySource: 'Chính sách bảo vệ dữ liệu cá nhân nội bộ v3.2 · Điều 4.2',
    explanation:
      'Cụm “ngay khi có thể” không tạo ra mốc thời gian kiểm chứng được và không đáp ứng ngưỡng 24 giờ của chính sách nội bộ.',
    recommendation:
      'Thay bằng: “Bên Xử lý phải thông báo cho Bên Kiểm soát trong vòng 24 giờ kể từ khi phát hiện hành vi vi phạm dữ liệu cá nhân.”',
    owner: 'Chưa phân công',
  },
  {
    id: 'F-002',
    title: 'Quyền sử dụng bên xử lý phụ quá rộng',
    rule: 'VEND-07.1',
    category: 'Rủi ro bên thứ ba',
    severity: 'high',
    confidence: 91,
    page: 2,
    section: '5.1 Bên xử lý phụ',
    status: 'pending',
    excerpt:
      'Bên Xử lý có thể chỉ định thêm bên xử lý phụ khi cần thiết để cung cấp Dịch vụ.',
    policy:
      'Mọi bên xử lý phụ mới phải được thông báo trước tối thiểu 15 ngày và cho phép Bên Kiểm soát phản đối hợp lý.',
    policySource: 'Tiêu chuẩn quản lý rủi ro bên thứ ba v2.8 · Điều 7.1',
    explanation:
      'Điều khoản cho phép bổ nhiệm đơn phương nhưng không quy định thông báo trước hoặc cơ chế phản đối.',
    recommendation:
      'Bổ sung thông báo bằng văn bản trước 15 ngày và quyền phản đối dựa trên rủi ro bảo mật hoặc quyền riêng tư.',
    owner: 'Minh Anh',
  },
  {
    id: 'F-003',
    title: 'Thời hạn lưu trữ chưa xác định',
    rule: 'RET-02.3',
    category: 'Lưu trữ dữ liệu',
    severity: 'high',
    confidence: 88,
    page: 3,
    section: '7.2 Thời hạn lưu trữ dữ liệu',
    status: 'accepted',
    excerpt:
      'Dữ liệu Cá nhân có thể được lưu giữ trong thời gian cần thiết cho các mục đích kinh doanh hợp pháp.',
    policy:
      'Hợp đồng phải nêu thời hạn lưu trữ cụ thể hoặc dẫn chiếu lịch lưu trữ đã được phê duyệt.',
    policySource: 'Quy định lưu trữ và tiêu hủy hồ sơ v4.1 · Điều 2.3',
    explanation:
      'Cụm “trong thời gian cần thiết” không xác định được ngày xóa và không dẫn chiếu lịch lưu trữ.',
    recommendation:
      'Giới hạn 90 ngày sau khi chấm dứt dịch vụ, trừ trường hợp pháp luật yêu cầu lâu hơn và phải có thông báo.',
    owner: 'Quang Huy',
  },
  {
    id: 'F-004',
    title: 'Quyền kiểm tra bị giới hạn không hợp lý',
    rule: 'AUD-06.4',
    category: 'Quyền kiểm tra, giám sát',
    severity: 'medium',
    confidence: 82,
    page: 3,
    section: '8.1 Quyền kiểm tra',
    status: 'pending',
    excerpt:
      'Việc kiểm tra chỉ được tiến hành một lần trong mỗi năm dương lịch, tùy thuộc vào phê duyệt của Bên Xử lý và các khoản phí áp dụng.',
    policy:
      'Kiểm tra khẩn cấp sau sự cố hoặc theo yêu cầu của cơ quan quản lý không được phụ thuộc vào phê duyệt của nhà cung cấp.',
    policySource: 'Tiêu chuẩn bảo đảm bên thứ ba v2.0 · Điều 6.4',
    explanation:
      'Giới hạn một lần mỗi năm và yêu cầu phê duyệt có thể ngăn cản việc kiểm tra khẩn cấp sau sự cố.',
    recommendation:
      'Thêm ngoại lệ cho sự cố an toàn thông tin, yêu cầu của cơ quan quản lý và bằng chứng về sai sót kiểm soát trọng yếu.',
    owner: 'Chưa phân công',
  },
  {
    id: 'F-005',
    title: 'Thuật ngữ mã hóa chưa thống nhất',
    rule: 'SEC-03.2',
    category: 'An toàn thông tin',
    severity: 'low',
    confidence: 74,
    page: 1,
    section: '3.1 Biện pháp kiểm soát an toàn thông tin',
    status: 'dismissed',
    excerpt:
      'Thông tin cần bảo vệ sẽ được mã hóa theo tiêu chuẩn ngành khi truyền và khi lưu trữ.',
    policy:
      'Dữ liệu ở mức hạn chế phải dùng TLS 1.2+ khi truyền và AES-256 hoặc tương đương khi lưu trữ.',
    policySource: 'Tiêu chuẩn an toàn thông tin nội bộ v5.0 · Điều 3.2',
    explanation:
      'Điều khoản chưa nêu thuật toán cụ thể, tuy nhiên phụ lục kỹ thuật đã xác nhận TLS 1.3 và AES-256.',
    recommendation: 'Dẫn chiếu trực tiếp Phụ lục An toàn thông tin A để tránh diễn giải khác nhau.',
    owner: 'Lan Chi',
  },
];

const relatedDocuments = [
  {
    id: 'DOC-2403',
    name: 'Phụ lục an toàn thông tin nhà cung cấp.pdf',
    type: 'Phụ lục an toàn thông tin',
    owner: 'Lan Chi',
    updated: '22/08/2026',
    progress: 100,
    risk: 'Thấp',
    status: 'Đã phê duyệt',
    findings: 1,
    relation: 'Quy định yêu cầu mã hóa và kiểm soát truy cập.',
  },
  {
    id: 'DOC-2402',
    name: 'Báo cáo đánh giá tác động xử lý dữ liệu.docx',
    type: 'Báo cáo đánh giá tác động',
    owner: 'Quang Huy',
    updated: '21/08/2026',
    progress: 65,
    risk: 'Trung bình',
    status: 'Đang rà soát',
    findings: 4,
    relation: 'Phân tích rủi ro đối với dữ liệu cá nhân.',
  },
  {
    id: 'DOC-2401',
    name: 'Thỏa thuận bảo mật và không tiết lộ.pdf',
    type: 'Thỏa thuận bảo mật',
    owner: 'Minh Anh',
    updated: '20/08/2026',
    progress: 100,
    risk: 'Thấp',
    status: 'Đã phê duyệt',
    findings: 2,
    relation: 'Bổ sung nghĩa vụ bảo mật giữa các bên.',
  },
  {
    id: 'DOC-2400',
    name: 'Danh sách bên xử lý phụ được phê duyệt.docx',
    type: 'Danh mục bên thứ ba',
    owner: 'Lan Chi',
    updated: '19/08/2026',
    progress: 25,
    risk: 'Cao',
    status: 'Đang rà soát',
    findings: 3,
    relation: 'Đối chiếu các đơn vị được phép tiếp nhận dữ liệu.',
  },
];

const initialDocuments = [
  {
    id: 'DOC-2408',
    name: 'Thỏa thuận xử lý dữ liệu nhà cung cấp.pdf',
    type: 'Thỏa thuận xử lý dữ liệu',
    owner: 'Minh Anh',
    updated: 'Hôm nay, 09:42',
    progress: 40,
    risk: 'Nghiêm trọng',
    status: 'Đang rà soát',
    findings: 5,
  },
  {
    id: 'DOC-2407',
    name: 'Hợp đồng khung dịch vụ điện toán đám mây.pdf',
    type: 'Hợp đồng khung dịch vụ',
    owner: 'Quang Huy',
    updated: 'Hôm qua, 16:10',
    progress: 100,
    risk: 'Trung bình',
    status: 'Đã phê duyệt',
    findings: 3,
  },
  {
    id: 'DOC-2406',
    name: 'Thông báo quyền riêng tư khách hàng phiên bản 4.docx',
    type: 'Thông báo quyền riêng tư',
    owner: 'Lan Chi',
    updated: '27/08/2026',
    progress: 100,
    risk: 'Thấp',
    status: 'Đã phê duyệt',
    findings: 2,
  },
  {
    id: 'DOC-2405',
    name: 'Biên bản đánh giá an toàn thông tin nhà cung cấp.pdf',
    type: 'Biên bản đánh giá an toàn thông tin',
    owner: 'Minh Anh',
    updated: '26/08/2026',
    progress: 75,
    risk: 'Cao',
    status: 'Đang rà soát',
    findings: 8,
  },
  {
    id: 'DOC-2404',
    name: 'Hướng dẫn xử lý dữ liệu nhân viên.pdf',
    type: 'Quy định nội bộ',
    owner: 'Quang Huy',
    updated: '23/08/2026',
    progress: 0,
    risk: 'Chờ phân tích',
    status: 'Trong hàng đợi',
    findings: 0,
  },
  ...relatedDocuments,
];

const relatedDocumentPreviews = {
  'DOC-2403': {
    kicker: 'NỘI BỘ · ĐÃ PHÊ DUYỆT',
    title: 'PHỤ LỤC AN TOÀN THÔNG TIN NHÀ CUNG CẤP',
    pages: [
      [
        ['1. Mục đích và phạm vi', 'Phụ lục này quy định các biện pháp an toàn thông tin tối thiểu mà nhà cung cấp phải duy trì trong suốt thời gian xử lý dữ liệu cho Công ty.'],
        ['2. Mã hóa dữ liệu', 'Dữ liệu hạn chế phải được mã hóa bằng TLS 1.2 trở lên khi truyền và AES-256 hoặc biện pháp tương đương khi lưu trữ. Khóa mã hóa phải được quản lý tách biệt với dữ liệu.'],
        ['3. Kiểm soát truy cập', 'Nhà cung cấp áp dụng nguyên tắc đặc quyền tối thiểu, xác thực đa yếu tố và rà soát quyền truy cập tối thiểu mỗi quý.'],
      ],
      [
        ['4. Nhật ký và giám sát', 'Nhật ký truy cập, thay đổi cấu hình và sự kiện bảo mật phải được bảo vệ khỏi sửa đổi trái phép và lưu tối thiểu 12 tháng.'],
        ['5. Quản lý lỗ hổng', 'Lỗ hổng nghiêm trọng phải được khắc phục trong 72 giờ; lỗ hổng mức cao phải có kế hoạch xử lý trong 15 ngày.'],
        ['6. Xác nhận tuân thủ', 'Nhà cung cấp cung cấp bằng chứng kiểm soát theo yêu cầu hợp lý và thông báo trước mọi thay đổi trọng yếu đối với môi trường xử lý dữ liệu.'],
      ],
    ],
  },
  'DOC-2402': {
    kicker: 'NỘI BỘ · ĐANG RÀ SOÁT',
    title: 'BÁO CÁO ĐÁNH GIÁ TÁC ĐỘNG XỬ LÝ DỮ LIỆU',
    pages: [
      [
        ['1. Hoạt động xử lý được đánh giá', 'Nhà cung cấp tiếp nhận dữ liệu định danh, thông tin liên hệ và nhật ký sử dụng để vận hành nền tảng dịch vụ cho khách hàng doanh nghiệp.'],
        ['2. Mục đích xử lý', 'Dữ liệu được sử dụng để xác thực người dùng, cung cấp dịch vụ, hỗ trợ kỹ thuật và bảo đảm an toàn hệ thống.'],
        ['3. Chủ thể dữ liệu', 'Nhóm chịu tác động gồm nhân viên, người dùng được ủy quyền và đầu mối liên hệ của khách hàng.'],
      ],
      [
        ['4. Rủi ro đã nhận diện', 'Rủi ro chính gồm truy cập quá quyền, lưu dữ liệu quá thời hạn, chuyển dữ liệu không có căn cứ và chậm thông báo sự cố.'],
        ['5. Biện pháp giảm thiểu', 'Áp dụng phân quyền theo vai trò, nhật ký kiểm toán, quy trình xóa dữ liệu, đánh giá bên xử lý phụ và diễn tập ứng phó sự cố hằng năm.'],
        ['6. Kết luận sơ bộ', 'Mức rủi ro còn lại được đánh giá là trung bình và cần hoàn tất bốn hành động khắc phục trước khi phê duyệt chính thức.'],
      ],
    ],
  },
  'DOC-2401': {
    kicker: 'MẬT · ĐÃ PHÊ DUYỆT',
    title: 'THỎA THUẬN BẢO MẬT VÀ KHÔNG TIẾT LỘ',
    pages: [
      [
        ['1. Thông tin mật', 'Thông tin mật bao gồm dữ liệu kinh doanh, dữ liệu cá nhân, tài liệu kỹ thuật, điều khoản thương mại và mọi thông tin được đánh dấu hoặc có tính chất bảo mật.'],
        ['2. Nghĩa vụ bảo mật', 'Bên nhận chỉ sử dụng Thông tin mật cho mục đích thực hiện hợp đồng và giới hạn quyền tiếp cận cho người có nhu cầu công việc hợp pháp.'],
        ['3. Ngoại lệ', 'Nghĩa vụ bảo mật không áp dụng với thông tin đã công khai hợp pháp, đã được biết trước hoặc được phát triển độc lập có bằng chứng.'],
      ],
      [
        ['4. Tiết lộ bắt buộc', 'Khi pháp luật hoặc cơ quan có thẩm quyền yêu cầu tiết lộ, Bên nhận phải thông báo trước cho Bên tiết lộ trong phạm vi pháp luật cho phép.'],
        ['5. Hoàn trả và tiêu hủy', 'Theo yêu cầu, Bên nhận phải hoàn trả hoặc tiêu hủy Thông tin mật và xác nhận hoàn tất bằng văn bản.'],
        ['6. Thời hạn', 'Nghĩa vụ bảo mật duy trì trong năm năm kể từ ngày chấm dứt hợp đồng; bí mật kinh doanh được bảo vệ theo thời hạn pháp luật quy định.'],
      ],
    ],
  },
  'DOC-2400': {
    kicker: 'NỘI BỘ · ĐANG RÀ SOÁT',
    title: 'DANH SÁCH BÊN XỬ LÝ PHỤ ĐƯỢC PHÊ DUYỆT',
    pages: [
      [
        ['1. Công ty TNHH Hạ tầng Số Việt', 'Vai trò: lưu trữ dữ liệu tại Việt Nam. Phạm vi: dữ liệu tài khoản và bản sao lưu mã hóa. Trạng thái: đã phê duyệt có điều kiện.'],
        ['2. Công ty Cổ phần Hỗ trợ Khách hàng 24H', 'Vai trò: tiếp nhận yêu cầu hỗ trợ cấp một. Phạm vi: thông tin liên hệ và nội dung phiếu hỗ trợ. Trạng thái: đã phê duyệt.'],
        ['3. Công ty TNHH Giám sát An ninh Sao Bắc', 'Vai trò: giám sát sự kiện an toàn thông tin. Phạm vi: nhật ký kỹ thuật đã giảm thiểu dữ liệu. Trạng thái: đang gia hạn đánh giá.'],
      ],
      [
        ['4. Điều kiện chỉ định mới', 'Mọi bên xử lý phụ mới phải hoàn tất thẩm định rủi ro và được thông báo bằng văn bản trước tối thiểu 15 ngày.'],
        ['5. Quyền phản đối', 'Bên Kiểm soát có quyền phản đối hợp lý khi việc chỉ định làm tăng đáng kể rủi ro đối với dữ liệu cá nhân hoặc an toàn hệ thống.'],
        ['6. Theo dõi thay đổi', 'Danh sách được rà soát hằng quý; mọi thay đổi về địa điểm xử lý, phạm vi dữ liệu hoặc nhà cung cấp hạ tầng phải được ghi nhận.'],
      ],
    ],
  },
};

const policySets = [
  {
    id: 'INT-CONTRACT', group: 'internal', name: 'Quy chế quản trị hợp đồng nội bộ', version: 'v1.4', rules: 38,
    updated: '26/08/2026', effective: '01/09/2026', status: 'Đang hiệu lực', authority: 'Phòng Pháp chế',
    summary: 'Kiểm soát vòng đời hợp đồng từ đề nghị, thẩm định, đàm phán, ký kết đến gia hạn, chấm dứt và lưu hồ sơ.',
    coverage: ['Thẩm quyền ký', 'Điều khoản bắt buộc', 'Phê duyệt ngoại lệ', 'Quản lý nghĩa vụ'],
    keyBasis: 'Ma trận phê duyệt; mẫu điều khoản chuẩn; ngưỡng giá trị; quy trình phê duyệt của Pháp chế.',
    recommendedFor: ['Hợp đồng mua bán', 'Hợp đồng dịch vụ', 'Thỏa thuận bảo mật', 'Phụ lục hợp đồng'],
  },
  {
    id: 'INT-PRIVACY', group: 'internal', name: 'Chính sách bảo vệ dữ liệu cá nhân nội bộ', version: 'v3.2', rules: 42,
    updated: '28/08/2026', effective: '01/09/2026', status: 'Đang hiệu lực', authority: 'DPO / Phòng Pháp chế',
    summary: 'Chuẩn hóa mục đích xử lý, vai trò các bên, quyền chủ thể dữ liệu, thông báo sự cố và chuyển dữ liệu.',
    coverage: ['Mục đích xử lý', 'Sự đồng ý', 'Quyền chủ thể dữ liệu', 'Ứng phó sự cố'],
    keyBasis: 'Mốc thông báo nội bộ 24 giờ; phê duyệt kép khi chuyển dữ liệu; bắt buộc có phụ lục quyền riêng tư.',
    recommendedFor: ['Thỏa thuận xử lý dữ liệu', 'Thông báo quyền riêng tư', 'Hợp đồng phần mềm dạng dịch vụ', 'Hợp đồng lao động'],
  },
  {
    id: 'INT-TPRM', group: 'internal', name: 'Tiêu chuẩn quản lý rủi ro bên thứ ba', version: 'v2.8', rules: 31,
    updated: '25/08/2026', effective: '01/08/2026', status: 'Đang hiệu lực', authority: 'Rủi ro và Tuân thủ',
    summary: 'Yêu cầu thẩm định, kiểm soát bên xử lý phụ, quyền kiểm tra, cam kết mức dịch vụ và kế hoạch chấm dứt với nhà cung cấp.',
    coverage: ['Bên xử lý phụ', 'Quyền kiểm tra', 'Cam kết mức dịch vụ', 'Kế hoạch chấm dứt'],
    keyBasis: 'Phân hạng rủi ro nhà cung cấp; thông báo thay đổi; bằng chứng kiểm soát; kế hoạch chấm dứt và chuyển giao.',
    recommendedFor: ['Hợp đồng nhà cung cấp', 'Thỏa thuận xử lý dữ liệu', 'Hợp đồng phần mềm dạng dịch vụ'],
  },
  {
    id: 'INT-SECURITY', group: 'internal', name: 'Tiêu chuẩn an toàn thông tin nội bộ', version: 'v5.0', rules: 58,
    updated: '18/08/2026', effective: '01/07/2026', status: 'Đang hiệu lực', authority: 'CISO / An toàn thông tin',
    summary: 'Đặt yêu cầu tối thiểu về mã hóa, kiểm soát truy cập, nhật ký hệ thống, sao lưu và quản lý sự cố.',
    coverage: ['Mã hóa', 'Kiểm soát truy cập', 'Nhật ký hệ thống', 'Liên tục kinh doanh'],
    keyBasis: 'TLS 1.2+; mã hóa dữ liệu lưu trữ; xác thực đa yếu tố; nhật ký kiểm toán; RTO/RPO theo phân hạng hệ thống.',
    recommendedFor: ['Phụ lục an toàn thông tin', 'Hợp đồng điện toán đám mây', 'Hợp đồng gia công CNTT'],
  },
  {
    id: 'INT-RETENTION', group: 'internal', name: 'Quy định lưu trữ và tiêu hủy hồ sơ', version: 'v4.1', rules: 24,
    updated: '12/08/2026', effective: 'Chờ phê duyệt', status: 'Dự thảo', authority: 'Bộ phận Quản lý tài liệu',
    summary: 'Quy định thời hạn lưu, tạm dừng tiêu hủy, chủ sở hữu hồ sơ, tiêu hủy an toàn và bằng chứng tiêu hủy.',
    coverage: ['Thời hạn lưu', 'Tiêu hủy', 'Tạm dừng tiêu hủy', 'Hồ sơ điện tử'],
    keyBasis: 'Lịch lưu trữ theo loại hồ sơ; tạm dừng tiêu hủy khi có tranh chấp hoặc yêu cầu điều tra.',
    recommendedFor: ['Hợp đồng', 'Biên bản', 'Hồ sơ pháp lý', 'Chứng từ điện tử'],
  },
  {
    id: 'VN-CIVIL-2015', group: 'law', name: 'Bộ luật Dân sự 2015', version: '91/2015/QH13', rules: 12,
    updated: '24/11/2015', effective: '01/01/2017', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Khung pháp lý nền tảng về giao dịch dân sự, điều kiện có hiệu lực, đại diện, giao kết, nội dung và thực hiện hợp đồng.',
    coverage: ['Năng lực chủ thể', 'Tự nguyện', 'Hình thức giao dịch', 'Nội dung hợp đồng', 'Đại diện'],
    keyBasis: 'Điều 117, 119, 385, 398 và 401. Pháp chế cần xác nhận điều khoản áp dụng cho từng loại giao dịch.',
    recommendedFor: ['Mọi hợp đồng', 'Ủy quyền', 'Biên bản thỏa thuận', 'Cam kết'],
    sourceUrl: 'https://vanban.chinhphu.vn/?classid=1&docid=183188&pageid=27160',
  },
  {
    id: 'VN-COMMERCE-2005', group: 'law', name: 'Luật Thương mại 2005', version: '36/2005/QH11', rules: 10,
    updated: '27/06/2005', effective: '01/01/2006', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Kiểm tra giao dịch thương mại, mua bán hàng hóa, cung ứng dịch vụ, chế tài, phạt vi phạm và bồi thường thiệt hại.',
    coverage: ['Mua bán hàng hóa', 'Cung ứng dịch vụ', 'Phạt vi phạm', 'Bồi thường', 'Giải quyết tranh chấp'],
    keyBasis: 'Phạm vi áp dụng phải được xác định theo chủ thể và tính chất thương mại của giao dịch.',
    recommendedFor: ['Hợp đồng mua bán', 'Hợp đồng dịch vụ', 'Phân phối', 'Đại lý'],
    sourceUrl: 'https://vanban.chinhphu.vn/?docid=14765&pageid=27160',
  },
  {
    id: 'VN-ETRANS-2023', group: 'law', name: 'Luật Giao dịch điện tử 2023', version: '20/2023/QH15', rules: 14,
    updated: '13/03/2026', effective: '01/07/2024', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Đánh giá giá trị pháp lý của thông điệp dữ liệu, chữ ký điện tử, bản gốc điện tử, chứng cứ và hợp đồng điện tử.',
    coverage: ['Thông điệp dữ liệu', 'Chữ ký điện tử', 'Bản gốc', 'Chứng cứ điện tử', 'Hợp đồng điện tử'],
    keyBasis: 'Điều 8-14 và quy định về giao kết, thực hiện hợp đồng điện tử; dùng văn bản hợp nhất khi cấu hình rule production.',
    recommendedFor: ['Hợp đồng điện tử', 'Biên bản ký số', 'Thông báo điện tử', 'Hồ sơ trực tuyến'],
    sourceUrl: 'https://vanban.chinhphu.vn/?docid=217207&pageid=27160',
  },
  {
    id: 'VN-PDP-2025', group: 'law', name: 'Luật Bảo vệ dữ liệu cá nhân 2025', version: '91/2025/QH15', rules: 18,
    updated: '31/12/2025', effective: '01/01/2026', status: 'Đang hiệu lực', authority: 'Quốc hội / Chính phủ',
    summary: 'Rà soát căn cứ xử lý, quyền của chủ thể dữ liệu, nghĩa vụ của các bên xử lý và biện pháp bảo vệ dữ liệu cá nhân.',
    coverage: ['Căn cứ xử lý', 'Quyền chủ thể dữ liệu', 'Bên kiểm soát/xử lý', 'Chuyển dữ liệu', 'Biện pháp bảo vệ'],
    keyBasis: 'Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP. Không dùng mốc nội bộ 24 giờ như một trích dẫn luật.',
    recommendedFor: ['Thỏa thuận xử lý dữ liệu', 'Thông báo quyền riêng tư', 'Hợp đồng lao động', 'Hợp đồng tiếp thị'],
    sourceUrl: 'https://vanban.chinhphu.vn/?classid=1&docid=214590&pageid=27160',
    relatedSourceUrl: 'https://vanban.chinhphu.vn/?classid=1&docid=216387&orggroupid=2&pageid=27160',
  },
  {
    id: 'VN-NOTARY-2024', group: 'law', name: 'Luật Công chứng 2024', version: '46/2024/QH15', rules: 8,
    updated: '26/11/2024', effective: '01/07/2025', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Hỗ trợ nhận diện giao dịch cần công chứng, hồ sơ, thẩm quyền, thủ tục và điều kiện công chứng điện tử.',
    coverage: ['Giao dịch phải công chứng', 'Hồ sơ công chứng', 'Thẩm quyền', 'Công chứng điện tử'],
    keyBasis: 'Luật quy định tiêu chí giao dịch phải công chứng; Điều 62-65 đặt nền tảng cho công chứng điện tử.',
    recommendedFor: ['Bất động sản', 'Ủy quyền', 'Thừa kế', 'Giao dịch cần công chứng'],
    sourceUrl: 'https://vanban.chinhphu.vn/?docid=212474&pageid=27160',
  },
  {
    id: 'VN-ARCHIVE-2024', group: 'law', name: 'Luật Lưu trữ 2024', version: '33/2024/QH15', rules: 9,
    updated: '21/06/2024', effective: '01/07/2025', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Đối chiếu quản lý tài liệu lưu trữ, tài liệu điện tử, thời hạn, quyền tiếp cận và yêu cầu bảo quản.',
    coverage: ['Tài liệu lưu trữ', 'Lưu trữ điện tử', 'Thời hạn bảo quản', 'Khai thác tài liệu'],
    keyBasis: 'Chỉ áp dụng khi tài liệu và chủ thể thuộc phạm vi điều chỉnh; cần kết hợp lịch lưu trữ chuyên ngành.',
    recommendedFor: ['Hồ sơ hành chính', 'Tài liệu lưu trữ', 'Hồ sơ điện tử'],
    sourceUrl: 'https://vanban.chinhphu.vn/?docid=211191&pageid=27160',
  },
  {
    id: 'VN-CONSUMER-2023', group: 'law', name: 'Luật Bảo vệ quyền lợi người tiêu dùng 2023', version: '19/2023/QH15', rules: 11,
    updated: '20/06/2023', effective: '01/07/2024', status: 'Đang hiệu lực', authority: 'Quốc hội',
    summary: 'Kiểm tra hợp đồng theo mẫu, điều kiện giao dịch chung, nghĩa vụ cung cấp thông tin và điều khoản bất lợi cho người tiêu dùng.',
    coverage: ['Hợp đồng theo mẫu', 'Điều kiện giao dịch chung', 'Cung cấp thông tin', 'Giao dịch từ xa'],
    keyBasis: 'Áp dụng khi một bên là người tiêu dùng; Pháp chế cần xác định điều khoản cấm hoặc phải đăng ký theo lĩnh vực.',
    recommendedFor: ['Điều khoản sử dụng', 'Hợp đồng B2C', 'Chính sách bán hàng', 'Giao dịch từ xa'],
    sourceUrl: 'https://vanban.chinhphu.vn/?classid=1&docid=208363&pageid=27160',
  },
];

const auditEvents = [
  ['09:42:18', 'Trình rà soát AI', 'Hoàn tất phân tích', 'Đã tạo 5 phát hiện từ nguồn luật và quy định nội bộ'],
  ['09:39:06', 'Minh Anh', 'Tải tài liệu', 'Thỏa thuận Xử lý Dữ liệu Nhà cung cấp.pdf'],
  ['09:26:41', 'Quang Huy', 'Chấp nhận phát hiện', 'DOC-2407 · AUD-06.4'],
  ['09:18:13', 'Lan Chi', 'Phê duyệt báo cáo', 'Customer Privacy Notice v4.docx'],
  ['08:55:32', 'Hệ thống', 'Kích hoạt bộ quy tắc', 'Chính sách bảo vệ dữ liệu cá nhân nội bộ v3.2'],
];

function StatusBadge({ children, tone = 'neutral' }) {
  return <span className={`status-badge tone-${tone}`}>{children}</span>;
}

function SeverityBadge({ level }) {
  const labels = { critical: 'Nghiêm trọng', high: 'Cao', medium: 'Trung bình', low: 'Thấp' };
  return <span className={`severity severity-${level}`}>{labels[level]}</span>;
}

function NavButton({ icon: Icon, label, id, active, count, onClick }) {
  return (
    <button className={`nav-button ${active ? 'active' : ''}`} onClick={() => onClick(id)}>
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
      {count ? <span className="nav-count">{count}</span> : null}
    </button>
  );
}

function App() {
  const [activeView, setActiveView] = useState('review');
  const [findings, setFindings] = useState(initialFindings);
  const [documents, setDocuments] = useState(initialDocuments);
  const [activeFindingId, setActiveFindingId] = useState('F-001');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(2);
  const [editing, setEditing] = useState(false);
  const [draftRecommendation, setDraftRecommendation] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [toast, setToast] = useState('');
  const [mobilePane, setMobilePane] = useState('document');
  const fileInputRef = useRef(null);

  const activeFinding = findings.find((finding) => finding.id === activeFindingId) || findings[0];
  const pendingCount = findings.filter((finding) => finding.status === 'pending').length;
  const reviewedCount = findings.length - pendingCount;
  const progress = Math.round((reviewedCount / findings.length) * 100);

  const filteredFindings = useMemo(() => {
    return findings
      .filter((finding) => statusFilter === 'all' || finding.status === statusFilter)
      .filter((finding) => severityFilter === 'all' || finding.severity === severityFilter)
      .filter((finding) => {
        const needle = search.trim().toLowerCase();
        return !needle || `${finding.title} ${finding.rule} ${finding.category}`.toLowerCase().includes(needle);
      })
      .sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);
  }, [findings, search, severityFilter, statusFilter]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(''), 2600);
  };

  const updateFinding = (id, patch, message) => {
    setFindings((current) => current.map((finding) => (finding.id === id ? { ...finding, ...patch } : finding)));
    showToast(message);
  };

  const moveToNextPending = (currentId) => {
    const next = findings.find((finding) => finding.status === 'pending' && finding.id !== currentId);
    if (next) {
      setActiveFindingId(next.id);
      setPage(next.page);
    }
  };

  const acceptFinding = () => {
    updateFinding(activeFinding.id, { status: 'accepted' }, `${activeFinding.id} đã được chấp nhận`);
    moveToNextPending(activeFinding.id);
  };

  const dismissFinding = () => {
    updateFinding(activeFinding.id, { status: 'dismissed' }, `${activeFinding.id} đã được loại khỏi báo cáo`);
    moveToNextPending(activeFinding.id);
  };

  const reopenFinding = () => {
    updateFinding(activeFinding.id, { status: 'pending' }, `${activeFinding.id} đã được mở lại`);
  };

  const startEditing = () => {
    setDraftRecommendation(activeFinding.recommendation);
    setEditing(true);
  };

  const saveRecommendation = () => {
    updateFinding(activeFinding.id, { recommendation: draftRecommendation }, 'Đã lưu nội dung đề xuất');
    setEditing(false);
  };

  const selectFinding = (finding) => {
    setActiveFindingId(finding.id);
    setPage(finding.page);
    setEditing(false);
    setMobilePane('findings');
  };

  const navigate = (view) => {
    setActiveView(view);
    setMobilePane('document');
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    setAnalyzing(true);
    setAnalysisProgress(12);
    const steps = [31, 58, 79, 100];
    steps.forEach((value, index) => {
      window.setTimeout(() => setAnalysisProgress(value), 450 * (index + 1));
    });
    window.setTimeout(() => {
      const nextDocument = {
        id: `DOC-${2410 + documents.length}`,
        name: selectedFile.name,
        type: 'Tài liệu đã tải lên',
        owner: 'Bạn',
        updated: 'Vừa xong',
        progress: 0,
        risk: 'Chờ phân tích',
        status: 'Trong hàng đợi',
        findings: 0,
      };
      setDocuments((current) => [nextDocument, ...current]);
      setAnalyzing(false);
      setSelectedFile(null);
      setUploadOpen(false);
      setAnalysisProgress(0);
      navigate('documents');
      showToast('Tài liệu đã vào hàng đợi phân tích');
    }, 2250);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark"><ShieldCheck size={22} /></div>
          <div><strong>AI Tuân thủ</strong><span>Trình rà soát tài liệu</span></div>
        </div>
        <div className="workspace-picker">
          <span>Không gian làm việc</span>
          <button><b>Tuân thủ Việt Nam</b><ChevronDown size={15} /></button>
        </div>
        <nav className="main-nav" aria-label="Điều hướng chính">
          <NavButton icon={FileSearch2} label="Không gian rà soát" id="review" active={activeView === 'review'} count={pendingCount} onClick={navigate} />
          <NavButton icon={Files} label="Tài liệu" id="documents" active={activeView === 'documents'} onClick={navigate} />
          <NavButton icon={Library} label="Thư viện quy tắc" id="policies" active={activeView === 'policies'} onClick={navigate} />
          <NavButton icon={History} label="Nhật ký kiểm toán" id="audit" active={activeView === 'audit'} onClick={navigate} />
        </nav>
        <div className="sidebar-foot">
          <div className="security-note"><ShieldCheck size={16} /><span>Con người phải rà soát trước khi phê duyệt.</span></div>
          <button className="profile-button"><span className="avatar">MA</span><span><b>Minh Anh</b><small>Chuyên viên tuân thủ</small></span><MoreHorizontal size={17} /></button>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <button className="icon-button mobile-menu" title="Mở menu"><Menu size={20} /></button>
          <div className="topbar-title">
            <span>AI Document Compliance Reviewer</span>
            <small>Không gian tuân thủ Việt Nam</small>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" title="Trợ giúp"><CircleHelp size={19} /></button>
            <button className="icon-button has-dot" title="Thông báo"><Bell size={19} /></button>
            <button className="primary-button" onClick={() => setUploadOpen(true)}><Upload size={17} />Tải tài liệu</button>
          </div>
        </header>

        {activeView === 'review' && (
          <ReviewWorkspace
            activeFinding={activeFinding}
            findings={filteredFindings}
            allFindings={findings}
            page={page}
            setPage={setPage}
            zoom={zoom}
            setZoom={setZoom}
            progress={progress}
            pendingCount={pendingCount}
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            severityFilter={severityFilter}
            setSeverityFilter={setSeverityFilter}
            selectFinding={selectFinding}
            acceptFinding={acceptFinding}
            dismissFinding={dismissFinding}
            reopenFinding={reopenFinding}
            editing={editing}
            draftRecommendation={draftRecommendation}
            setDraftRecommendation={setDraftRecommendation}
            startEditing={startEditing}
            saveRecommendation={saveRecommendation}
            setEditing={setEditing}
            setReportOpen={setReportOpen}
            mobilePane={mobilePane}
            setMobilePane={setMobilePane}
            showToast={showToast}
          />
        )}
        {activeView === 'documents' && <DocumentsView documents={documents} onUpload={() => setUploadOpen(true)} onOpen={() => navigate('review')} />}
        {activeView === 'policies' && <PoliciesView />}
        {activeView === 'audit' && <AuditView />}
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng di động">
        <NavButton icon={FileSearch2} label="Rà soát" id="review" active={activeView === 'review'} onClick={navigate} />
        <NavButton icon={Files} label="Tài liệu" id="documents" active={activeView === 'documents'} onClick={navigate} />
        <NavButton icon={Library} label="Quy tắc" id="policies" active={activeView === 'policies'} onClick={navigate} />
        <NavButton icon={History} label="Nhật ký" id="audit" active={activeView === 'audit'} onClick={navigate} />
      </nav>

      {uploadOpen && (
        <UploadModal
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
          analyzing={analyzing}
          analysisProgress={analysisProgress}
          handleAnalyze={handleAnalyze}
          onClose={() => !analyzing && setUploadOpen(false)}
          fileInputRef={fileInputRef}
        />
      )}
      {reportOpen && <ReportModal findings={findings} pendingCount={pendingCount} onClose={() => setReportOpen(false)} showToast={showToast} />}
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

function ReviewWorkspace(props) {
  const {
    activeFinding, findings, allFindings, page, setPage, zoom, setZoom, progress, pendingCount,
    search, setSearch, statusFilter, setStatusFilter, severityFilter, setSeverityFilter,
    selectFinding, acceptFinding, dismissFinding, reopenFinding, editing, draftRecommendation,
    setDraftRecommendation, startEditing, saveRecommendation, setEditing, setReportOpen,
    mobilePane, setMobilePane, showToast,
  } = props;
  const documentStageRef = useRef(null);
  const [selectedDocumentId, setSelectedDocumentId] = useState('DOC-2408');
  const primaryDocument = initialDocuments[0];
  const selectedDocument = selectedDocumentId === primaryDocument.id
    ? primaryDocument
    : relatedDocuments.find((document) => document.id === selectedDocumentId) || primaryDocument;
  const isPrimaryDocument = selectedDocument.id === primaryDocument.id;
  const selectedPreview = relatedDocumentPreviews[selectedDocument.id];
  const pageCount = isPrimaryDocument ? 4 : selectedPreview.pages.length;
  const displayedProgress = isPrimaryDocument ? progress : selectedDocument.progress;
  const documentTitle = selectedDocument.name.replace(/\.(pdf|docx)$/i, '');
  const scrollDocument = (direction) => {
    documentStageRef.current?.scrollBy({ top: direction * 440, behavior: 'smooth' });
  };
  const openDocument = (document) => {
    setSelectedDocumentId(document.id);
    setPage(1);
    setMobilePane('document');
    window.requestAnimationFrame(() => documentStageRef.current?.scrollTo({ top: 0, behavior: 'smooth' }));
    showToast(`Đang mở ${document.name}`);
  };
  const handleFindingSelection = (finding) => {
    if (!isPrimaryDocument) setSelectedDocumentId(primaryDocument.id);
    selectFinding(finding);
    window.requestAnimationFrame(() => documentStageRef.current?.scrollTo({ top: 0, behavior: 'smooth' }));
  };

  return (
    <main className="review-page">
      <section className="review-heading">
        <div>
          <div className="eyebrow">
            {!isPrimaryDocument && <button className="breadcrumb-back" onClick={() => openDocument(primaryDocument)}><ChevronLeft size={13} />Tài liệu chính</button>}
            {!isPrimaryDocument && <ChevronRight size={13} />}
            <span>{selectedDocument.id}</span><ChevronRight size={13} /><span>Rà soát</span>
          </div>
          <h1>{documentTitle}</h1>
          <div className="document-meta"><StatusBadge tone={selectedDocument.status === 'Đã phê duyệt' ? 'green' : 'amber'}>{selectedDocument.status}</StatusBadge><span><Clock3 size={14} />Cập nhật {selectedDocument.updated.toLowerCase()}</span><span>{isPrimaryDocument ? 'Nguồn kiểm tra: luật Việt Nam + quy định nội bộ' : selectedDocument.relation}</span></div>
        </div>
        <div className="review-progress">
          <div><span>Tiến độ rà soát</span><b>{displayedProgress}%</b></div>
          <div className="progress-track"><span style={{ width: `${displayedProgress}%` }} /></div>
          <small>{isPrimaryDocument ? `${pendingCount} phát hiện đang chờ` : `${selectedDocument.findings} phát hiện trong hồ sơ`}</small>
        </div>
        {isPrimaryDocument
          ? <button className="secondary-button" onClick={() => setReportOpen(true)}><FileCheck2 size={17} />Xem báo cáo</button>
          : <button className="secondary-button" onClick={() => openDocument(primaryDocument)}><ChevronLeft size={17} />Tài liệu chính</button>}
        <button className="icon-button" title="Tùy chọn"><MoreHorizontal size={19} /></button>
      </section>

      <section className="related-documents-band" aria-labelledby="related-documents-title">
        <div className="related-documents-label">
          <span className="related-icon"><Files size={17} /></span>
          <span><b id="related-documents-title">Tài liệu liên quan</b><small>4 hồ sơ dùng để đối chiếu</small></span>
        </div>
        <div className="related-documents-list">
          {relatedDocuments.map((document) => (
            <button key={document.id} className={`related-document ${selectedDocument.id === document.id ? 'active' : ''}`} title={document.relation} aria-pressed={selectedDocument.id === document.id} onClick={() => openDocument(document)}>
              <FileText size={16} />
              <span><b>{document.name.replace(/\.(pdf|docx)$/i, '')}</b><small>{document.id} · {document.status}</small></span>
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
      </section>

      <div className="mobile-pane-switch" role="tablist">
        <button className={mobilePane === 'document' ? 'active' : ''} onClick={() => setMobilePane('document')}><FileText size={16} />Tài liệu</button>
        <button className={mobilePane === 'findings' ? 'active' : ''} onClick={() => setMobilePane('findings')}><ShieldAlert size={16} />{isPrimaryDocument ? 'Phát hiện' : 'Đối chiếu'} ({allFindings.length})</button>
      </div>

      <section className={`review-layout mobile-${mobilePane}`}>
        <div className="document-pane">
          <div className="pane-toolbar">
            <div className="page-controls">
              <button className="icon-button small" title="Trang trước" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft size={17} /></button>
              <span>Trang <b>{page}</b> / {pageCount}</span>
              <button className="icon-button small" title="Trang sau" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}><ChevronRight size={17} /></button>
            </div>
            <div className="zoom-controls">
              <button className="icon-button small" title="Thu nhỏ" onClick={() => setZoom((value) => Math.max(75, value - 10))}><ZoomOut size={17} /></button>
              <span>{zoom}%</span>
              <button className="icon-button small" title="Phóng to" onClick={() => setZoom((value) => Math.min(130, value + 10))}><ZoomIn size={17} /></button>
            </div>
          </div>
          <div className="document-stage" ref={documentStageRef}>
            <div className="paper" style={{ '--paper-scale': zoom / 100 }}>
              {isPrimaryDocument ? <DocumentPage page={page} activeFinding={activeFinding} onFindingClick={(id) => {
                const finding = allFindings.find((item) => item.id === id);
                if (finding) handleFindingSelection(finding);
              }} /> : <RelatedDocumentPage document={selectedDocument} preview={selectedPreview} page={page} />}
            </div>
          </div>
          <div className="document-scroll-controls" aria-label="Điều khiển cuộn tài liệu">
            <button className="icon-button" title="Cuộn lên" aria-label="Cuộn tài liệu lên" onClick={() => scrollDocument(-1)}><ChevronUp size={18} /></button>
            <button className="icon-button" title="Cuộn xuống" aria-label="Cuộn tài liệu xuống" onClick={() => scrollDocument(1)}><ChevronDown size={18} /></button>
          </div>
        </div>

        <aside className="findings-pane">
          <div className="finding-queue">
            <div className="pane-title"><div><h2>{isPrimaryDocument ? 'Điểm cần rà soát' : 'Điểm đối chiếu tài liệu chính'}</h2><StatusBadge>{findings.length}</StatusBadge></div><button className="icon-button small" title="Sắp xếp"><ArrowDownUp size={16} /></button></div>
            <div className="finding-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm phát hiện hoặc quy tắc" /></div>
            <div className="filter-row">
              <div className="select-wrap"><Filter size={14} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">Mọi trạng thái</option><option value="pending">Đang chờ</option><option value="accepted">Đã nhận</option><option value="dismissed">Đã loại</option></select></div>
              <div className="select-wrap"><select value={severityFilter} onChange={(event) => setSeverityFilter(event.target.value)}><option value="all">Mọi mức độ</option><option value="critical">Nghiêm trọng</option><option value="high">Cao</option><option value="medium">Trung bình</option><option value="low">Thấp</option></select></div>
            </div>
            <div className="finding-list">
              {findings.length ? findings.map((finding) => (
                <button key={finding.id} className={`finding-item ${activeFinding.id === finding.id ? 'active' : ''}`} onClick={() => handleFindingSelection(finding)}>
                  <span className={`risk-bar severity-${finding.severity}`} />
                  <span className="finding-item-main"><span className="finding-item-top"><SeverityBadge level={finding.severity} /><span className={`review-state state-${finding.status}`}>{finding.status === 'pending' ? 'Đang chờ' : finding.status === 'accepted' ? 'Đã nhận' : 'Đã loại'}</span></span><b>{finding.title}</b><small>{finding.rule} · Trang {finding.page}</small></span>
                  <ChevronRight size={16} />
                </button>
              )) : <div className="empty-state"><Search size={24} /><b>Không tìm thấy phát hiện</b><span>Thử thay đổi bộ lọc.</span></div>}
            </div>
          </div>

          <FindingDetail
            finding={activeFinding}
            editing={editing}
            draftRecommendation={draftRecommendation}
            setDraftRecommendation={setDraftRecommendation}
            startEditing={startEditing}
            saveRecommendation={saveRecommendation}
            setEditing={setEditing}
            acceptFinding={acceptFinding}
            dismissFinding={dismissFinding}
            reopenFinding={reopenFinding}
          />
        </aside>
      </section>
    </main>
  );
}

function DocumentPage({ page, activeFinding, onFindingClick }) {
  const Mark = ({ id, children }) => {
    const finding = initialFindings.find((item) => item.id === id);
    return <button className={`document-highlight severity-${finding.severity} ${activeFinding.id === id ? 'active' : ''}`} onClick={() => onFindingClick(id)}>{children}<span>{id}</span></button>;
  };

  if (page === 1) {
    return <article className="contract"><div className="doc-kicker">MẬT · DỰ THẢO</div><h2>THỎA THUẬN XỬ LÝ DỮ LIỆU</h2><p className="doc-lead">Thỏa thuận Xử lý Dữ liệu này (“Thỏa thuận”) được ký kết giữa Công ty Cổ phần Dịch vụ Số An Phát (“Bên Kiểm soát”) và Công ty TNHH Nền tảng Đám mây Việt (“Bên Xử lý”).</p><h3>1. Định nghĩa</h3><p>Các thuật ngữ Dữ liệu Cá nhân, Xử lý Dữ liệu và Cơ quan Giám sát được hiểu theo quy định của pháp luật hiện hành về bảo vệ dữ liệu cá nhân.</p><h3>2. Phạm vi và chỉ dẫn xử lý</h3><p>Bên Xử lý chỉ được xử lý Dữ liệu Cá nhân theo chỉ dẫn bằng văn bản của Bên Kiểm soát và chỉ nhằm mục đích cung cấp Dịch vụ.</p><h3>3. Biện pháp kiểm soát an toàn thông tin</h3><p><Mark id="F-005">Thông tin cần bảo vệ sẽ được mã hóa theo tiêu chuẩn ngành khi truyền và khi lưu trữ.</Mark> Bên Xử lý phải duy trì các biện pháp bảo vệ về quản trị, vật lý và kỹ thuật phù hợp với tính chất của Dữ liệu Cá nhân.</p><p className="doc-page-number">1</p></article>;
  }
  if (page === 2) {
    return <article className="contract"><div className="doc-kicker">MẬT · DỰ THẢO</div><h2>THỎA THUẬN XỬ LÝ DỮ LIỆU</h2><h3>4. Sự cố an toàn dữ liệu</h3><p>4.1 Bên Xử lý phải duy trì kế hoạch ứng phó sự cố bằng văn bản và kiểm thử kế hoạch ít nhất mỗi năm một lần.</p><p>4.2 <Mark id="F-001">Bên Xử lý phải thông báo cho Bên Kiểm soát ngay khi có thể sau khi phát hiện hành vi vi phạm dữ liệu cá nhân.</Mark> Thông báo phải mô tả tính chất của sự cố và các biện pháp khắc phục đã thực hiện.</p><h3>5. Bên xử lý phụ</h3><p>5.1 <Mark id="F-002">Bên Xử lý có thể chỉ định thêm bên xử lý phụ khi cần thiết để cung cấp Dịch vụ.</Mark> Bên Xử lý vẫn chịu trách nhiệm đối với hoạt động của từng bên xử lý phụ.</p><p>5.2 Danh sách bên xử lý phụ hiện hành được công bố tại cổng thông tin tin cậy của Bên Xử lý.</p><h3>6. Yêu cầu của chủ thể dữ liệu</h3><p>Bên Xử lý phải hỗ trợ hợp lý cho Bên Kiểm soát trong việc phản hồi yêu cầu của chủ thể dữ liệu.</p><p className="doc-page-number">2</p></article>;
  }
  if (page === 3) {
    return <article className="contract"><div className="doc-kicker">MẬT · DỰ THẢO</div><h2>THỎA THUẬN XỬ LÝ DỮ LIỆU</h2><h3>7. Hoàn trả và xóa dữ liệu</h3><p>7.1 Khi Thỏa thuận chấm dứt, Bên Xử lý phải hoàn trả hoặc xóa Dữ liệu Cá nhân theo chỉ dẫn bằng văn bản của Bên Kiểm soát.</p><p>7.2 <Mark id="F-003">Dữ liệu Cá nhân có thể được lưu giữ trong thời gian cần thiết cho các mục đích kinh doanh hợp pháp.</Mark> Bản sao lưu trữ vẫn phải tuân thủ Thỏa thuận này.</p><h3>8. Quyền kiểm tra</h3><p>8.1 <Mark id="F-004">Việc kiểm tra chỉ được tiến hành một lần trong mỗi năm dương lịch, tùy thuộc vào phê duyệt của Bên Xử lý và các khoản phí áp dụng.</Mark></p><p>8.2 Bên Xử lý có thể đáp ứng yêu cầu kiểm tra bằng cách cung cấp báo cáo bảo đảm độc lập gần nhất.</p><h3>9. Chuyển dữ liệu ra nước ngoài</h3><p>Bên Xử lý phải bảo đảm có cơ chế chuyển dữ liệu phù hợp trước khi chuyển Dữ liệu Cá nhân tới quốc gia hoặc vùng lãnh thổ bị hạn chế.</p><p className="doc-page-number">3</p></article>;
  }
  return <article className="contract"><div className="doc-kicker">MẬT · DỰ THẢO</div><h2>THỎA THUẬN XỬ LÝ DỮ LIỆU</h2><h3>10. Trách nhiệm pháp lý</h3><p>Trách nhiệm của mỗi bên theo Thỏa thuận này tuân theo các giới hạn quy định tại Hợp đồng Dịch vụ Chính, trừ trường hợp pháp luật hiện hành không cho phép giới hạn trách nhiệm.</p><h3>11. Thứ tự ưu tiên áp dụng</h3><p>Nếu có mâu thuẫn, Thỏa thuận này được ưu tiên áp dụng so với Hợp đồng Dịch vụ Chính đối với hoạt động Xử lý Dữ liệu Cá nhân.</p><h3>12. Chữ ký</h3><div className="signature-grid"><div><span>Đại diện Bên Kiểm soát</span><b>Công ty Cổ phần Dịch vụ Số An Phát</b><i>Chữ ký của người có thẩm quyền</i></div><div><span>Đại diện Bên Xử lý</span><b>Công ty TNHH Nền tảng Đám mây Việt</b><i>Chữ ký của người có thẩm quyền</i></div></div><p className="doc-page-number">4</p></article>;
}

function RelatedDocumentPage({ document, preview, page }) {
  const sections = preview.pages[page - 1] || preview.pages[0];
  return (
    <article className="contract related-contract">
      <div className="doc-kicker">{preview.kicker}</div>
      <h2>{preview.title}</h2>
      <div className="related-doc-reference"><span>Mã hồ sơ</span><b>{document.id}</b><span>Người phụ trách</span><b>{document.owner}</b></div>
      {sections.map(([heading, content]) => <section key={heading}><h3>{heading}</h3><p>{content}</p></section>)}
      <div className="related-document-note"><ShieldCheck size={16} /><p><b>Vai trò trong hồ sơ rà soát</b><span>{document.relation}</span></p></div>
      <p className="doc-page-number">{page}</p>
    </article>
  );
}

function FindingDetail({ finding, editing, draftRecommendation, setDraftRecommendation, startEditing, saveRecommendation, setEditing, acceptFinding, dismissFinding, reopenFinding }) {
  return (
    <div className="finding-detail">
      <div className="detail-header">
        <div><div className="detail-tags"><SeverityBadge level={finding.severity} /><span>{finding.rule}</span><span>{finding.confidence}% độ tin cậy</span></div><h2>{finding.title}</h2><p>{finding.category} · Trang {finding.page} · {finding.section}</p></div>
        <button className="icon-button small" title="Tùy chọn"><MoreHorizontal size={17} /></button>
      </div>
      <div className="detail-scroll">
        <section className="detail-section"><h3><FileText size={16} />Trích dẫn tài liệu</h3><blockquote>{finding.excerpt}</blockquote><button className="text-button"><ExternalLink size={14} />Mở tại trang {finding.page}</button></section>
        <section className="detail-section"><h3><BookOpenCheck size={16} />Quy tắc đối chiếu</h3><blockquote className="policy-quote">{finding.policy}</blockquote><p className="source-line">{finding.policySource}</p></section>
        <section className="detail-section"><h3><ShieldAlert size={16} />Giải thích</h3><p>{finding.explanation}</p></section>
        <section className="detail-section recommendation"><div className="section-title-row"><h3><Pencil size={16} />Đề xuất chỉnh sửa</h3>{!editing && <button className="icon-button small" title="Sửa đề xuất" onClick={startEditing}><Pencil size={15} /></button>}</div>{editing ? <><textarea value={draftRecommendation} onChange={(event) => setDraftRecommendation(event.target.value)} /><div className="inline-actions"><button className="text-button muted" onClick={() => setEditing(false)}>Hủy</button><button className="small-save" onClick={saveRecommendation}><Check size={14} />Lưu</button></div></> : <p>{finding.recommendation}</p>}</section>
        <section className="detail-section mini-audit"><h3><History size={16} />Hoạt động</h3><div><span className="avatar tiny">AI</span><p><b>Trình rà soát AI</b> tạo phát hiện này<small>Hôm nay, 09:42</small></p></div></section>
      </div>
      <div className="decision-bar">
        {finding.status === 'pending' ? <><button className="dismiss-button" onClick={dismissFinding}><XCircle size={17} />Loại phát hiện</button><button className="accept-button" onClick={acceptFinding}><CheckCircle2 size={17} />Chấp nhận</button></> : <><StatusBadge tone={finding.status === 'accepted' ? 'green' : 'neutral'}>{finding.status === 'accepted' ? 'Đã chấp nhận' : 'Đã loại'}</StatusBadge><button className="secondary-button" onClick={reopenFinding}><RotateCcw size={16} />Mở lại</button></>}
      </div>
    </div>
  );
}

function DocumentsView({ documents, onUpload, onOpen }) {
  const [query, setQuery] = useState('');
  const filtered = documents.filter((document) => document.name.toLowerCase().includes(query.toLowerCase()));
  const metric = (label, value, sub, icon) => ({ label, value, sub, icon });
  const reviewingDocuments = documents.filter((document) => document.status === 'Đang rà soát');
  const approvedDocuments = documents.filter((document) => document.status === 'Đã phê duyệt');
  const priorityDocuments = documents.filter((document) => ['Nghiêm trọng', 'Cao'].includes(document.risk));
  const pendingFindings = reviewingDocuments.reduce((total, document) => total + document.findings, 0);
  const metrics = [
    metric('Đang rà soát', reviewingDocuments.length, `${pendingFindings} phát hiện cần xử lý`, FileSearch2),
    metric('Đã phê duyệt', approvedDocuments.length, 'Trong danh sách hiện tại', FileCheck2),
    metric('Ưu tiên cao', priorityDocuments.length, 'Rủi ro cao hoặc nghiêm trọng', ShieldAlert),
    metric('Thời gian rà soát trung bình', '1,8 giờ', 'Giảm 22 phút', Clock3),
  ];
  const riskTone = (risk) => {
    if (risk === 'Nghiêm trọng' || risk === 'Cao') return 'red';
    if (risk === 'Trung bình') return 'amber';
    if (risk === 'Thấp') return 'green';
    return 'neutral';
  };

  return (
    <main className="content-page">
      <div className="page-heading">
        <div><span className="eyebrow-text">Không gian làm việc</span><h1>Tài liệu</h1><p>Quản lý hồ sơ và trạng thái rà soát tuân thủ.</p></div>
        <button className="primary-button" onClick={onUpload}><Upload size={17} />Tải tài liệu</button>
      </div>
      <section className="metrics-grid">
        {metrics.map(({ label, value, sub, icon: Icon }) => <div className="metric" key={label}><div><span>{label}</span><b>{value}</b><small>{sub}</small></div><span className="metric-icon"><Icon size={20} /></span></div>)}
      </section>
      <section className="table-section">
        <div className="table-toolbar"><div className="finding-search wide"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm theo tên tài liệu" /></div><button className="secondary-button"><Filter size={16} />Bộ lọc</button><button className="icon-button" title="Tùy chọn hiển thị"><MoreHorizontal size={18} /></button></div>
        <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Tài liệu</th><th>Người phụ trách</th><th>Rủi ro</th><th>Tiến độ</th><th>Cập nhật</th><th /></tr></thead><tbody>{filtered.map((document) => <tr key={document.id}><td><button className="document-name" onClick={onOpen}><span className="file-icon"><FileText size={18} /></span><span><b>{document.name}</b><small>{document.id} · {document.type} · {document.findings} phát hiện</small></span></button></td><td><span className="owner-cell"><span className="avatar tiny">{document.owner.split(' ').map((part) => part[0]).join('').slice(-2)}</span>{document.owner}</span></td><td><StatusBadge tone={riskTone(document.risk)}>{document.risk}</StatusBadge></td><td><div className="table-progress"><span>{document.status}</span><div className="progress-track"><i style={{ width: `${document.progress}%` }} /></div></div></td><td>{document.updated}</td><td><button className="icon-button small" title="Tùy chọn"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div>
      </section>
    </main>
  );
}

function PoliciesView() {
  const [activeId, setActiveId] = useState(policySets[0].id);
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const visiblePolicies = policySets.filter((policy) => {
    const matchesGroup = group === 'all' || policy.group === group;
    const needle = query.trim().toLowerCase();
    const matchesQuery = !needle || `${policy.name} ${policy.version} ${policy.authority}`.toLowerCase().includes(needle);
    return matchesGroup && matchesQuery;
  });
  const selected = visiblePolicies.find((policy) => policy.id === activeId) || visiblePolicies[0] || policySets[0];
  const SourceIcon = selected.group === 'law' ? Scale : BookOpenCheck;

  return (
    <main className="content-page">
      <div className="page-heading">
        <div><span className="eyebrow-text">Kho tri thức kiểm soát</span><h1>Thư viện quy tắc</h1><p>Quy định nội bộ và văn bản pháp luật Việt Nam có phiên bản, nguồn và phạm vi áp dụng.</p></div>
        <button className="primary-button"><Plus size={17} />Thêm bộ quy tắc</button>
      </div>
      <div className="legal-disclaimer"><Scale size={18} /><p><b>Bộ quy tắc pháp luật chỉ hỗ trợ sàng lọc.</b> Kết quả phải được Pháp chế xác nhận theo loại giao dịch, văn bản sửa đổi và tình huống thực tế.</p></div>
      <div className="policy-tabs" role="tablist">
        <button className={group === 'all' ? 'active' : ''} onClick={() => setGroup('all')}>Tất cả <span>{policySets.length}</span></button>
        <button className={group === 'internal' ? 'active' : ''} onClick={() => setGroup('internal')}>Quy định công ty <span>{policySets.filter((item) => item.group === 'internal').length}</span></button>
        <button className={group === 'law' ? 'active' : ''} onClick={() => setGroup('law')}>Luật Việt Nam <span>{policySets.filter((item) => item.group === 'law').length}</span></button>
      </div>
      <div className="policy-layout">
        <section className="policy-list table-section">
          <div className="table-toolbar"><div className="finding-search wide"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm tên, số hiệu hoặc cơ quan ban hành" /></div><button className="secondary-button"><Filter size={16} />Đang hiệu lực</button></div>
          <div className="policy-scroll">
            {visiblePolicies.map((policy) => {
              const Icon = policy.group === 'law' ? Scale : BookOpenCheck;
              return <button key={policy.id} className={`policy-row ${selected.id === policy.id ? 'active' : ''}`} onClick={() => setActiveId(policy.id)}><span className={`policy-icon ${policy.group}`}><Icon size={20} /></span><span className="policy-row-main"><span className="source-type">{policy.group === 'law' ? 'Pháp luật Việt Nam' : 'Quy định nội bộ'}</span><b>{policy.name}</b><small>{policy.version} · {policy.rules} kiểm tra demo</small></span><StatusBadge tone={policy.status === 'Đang hiệu lực' ? 'green' : 'amber'}>{policy.status}</StatusBadge><ChevronRight size={17} /></button>;
            })}
            {!visiblePolicies.length && <div className="empty-state"><Search size={24} /><b>Không tìm thấy bộ quy tắc</b><span>Thử đổi nhóm hoặc từ khóa.</span></div>}
          </div>
        </section>
        <aside className="policy-detail">
          <div className="policy-detail-head"><span className={`policy-icon large ${selected.group}`}><SourceIcon size={25} /></span><div><div className="detail-tags"><StatusBadge tone={selected.status === 'Đang hiệu lực' ? 'green' : 'amber'}>{selected.status}</StatusBadge><span>{selected.group === 'law' ? 'Văn bản pháp luật' : 'Quy định công ty'}</span></div><h2>{selected.name}</h2><p>{selected.version} · {selected.rules} kiểm tra demo</p></div><button className="icon-button"><MoreHorizontal size={18} /></button></div>
          <div className="policy-stats"><div><span>Ngày hiệu lực</span><b>{selected.effective}</b></div><div><span>Cơ quan / Chủ sở hữu</span><b>{selected.authority}</b></div><div><span>Cập nhật nguồn</span><b>{selected.updated}</b></div></div>
          <section><h3>Mục tiêu rà soát</h3><p className="policy-summary">{selected.summary}</p></section>
          <section><h3>Phạm vi kiểm tra gợi ý</h3><div className="tag-list">{selected.coverage.map((item) => <span key={item}>{item}</span>)}</div></section>
          <section><h3>Căn cứ / kiểm soát trọng tâm</h3><p className="basis-box">{selected.keyBasis}</p></section>
          <section><h3>Loại tài liệu nên áp dụng</h3><div className="tag-list document-types">{selected.recommendedFor.map((item) => <span key={item}>{item}</span>)}</div></section>
          {selected.sourceUrl ? <div className="source-actions"><a className="secondary-button full source-link" href={selected.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} />Mở nguồn chính thức</a>{selected.relatedSourceUrl && <a className="secondary-button full source-link" href={selected.relatedSourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} />Nghị định 356/2025/NĐ-CP</a>}</div> : <button className="secondary-button full"><ExternalLink size={16} />Mở tài liệu nội bộ</button>}
        </aside>
      </div>
    </main>
  );
}

function AuditView() {
  return <main className="content-page"><div className="page-heading"><div><span className="eyebrow-text">Quản trị</span><h1>Nhật ký kiểm toán</h1><p>Dấu vết không thể chỉnh sửa của hoạt động rà soát và bộ quy tắc.</p></div><button className="secondary-button"><Download size={17} />Xuất CSV</button></div><section className="audit-summary"><div><ShieldCheck size={20} /><span><b>Nhật ký kiểm toán đang hoạt động</b><small>Lưu người dùng, thời điểm, tài liệu, phiên bản quy tắc và quyết định.</small></span></div><StatusBadge tone="green">Ổn định</StatusBadge></section><section className="table-section"><div className="table-toolbar"><div className="finding-search wide"><Search size={16} /><input placeholder="Tìm sự kiện, người dùng hoặc tài liệu" /></div><button className="secondary-button"><Filter size={16} />Hôm nay</button></div><div className="audit-list">{auditEvents.map(([time, actor, action, detail], index) => <div className="audit-row" key={`${time}-${action}`}><div className="audit-time"><b>{time}</b><span>29/08/2026</span></div><span className={`audit-dot ${index === 0 ? 'active' : ''}`} /><span className="avatar tiny">{actor === 'Trình rà soát AI' ? 'AI' : actor === 'Hệ thống' ? 'HT' : actor.split(' ').map((part) => part[0]).join('').slice(-2)}</span><div className="audit-content"><b>{action}</b><span>{detail}</span></div><div className="audit-actor"><UserRound size={14} />{actor}</div><button className="icon-button small"><ChevronRight size={16} /></button></div>)}</div></section></main>;
}

function UploadModal({ selectedFile, setSelectedFile, analyzing, analysisProgress, handleAnalyze, onClose, fileInputRef }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="upload-title"><div className="modal-head"><div><h2 id="upload-title">Tải tài liệu để rà soát</h2><p>PDF hoặc DOCX, tối đa 25 MB.</p></div><button className="icon-button" onClick={onClose} disabled={analyzing}><X size={19} /></button></div>{analyzing ? <div className="analysis-state"><span className="analysis-icon"><FileSearch2 size={28} /></span><h3>Đang phân tích tài liệu</h3><p>Trích xuất nội dung, tìm quy tắc liên quan và tạo phát hiện có trích dẫn.</p><div className="progress-track large"><span style={{ width: `${analysisProgress}%` }} /></div><b>{analysisProgress}%</b></div> : <><input ref={fileInputRef} type="file" accept=".pdf,.docx" hidden onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} /><button className={`drop-zone ${selectedFile ? 'has-file' : ''}`} onClick={() => fileInputRef.current?.click()}><span className="upload-art"><Upload size={24} /></span>{selectedFile ? <><b>{selectedFile.name}</b><span>{Math.max(0.1, selectedFile.size / 1024 / 1024).toFixed(1)} MB · Sẵn sàng phân tích</span></> : <><b>Chọn tài liệu từ máy</b><span>hoặc kéo và thả vào đây</span></>}</button><label className="field-label">Nguồn quy tắc</label><div className="policy-select"><BookOpenCheck size={18} /><span><b>Luật Việt Nam + quy định nội bộ</b><small>12 bộ nguồn · 275 kiểm tra demo đang bật</small></span><ChevronDown size={17} /></div><div className="modal-note"><ShieldCheck size={18} /><p><b>Kiểm soát có con người đang bật.</b><br />Kết quả AI và căn cứ pháp luật phải được Pháp chế xác nhận trước khi phê duyệt.</p></div><div className="modal-actions"><button className="secondary-button" onClick={onClose}>Hủy</button><button className="primary-button" disabled={!selectedFile} onClick={handleAnalyze}><FileSearch2 size={17} />Phân tích tài liệu</button></div></>}</section></div>;
}

function ReportModal({ findings, pendingCount, onClose, showToast }) {
  const accepted = findings.filter((finding) => finding.status === 'accepted').length;
  const dismissed = findings.filter((finding) => finding.status === 'dismissed').length;
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal report-modal" role="dialog" aria-modal="true"><div className="modal-head"><div><span className="eyebrow-text">DOC-2408</span><h2>Báo cáo rà soát tuân thủ</h2><p>Thỏa thuận xử lý dữ liệu nhà cung cấp.pdf</p></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><div className="report-score"><div className="score-ring"><b>{pendingCount === 0 ? 'B' : '--'}</b><span>Xếp hạng rủi ro</span></div><div><h3>{pendingCount ? 'Chưa sẵn sàng phê duyệt' : 'Sẵn sàng phê duyệt'}</h3><p>{pendingCount ? `Còn ${pendingCount} phát hiện cần người rà soát quyết định.` : 'Mọi phát hiện đã có quyết định của con người.'}</p></div></div><div className="report-metrics"><div><span>Tổng phát hiện</span><b>{findings.length}</b></div><div><span>Đã chấp nhận</span><b>{accepted}</b></div><div><span>Đã loại</span><b>{dismissed}</b></div><div><span>Đang chờ</span><b className={pendingCount ? 'red-text' : ''}>{pendingCount}</b></div></div><div className="report-findings">{findings.filter((finding) => finding.status !== 'dismissed').map((finding) => <div key={finding.id}><SeverityBadge level={finding.severity} /><span><b>{finding.title}</b><small>{finding.rule} · {finding.status === 'accepted' ? 'Đã xác nhận' : 'Chờ rà soát'}</small></span></div>)}</div><div className="modal-actions"><button className="secondary-button" onClick={() => { showToast('Đã tải bản xem trước báo cáo'); }}><Download size={16} />Tải bản xem trước</button><button className="primary-button" disabled={pendingCount > 0} onClick={() => { showToast('Báo cáo đã được phê duyệt'); onClose(); }}><ShieldCheck size={17} />Phê duyệt báo cáo</button></div></section></div>;
}

export default App;
