/* ======================================================================
   SỬA CHỮ Ở ĐÂY  (cài đặt mặc định của thiệp)
   - Chỉ sửa chữ nằm GIỮA HAI DẤU NGOẶC KÉP  "  "
   - Không xoá dấu ngoặc kép, dấu phẩy ở cuối dòng
   - Không gõ thêm dấu ngoặc kép " bên trong câu chữ
   - Lưu lại (Ctrl + S) rồi mở lại index.html bằng trình duyệt
   - Người nhận cũng có thể tự đổi tên, lời nhắn, ngày kỷ niệm ngay trên trang
     (nút bánh răng ở góc dưới bên phải); chữ đó được lưu trong trình duyệt của họ.
   ====================================================================== */
window.NOI_DUNG = {

  // Tên hiện trên tab trình duyệt
  tenTab: "The Heart of Code",

  // Tên file hiện trên cửa sổ code
  fileName: "for_you.py",

  // Người nhận (hiện thành "For ...")
  toName: "My dearest",

  // Lời nhắn
  message: "Every line I wrote was really about you. Thank you for being my favorite part of every day.",

  // Ngày kỷ niệm, viết theo dạng năm-tháng-ngày (để đếm thời gian đã bên nhau)
  date: "2026-12-16",

  // Nhạc nền (tuỳ chọn): chép file .mp3 vào cùng thư mục với index.html rồi ghi đúng tên file vào đây.
  // Không có file nhạc thì nút nhạc tự ẩn.
  nhac: "nhac.mp3",

  // Nút bút chì cho người nhận tự đổi chữ: true = hiện, false = ẩn (người nhận không đổi được gì)
  choPhepSua: true

};
