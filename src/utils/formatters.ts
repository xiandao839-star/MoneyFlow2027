import { Transaction } from '../types/finance';

/**
 * Format số tiền sang chuẩn VNĐ có dấu chấm phân cách (Ví dụ: 15.000.000 đ)
 */
export function formatVND(amount: number): string {
  const rounded = Math.round(amount || 0);
  const formatted = new Intl.NumberFormat('vi-VN').format(Math.abs(rounded));
  const sign = rounded < 0 ? '-' : '';
  return `${sign}${formatted} đ`;
}

/**
 * Format số tiền rút gọn trên giao diện điện thoại (Ví dụ: 15.5 tr hoặc 350k)
 */
export function formatShortVND(amount: number): string {
  const abs = Math.abs(amount || 0);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1).replace('.0', '')} tỷ`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1).replace('.0', '')} tr`;
  }
  if (abs >= 1_000) {
    return `${sign}${(abs / 1_000).toFixed(0)}k`;
  }
  return `${sign}${abs} đ`;
}

/**
 * Chuyển đổi ngày YYYY-MM-DD sang định dạng hiển thị tiếng Việt gần gũi
 */
export function formatRelativeDate(dateStr: string): string {
  if (!dateStr) return '';
  const today = new Date().toISOString().slice(0, 10);
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = yesterdayDate.toISOString().slice(0, 10);

  if (dateStr === today) {
    return 'Hôm nay';
  }
  if (dateStr === yesterday) {
    return 'Hôm qua';
  }

  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

/**
 * Xuất danh sách giao dịch ra file CSV chuẩn UTF-8 BOM để mở trên Excel không bị lỗi font tiếng Việt
 */
export function exportTransactionsToCSV(transactions: Transaction[]): void {
  const headers = ['Mã Giao Dịch', 'Ngày', 'Loại', 'Hũ Phân Bổ', 'Danh Mục', 'Số Tiền (VNĐ)', 'Ghi Chú'];

  const rows = transactions.map((t) => {
    const loai = t.type === 'income' ? 'Thu Nhập (+)' : 'Chi Tiêu (-)';
    let hu = 'Không phân bổ';
    if (t.jar === 'necessity') hu = '50% Sinh hoạt thiết yếu';
    else if (t.jar === 'personal') hu = '30% Chi tiêu cá nhân';
    else if (t.jar === 'savings') hu = '20% Quỹ tiết kiệm';
    else if (t.jar === 'income') hu = 'Thu nhập';

    return [
      `"${t.id}"`,
      `"${t.date}"`,
      `"${loai}"`,
      `"${hu}"`,
      `"${t.categoryName}"`,
      t.amount,
      `"${(t.note || '').replace(/"/g, '""')}"`,
    ].join(',');
  });

  // Thêm UTF-8 BOM (\uFEFF) ở đầu file để Excel Windows tự động nhận diện tiếng Việt có dấu
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const timestamp = new Date().toISOString().slice(0, 10);
  link.setAttribute('href', url);
  link.setAttribute('download', `MoneyFlow2027_SoChiTieu_${timestamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
