export default function HelpPage() {
  const faqs = [
    {
      question: "Làm sao để mượn sách?",
      answer:
        'Hãy truy cập trang tìm kiếm, chọn sách muốn mượn và nhấp "Mượn sách". Sau đó, liên hệ với nhân viên thư viện để hoàn thành quy trình mượn.',
    },
    {
      question: "Thời hạn mượn sách là bao lâu?",
      answer:
        "Thời hạn mượn tiêu chuẩn là 2 tuần (14 ngày). Bạn có thể gia hạn nếu sách chưa được mượn bởi người khác.",
    },
    {
      question: "Sách quá hạn sẽ bị phạt bao nhiêu?",
      answer: "Mỗi ngày quá hạn sẽ bị phạt 5.000 VND. Phí phạt tối đa không vượt quá 50.000 VND.",
    },
    {
      question: "Làm sao để gia hạn thẻ độc giả?",
      answer: "Liên hệ với nhân viên thư viện ít nhất 1 tháng trước khi thẻ hết hạn để được gia hạn miễn phí.",
    },
    {
      question: "Có thể mượn bao nhiêu sách cùng lúc?",
      answer: "Mỗi độc giả có thể mượn tối đa 5 cuốn sách trong một phiếu mượn.",
    },
    {
      question: "Sách bị hư hỏng phải xử lý như thế nào?",
      answer:
        "Vui lòng thông báo cho nhân viên thư viện ngay. Tùy vào mức độ hư hỏng, bạn có thể phải chi trả một phần hoặc toàn bộ giá sách.",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Trung tâm trợ giúp</h1>
        <p className="text-slate-600 mb-12">Câu hỏi thường gặp về hệ thống quản lý thư viện</p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details key={idx} className="card cursor-pointer group">
              <summary className="flex items-center justify-between font-medium text-slate-900 hover:text-blue-600">
                <span>{faq.question}</span>
                <span className="text-2xl group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-slate-600 mt-4">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Liên hệ với chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-slate-600 mb-2">Địa chỉ</p>
              <p className="font-medium text-slate-900">123 Đường Sách, Thành phố</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-2">Điện thoại</p>
              <p className="font-medium text-slate-900">0123-456-789</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-2">Email</p>
              <p className="font-medium text-slate-900">info@library.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
