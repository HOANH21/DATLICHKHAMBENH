const nodemailer = require('nodemailer');

// Tạo transporter
const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    secure: false,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD
    }
});

/**
 * Gửi email
 * @param {string} to - Email người nhận
 * @param {string} subject - Tiêu đề email
 * @param {string} text - Nội dung text
 * @param {string} html - Nội dung HTML (tùy chọn)
 * @param {Array} attachments - Danh sách file đính kèm (tùy chọn)
 */
const sendMail = async (to, subject, text, html = null, attachments = []) => {
    try {
        const mailOptions = {
            from: process.env.MAIL_FROM || process.env.MAIL_USER,
            to,
            subject,
            text,
            html: html || text.replace(/\n/g, '<br>'),
            attachments: attachments
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('✓ Email đã gửi:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('✗ Lỗi gửi email:', error);
        return { success: false, error: error.message };
    }
};

module.exports = { sendMail };
