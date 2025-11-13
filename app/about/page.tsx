export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Về Thư viện</h1>

        <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Giới thiệu</h2>
            <p className="text-slate-700 leading-relaxed">
              Thư viện của chúng tôi là một không gian lý tưởng để khám phá và học hỏi. Với bộ sưu tập hơn 10,000 cuốn
              sách từ các thể loại khác nhau, chúng tôi cung cấp những tài liệu quý báu cho cộng đồng độc giả.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Tầm nhìn</h2>
            <p className="text-slate-700 leading-relaxed">
              Trở thành trung tâm tri thức hàng đầu trong cộng đồng, nơi mọi người có cơ hội tiếp cận thông tin và phát
              triển bản thân thông qua đọc sách.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Giờ mở cửa</h2>
            <div className="space-y-2 text-slate-700">
              <p>Thứ Hai - Thứ Sáu: 8:00 - 18:00</p>
              <p>Thứ Bảy: 9:00 - 17:00</p>
              <p>Chủ Nhật: 10:00 - 16:00</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Dịch vụ của chúng tôi</h2>
            <ul className="space-y-2 text-slate-700">
              <li>✓ Mượn và trả sách</li>
              <li>✓ Tìm kiếm sách nâng cao</li>
              <li>✓ Gia hạn phiếu mượn</li>
              <li>✓ Đặt sách trước</li>
              <li>✓ Quản lý thẻ độc giả</li>
              <li>✓ Thư viện điện tử</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
