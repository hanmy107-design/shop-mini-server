USE shopmini;

INSERT INTO categories (name) VALUES
  ('Hộp quà'),
  ('Decor'),
  ('Đồ công nghệ'),
  ('Văn phòng phẩm'),
  ('Thư giãn'),
  ('Quà tặng');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Hộp Quà Sinh Nhật Pastel',     320000, 'https://placehold.co/400x300?text=Hop+Qua+Pastel',  'Hộp quà tông pastel kèm nơ lụa và thiệp viết tay xinh xắn.',           15, 1),
  ('Set Hộp Quà Kỷ Niệm Vintage',  450000, 'https://placehold.co/400x300?text=Hop+Qua+Vintage', 'Set quà tặng phong cách vintage tinh tế cho dịp kỷ niệm đặc biệt.',    8, 1),
  ('Đèn Ngủ Ánh Sáng Ấm',          360000, 'https://placehold.co/400x300?text=Den+Ngu',         'Đèn ngủ ánh sáng vàng dịu ấm, tạo cảm giác thư thái cho phòng ngủ.',  10, 2),
  ('Gương Soi Mini Để Bàn',        165000, 'https://placehold.co/400x300?text=Guong+De+Ban',  'Gương trang điểm nhỏ gọn, viền bo mềm mại đặt trên bàn học/làm việc.',14, 2),
  ('Đèn LED Kẹp Bàn Chống Cận',    240000, 'https://placehold.co/400x300?text=Den+Kep+Ban',   'Đèn kẹp sạc USB, 3 chế độ sáng dịu mắt khi đọc sách hoặc làm việc.',  12, 3),
  ('Quạt Mini Tích Điện Cầm Tay',  155000, 'https://placehold.co/400x300?text=Quat+Mini',       'Quạt cầm tay gọn nhẹ, pin sạc tiện lợi mang theo đi học, đi dạo.',    0, 3),
  ('Sổ Tay Bìa Cứng A5',            95000, 'https://placehold.co/400x300?text=So+Tay+A5',     'Sổ tay giấy dày chống lem mực, phù hợp ghi chép hằng ngày.',          25, 4),
  ('Bộ Bút Gel Pastel 6 Cây',       85000, 'https://placehold.co/400x300?text=But+Gel+Pastel', 'Bộ bút gel mực đều, viết êm tay với bảng màu pastel nhẹ nhàng.',      30, 4),
  ('Nến Thơm Tinh Dầu Oải Hương',  190000, 'https://placehold.co/400x300?text=Nen+Thom',        'Nến thơm sáp thực vật hương oải hương giúp thư giãn trước giờ ngủ.',   16, 5),
  ('Bình Giữ Nhiệt Nhỏ Gọn',       210000, 'https://placehold.co/400x300?text=Binh+Giu+Nhiet', 'Bình giữ nhiệt gọn gàng, giữ nóng lạnh tiện lợi cho dân văn phòng.',   18, 5),
  ('Ly Sứ Đổi Màu Khi Rót Nóng',   135000, 'https://placehold.co/400x300?text=Ly+Su+Doi+Mau', 'Ly sứ đáng yêu đổi họa tiết khi rót nước nóng, quà tặng độc đáo.',     22, 6),
  ('Móc Khóa Gấu Bông Mini',        75000, 'https://placehold.co/400x300?text=Moc+Khoa+Gau',  'Móc khóa thú bông mềm mại gắn balo, túi xách hoặc chìa khóa.',        20, 6);