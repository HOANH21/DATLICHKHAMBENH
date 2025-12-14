/**
 * Cấu hình Policy Hủy Lịch & No-Show
 * Mục đích: Ngăn chặn tình trạng bệnh nhân hủy lịch lung tung hoặc không đến khám
 */

module.exports = {
    // ===== POLICY HỦY LỊCH =====
    CANCEL_POLICY: {
        // Hủy miễn phí trước 24 giờ
        FREE_CANCEL_HOURS: 24,

        // Phạt nếu hủy trong khoảng 2-24 giờ trước giờ khám
        PENALTY_CANCEL_HOURS: 2,

        // Không cho hủy dưới 2 giờ (phải gọi lễ tân)
        NO_CANCEL_HOURS: 2,

        // Số tiền phạt khi hủy gấp (2-24h)
        PENALTY_AMOUNT: 50000, // 50,000 VNĐ

        // Hotline liên hệ khi không thể hủy online
        HOTLINE: '0901234567'
    },

    // ===== POLICY NO-SHOW =====
    NO_SHOW: {
        // Số tiền phạt khi không đến khám
        PENALTY_AMOUNT: 100000, // 100,000 VNĐ

        // Thời gian chờ sau giờ hẹn trước khi đánh dấu No-Show (phút)
        GRACE_PERIOD_MINUTES: 30,

        // Số lần No-Show tối đa trước khi khóa tài khoản
        MAX_NO_SHOW_COUNT: 3,

        // Thời gian khóa tài khoản sau khi vi phạm quá nhiều (ngày)
        ACCOUNT_LOCK_DAYS: 30
    },

    // ===== MESSAGES =====
    MESSAGES: {
        FREE_CANCEL: 'Đã hủy lịch thành công (miễn phí)',
        PENALTY_CANCEL: 'Đã hủy lịch. Phí hủy gấp: {amount} VNĐ. Vui lòng thanh toán tại lễ tân khi đến khám lần sau.',
        NO_CANCEL_ALLOWED: 'Không thể hủy lịch trước giờ khám dưới {hours} tiếng. Vui lòng liên hệ lễ tân: {hotline}',
        NO_SHOW_WARNING: 'Bạn đã không đến khám vào {date} lúc {time}. Phí phạt: {amount} VNĐ. Vui lòng thanh toán tại lễ tân.',
        ACCOUNT_WARNING: 'Tài khoản của bạn đã vi phạm {count}/{max} lần. Vui lòng cân nhắc trước khi đặt lịch.',
        ACCOUNT_LOCKED: 'Tài khoản của bạn đã bị khóa {days} ngày do vi phạm quá nhiều lần. Vui lòng liên hệ: {hotline}'
    }
};
