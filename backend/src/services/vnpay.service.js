/**
 * VNPay Payment Gateway Service
 * 
 * Docs: https://sandbox.vnpayment.vn/apis/docs/huong-dan-tich-hop/
 * 
 * Test Cards:
 * - Card: 9704198526191432198
 * - Name: NGUYEN VAN A
 * - Date: 07/15
 * - OTP: 123456
 */

const crypto = require('crypto');
const querystring = require('querystring');
const moment = require('moment');

class VNPayService {
    constructor() {
        // VNPay Sandbox Credentials (Test)
        this.vnp_TmnCode = process.env.VNP_TMN_CODE || 'DEMO'; // Merchant Code
        this.vnp_HashSecret = process.env.VNP_HASH_SECRET || 'DEMOHASHSECRET'; // Secret Key
        this.vnp_Url = process.env.VNP_URL || 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';
        this.vnp_ReturnUrl = process.env.VNP_RETURN_URL || 'http://localhost:5000/api/thanhtoan/vnpay-callback';

        console.log('🔧 VNPay Service initialized:', {
            tmnCode: this.vnp_TmnCode,
            returnUrl: this.vnp_ReturnUrl
        });
    }

    /**
     * Tạo URL thanh toán VNPay
     * @param {Object} params
     * @param {Number} params.amount - Số tiền thanh toán (VNĐ)
     * @param {String} params.orderInfo - Thông tin đơn hàng
     * @param {String} params.orderId - Mã thanh toán (ma_thanh_toan)
     * @param {String} params.ipAddr - IP người dùng
     * @param {String} params.locale - Ngôn ngữ: 'vn' hoặc 'en'
     * @param {String} params.returnUrl - Custom return URL (optional)
     * @returns {String} URL thanh toán VNPay
     */
    createPaymentUrl({ amount, orderInfo, orderId, ipAddr, locale = 'vn', returnUrl }) {
        try {
            const date = new Date();
            const createDate = moment(date).format('YYYYMMDDHHmmss');
            const expireDate = moment(date).add(15, 'minutes').format('YYYYMMDDHHmmss'); // Hết hạn sau 15 phút

            let vnp_Params = {
                vnp_Version: '2.1.0',
                vnp_Command: 'pay',
                vnp_TmnCode: this.vnp_TmnCode,
                vnp_Locale: locale,
                vnp_CurrCode: 'VND',
                vnp_TxnRef: orderId,
                vnp_OrderInfo: orderInfo,
                vnp_OrderType: 'other', // Loại hàng hóa
                vnp_Amount: Math.round(amount * 100), // VNPay yêu cầu nhân 100
                vnp_ReturnUrl: returnUrl || this.vnp_ReturnUrl, // ✅ Sử dụng custom returnUrl nếu có
                vnp_IpAddr: ipAddr || '127.0.0.1',
                vnp_CreateDate: createDate,
                vnp_ExpireDate: expireDate
            };

            // Sắp xếp params theo thứ tự alphabet (required)
            vnp_Params = this.sortObject(vnp_Params);

            // Tạo chữ ký HMAC SHA512
            const signData = querystring.stringify(vnp_Params);
            const hmac = crypto.createHmac('sha512', this.vnp_HashSecret);
            const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
            vnp_Params['vnp_SecureHash'] = signed;

            // Tạo URL đầy đủ
            const paymentUrl = this.vnp_Url + '?' + querystring.stringify(vnp_Params);

            console.log('✅ VNPay URL created:', {
                orderId,
                amount,
                createDate,
                expireDate
            });

            return paymentUrl;
        } catch (error) {
            console.error('❌ VNPay create URL error:', error);
            throw new Error('Không thể tạo URL thanh toán VNPay');
        }
    }

    /**
     * Xác thực callback từ VNPay
     * @param {Object} vnp_Params - Query params từ VNPay callback
     * @returns {Boolean} true nếu chữ ký hợp lệ
     */
    verifyReturnUrl(vnp_Params) {
        try {
            const secureHash = vnp_Params['vnp_SecureHash'];

            // Remove hash params
            delete vnp_Params['vnp_SecureHash'];
            delete vnp_Params['vnp_SecureHashType'];

            // Sắp xếp params
            vnp_Params = this.sortObject(vnp_Params);

            // Tạo chữ ký để so sánh
            const signData = querystring.stringify(vnp_Params);
            const hmac = crypto.createHmac('sha512', this.vnp_HashSecret);
            const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

            const isValid = secureHash === signed;

            if (isValid) {
                console.log('✅ VNPay signature verified');
            } else {
                console.error('❌ VNPay signature invalid');
            }

            return isValid;
        } catch (error) {
            console.error('❌ VNPay verify error:', error);
            return false;
        }
    }

    /**
     * Parse response code từ VNPay
     * @param {String} responseCode - Mã phản hồi từ VNPay
     * @returns {Object} { success, message }
     */
    parseResponseCode(responseCode) {
        const codes = {
            '00': { success: true, message: 'Giao dịch thành công' },
            '07': { success: false, message: 'Trừ tiền thành công. Giao dịch bị nghi ngờ (liên quan tới lừa đảo, giao dịch bất thường).' },
            '09': { success: false, message: 'Giao dịch không thành công do: Thẻ/Tài khoản của khách hàng chưa đăng ký dịch vụ InternetBanking tại ngân hàng.' },
            '10': { success: false, message: 'Giao dịch không thành công do: Khách hàng xác thực thông tin thẻ/tài khoản không đúng quá 3 lần' },
            '11': { success: false, message: 'Giao dịch không thành công do: Đã hết hạn chờ thanh toán. Xin quý khách vui lòng thực hiện lại giao dịch.' },
            '12': { success: false, message: 'Giao dịch không thành công do: Thẻ/Tài khoản của khách hàng bị khóa.' },
            '13': { success: false, message: 'Giao dịch không thành công do Quý khách nhập sai mật khẩu xác thực giao dịch (OTP).' },
            '24': { success: false, message: 'Giao dịch không thành công do: Khách hàng hủy giao dịch' },
            '51': { success: false, message: 'Giao dịch không thành công do: Tài khoản của quý khách không đủ số dư để thực hiện giao dịch.' },
            '65': { success: false, message: 'Giao dịch không thành công do: Tài khoản của Quý khách đã vượt quá hạn mức giao dịch trong ngày.' },
            '75': { success: false, message: 'Ngân hàng thanh toán đang bảo trì.' },
            '79': { success: false, message: 'Giao dịch không thành công do: KH nhập sai mật khẩu thanh toán quá số lần quy định.' },
            '99': { success: false, message: 'Các lỗi khác (lỗi còn lại, không có trong danh sách mã lỗi đã liệt kê)' }
        };

        return codes[responseCode] || { success: false, message: 'Lỗi không xác định' };
    }

    /**
     * Sắp xếp object theo key (alphabet)
     * @param {Object} obj
     * @returns {Object} sorted object
     */
    sortObject(obj) {
        const sorted = {};
        const keys = Object.keys(obj).sort();
        keys.forEach(key => {
            sorted[key] = obj[key];
        });
        return sorted;
    }

    /**
     * Format số tiền VNĐ
     * @param {Number} amount
     * @returns {String}
     */
    formatCurrency(amount) {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    }
}

// Export singleton instance
module.exports = new VNPayService();
