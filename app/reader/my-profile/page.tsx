"use client"
import { storage } from "@/lib/storage"
import { mockReaderCards } from "@/lib/mock-data"

export default function MyProfilePage() {
  const user = storage.getUser()
  const readerCard = mockReaderCards[0]

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Hồ sơ của tôi</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Information */}
        <div className="card">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Thông tin cá nhân</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Họ và tên</p>
              <p className="text-lg font-medium text-slate-900">{user?.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Email</p>
              <p className="text-lg font-medium text-slate-900">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Vai trò</p>
              <p className="text-lg font-medium text-slate-900">Độc giả</p>
            </div>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium mt-6">
              Chỉnh sửa thông tin
            </button>
          </div>
        </div>

        {/* Reader Card */}
        <div className="card">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Thẻ độc giả</h2>
          {readerCard ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-lg">
                <div className="mb-4">
                  <p className="text-sm opacity-75">Số thẻ</p>
                  <p className="text-2xl font-bold font-mono">{readerCard.cardNumber}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="opacity-75">Cấp vào</p>
                    <p className="font-medium">{new Date(readerCard.issueDate).toLocaleDateString("vi-VN")}</p>
                  </div>
                  <div>
                    <p className="opacity-75">Hết hạn</p>
                    <p className="font-medium">{new Date(readerCard.expiryDate).toLocaleDateString("vi-VN")}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">Trạng thái</p>
                <span
                  className={`inline-block px-3 py-1 rounded font-medium text-sm ${
                    readerCard.status === "active"
                      ? "bg-green-100 text-green-700"
                      : readerCard.status === "suspended"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {readerCard.status === "active" ? "✓ Hoạt động" : "Tạm khóa"}
                </span>
              </div>

              <p className="text-sm text-slate-600">
                Thẻ của bạn sẽ hết hạn vào {new Date(readerCard.expiryDate).toLocaleDateString("vi-VN")}. Vui lòng liên
                hệ nhân viên thư viện để gia hạn.
              </p>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-600 mb-4">Bạn chưa có thẻ độc giả</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Yêu cầu cấp thẻ
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Account Preferences */}
      <div className="card mt-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Tùy chọn tài khoản</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900">Thông báo email</p>
              <p className="text-sm text-slate-600">Nhận thông báo về phiếu mượn quá hạn</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900">Sách mới</p>
              <p className="text-sm text-slate-600">Nhận thông báo về sách mới về thư viện</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  )
}
