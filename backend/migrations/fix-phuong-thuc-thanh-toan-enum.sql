-- Sửa ENUM phuong_thuc_thanh_toan để thêm các phương thức thanh toán online
ALTER TABLE thanhtoan 
MODIFY COLUMN phuong_thuc_thanh_toan ENUM(
    'Tiền mặt', 
    'Chuyển khoản', 
    'Thẻ', 
    'Ví điện tử',
    'VNPay',
    'MoMo',
    'ZaloPay'
) DEFAULT 'Tiền mặt';

-- Cập nhật các record đang có giá trị trống về 'Chờ thanh toán'
UPDATE thanhtoan 
SET trang_thai = 'Chờ thanh toán' 
WHERE trang_thai = '' OR trang_thai IS NULL;

-- Cập nhật phuong_thuc_thanh_toan trống về NULL hoặc giá trị phù hợp
UPDATE thanhtoan 
SET phuong_thuc_thanh_toan = 'VNPay' 
WHERE phuong_thuc_thanh_toan = '' AND payment_gateway = 'VNPay';

UPDATE thanhtoan 
SET phuong_thuc_thanh_toan = 'Tiền mặt' 
WHERE phuong_thuc_thanh_toan = '' AND (payment_gateway IS NULL OR payment_gateway = '');
