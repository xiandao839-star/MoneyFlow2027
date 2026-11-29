import React from 'react';
import {
  Download,
  Sparkles,
  RotateCcw,
  HelpCircle,
  FileSpreadsheet,
  CheckCircle2,
  HardDrive,
} from 'lucide-react';
import { Transaction } from '../types/finance';
import { exportTransactionsToCSV } from '../utils/formatters';

interface SettingsViewProps {
  transactions: Transaction[];
  onLoadSample: () => void;
  onResetData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  transactions,
  onLoadSample,
  onResetData,
}) => {
  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div>
        <h2 className="text-base font-extrabold text-white">Lưu Trữ & Dữ Liệu</h2>
        <p className="text-[11px] text-slate-400">
          Quản lý dữ liệu an toàn trên thiết bị của bạn
        </p>
      </div>

      {/* Storage status card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <HardDrive className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Lưu Trữ Cục Bộ (LocalStorage)
            </h3>
            <p className="text-[11px] text-slate-400">
              Dữ liệu được lưu trực tiếp trên trình duyệt điện thoại của bạn, an toàn tuyệt đối và không tải lên máy chủ ngoài.
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-950/60 p-2.5 text-xs text-slate-300">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Hiện đang lưu trữ <strong>{transactions.length}</strong> giao dịch.</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-2.5">
        {/* Nút Xuất Excel */}
        <button
          type="button"
          onClick={() => exportTransactionsToCSV(transactions)}
          className="w-full flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-left transition-all hover:bg-emerald-950/30 active:scale-98 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-emerald-300">
                Xuất File Excel / CSV
              </h4>
              <p className="text-[11px] text-slate-400">
                Chuẩn mã UTF-8 tiếng Việt, mở trực tiếp trên Excel không bị lỗi font
              </p>
            </div>
          </div>
          <Download className="h-4 w-4 text-emerald-400" />
        </button>

        {/* Nút Dữ Liệu Mẫu */}
        <button
          type="button"
          onClick={onLoadSample}
          className="w-full flex items-center justify-between rounded-2xl border border-teal-500/30 bg-teal-950/20 p-4 text-left transition-all hover:bg-teal-950/30 active:scale-98 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-teal-300">
                Nạp Dữ Liệu Mẫu (Demo Data)
              </h4>
              <p className="text-[11px] text-slate-400">
                Xem thử bảng số liệu 50/30/20 và 3 mục tiêu 2027 nhảy số ngay lập tức
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-teal-500/20 px-2 py-1 text-[10px] font-bold text-teal-300">
            Xem Thử
          </span>
        </button>

        {/* Nút Reset / Xóa tất cả */}
        <button
          type="button"
          onClick={onResetData}
          className="w-full flex items-center justify-between rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 text-left transition-all hover:bg-rose-950/30 active:scale-98 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-rose-300">
                Xóa Hết Dữ Liệu & Làm Mới
              </h4>
              <p className="text-[11px] text-slate-400">
                Xóa toàn bộ dữ liệu demo để bắt đầu ghi chép chi tiêu thật của bạn
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-rose-500/20 px-2 py-1 text-[10px] font-bold text-rose-300">
            Đặt Lại
          </span>
        </button>
      </div>

      {/* Cẩm nang 50/30/20 & Mẹo 2027 */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
          <HelpCircle className="h-4 w-4" />
          <span>Bí Kíp Quản Lý Tài Chính 50/30/20</span>
        </div>

        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>
            Phương pháp <strong>50/30/20</strong> được sáng lập bởi GS. Elizabeth Warren (Đại học Harvard), là phương pháp quản lý dòng tiền đơn giản và hiệu quả nhất thế giới:
          </p>

          <div className="rounded-xl bg-slate-950/60 p-3 space-y-2 text-[11px]">
            <div>
              <strong className="text-cyan-400">1. Hũ 50% - Nhu Cầu Thiết Yếu:</strong>
              <p className="text-slate-400">Các khoản bắt buộc phải chi để duy trì cuộc sống: Tiền thuê nhà, điện nước, ăn uống cơ bản, xăng xe, thuốc men. Nếu nhóm này vượt quá 50% thu nhập, app sẽ cảnh báo đỏ để bạn điều chỉnh lại lối sống.</p>
            </div>

            <div>
              <strong className="text-purple-400">2. Hũ 30% - Mong Muốn Cá Nhân:</strong>
              <p className="text-slate-400">Các khoản nâng cao chất lượng cuộc sống: Cà phê, xem phim, ăn ngoài, mua sắm đồ yêu thích, du lịch. Bạn hoàn toàn có thể tận hưởng khoản này mà không thấy tội lỗi nếu không vượt 30%.</p>
            </div>

            <div>
              <strong className="text-emerald-400">3. Hũ 20% - Quỹ Tiết Kiệm & Tích Lũy:</strong>
              <p className="text-slate-400">Quy tắc vàng: <em>"Trả cho bản thân trước tiên"</em>. Ngay khi nhận lương, hãy trích tối thiểu 20% vào Quỹ dự phòng khẩn cấp hoặc các Mục tiêu để dành 2027 trước khi chi tiêu.</p>
            </div>
          </div>
        </div>
      </div>

      {/* App info */}
      <div className="text-center pt-2 text-[11px] text-slate-500">
        <p className="font-semibold text-slate-400">
          MoneyFlow 2027 v1.0.0
        </p>
        <p className="mt-0.5">Sản phẩm tối ưu hóa 100% cho điện thoại • Nền tối sang trọng</p>
      </div>
    </div>
  );
};
