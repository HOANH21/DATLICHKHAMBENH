const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Lấy tất cả gói khám xin việc
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT 
                id,
                ten_goi,
                mo_ta,
                gia_goi,
                loai_hinh,
                noi_dung_kham,
                mo_ta_gia,
                yeu_cau_thanh_toan_truoc,
                trang_thai,
                thu_tu_hien_thi,
                created_at,
                updated_at
            FROM goi_kham_xin_viec
            WHERE trang_thai = 'Hoạt động'
            ORDER BY thu_tu_hien_thi ASC, gia_goi ASC`
        );

        console.log(`📦 Tìm thấy ${rows.length} gói khám`);

        // Parse JSON noi_dung_kham
        const goiKhamList = rows.map(goi => ({
            ...goi,
            noi_dung_kham: typeof goi.noi_dung_kham === 'string'
                ? JSON.parse(goi.noi_dung_kham)
                : goi.noi_dung_kham
        }));

        res.json({
            success: true,
            data: goiKhamList,
            message: 'Lấy danh sách gói khám thành công'
        });
    } catch (error) {
        console.error('Error fetching goi kham:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách gói khám',
            error: error.message
        });
    }
});

// Lấy chi tiết 1 gói khám
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            `SELECT 
                id,
                ten_goi,
                mo_ta,
                gia_goi,
                loai_hinh,
                noi_dung_kham,
                mo_ta_gia,
                yeu_cau_thanh_toan_truoc,
                trang_thai,
                created_at,
                updated_at
            FROM goi_kham_xin_viec
            WHERE id = ?`,
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy gói khám'
            });
        }

        const goiKham = {
            ...rows[0],
            noi_dung_kham: typeof rows[0].noi_dung_kham === 'string'
                ? JSON.parse(rows[0].noi_dung_kham)
                : rows[0].noi_dung_kham
        };

        res.json({
            success: true,
            data: goiKham,
            message: 'Lấy chi tiết gói khám thành công'
        });
    } catch (error) {
        console.error('Error fetching goi kham detail:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết gói khám',
            error: error.message
        });
    }
});

// Tạo mới gói khám (cho admin)
router.post('/', async (req, res) => {
    try {
        const {
            ten_goi,
            mo_ta,
            gia_goi,
            loai_hinh,
            noi_dung_kham,
            mo_ta_gia,
            yeu_cau_thanh_toan_truoc = true
        } = req.body;

        // Validate
        if (!ten_goi || !gia_goi || !loai_hinh) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        const noiDungKhamJson = Array.isArray(noi_dung_kham)
            ? JSON.stringify(noi_dung_kham)
            : noi_dung_kham;

        const [result] = await db.query(
            `INSERT INTO goi_kham_xin_viec 
            (ten_goi, mo_ta, gia_goi, loai_hinh, noi_dung_kham, mo_ta_gia, yeu_cau_thanh_toan_truoc)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [ten_goi, mo_ta, gia_goi, loai_hinh, noiDungKhamJson, mo_ta_gia, yeu_cau_thanh_toan_truoc]
        );

        res.status(201).json({
            success: true,
            data: {
                id: result.insertId,
                ten_goi,
                gia_goi
            },
            message: 'Tạo gói khám thành công'
        });
    } catch (error) {
        console.error('Error creating goi kham:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo gói khám',
            error: error.message
        });
    }
});

// Cập nhật gói khám (cho admin)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const {
            ten_goi,
            mo_ta,
            gia_goi,
            loai_hinh,
            noi_dung_kham,
            mo_ta_gia,
            yeu_cau_thanh_toan_truoc,
            trang_thai
        } = req.body;

        // Check if exists
        const [existing] = await db.query(
            'SELECT id FROM goi_kham_xin_viec WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy gói khám'
            });
        }

        // Build update query
        const updates = [];
        const values = [];

        if (ten_goi !== undefined) {
            updates.push('ten_goi = ?');
            values.push(ten_goi);
        }
        if (mo_ta !== undefined) {
            updates.push('mo_ta = ?');
            values.push(mo_ta);
        }
        if (gia_goi !== undefined) {
            updates.push('gia_goi = ?');
            values.push(gia_goi);
        }
        if (loai_hinh !== undefined) {
            updates.push('loai_hinh = ?');
            values.push(loai_hinh);
        }
        if (noi_dung_kham !== undefined) {
            const noiDungKhamJson = Array.isArray(noi_dung_kham)
                ? JSON.stringify(noi_dung_kham)
                : noi_dung_kham;
            updates.push('noi_dung_kham = ?');
            values.push(noiDungKhamJson);
        }
        if (mo_ta_gia !== undefined) {
            updates.push('mo_ta_gia = ?');
            values.push(mo_ta_gia);
        }
        if (yeu_cau_thanh_toan_truoc !== undefined) {
            updates.push('yeu_cau_thanh_toan_truoc = ?');
            values.push(yeu_cau_thanh_toan_truoc);
        }
        if (trang_thai !== undefined) {
            updates.push('trang_thai = ?');
            values.push(trang_thai);
        }

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Không có thông tin cần cập nhật'
            });
        }

        values.push(id);

        await db.query(
            `UPDATE goi_kham_xin_viec SET ${updates.join(', ')} WHERE id = ?`,
            values
        );

        res.json({
            success: true,
            message: 'Cập nhật gói khám thành công'
        });
    } catch (error) {
        console.error('Error updating goi kham:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật gói khám',
            error: error.message
        });
    }
});

// Xóa (deactivate) gói khám
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Check if exists
        const [existing] = await db.query(
            'SELECT id FROM goi_kham_xin_viec WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy gói khám'
            });
        }

        // Soft delete
        await db.query(
            'UPDATE goi_kham_xin_viec SET trang_thai = ? WHERE id = ?',
            ['inactive', id]
        );

        res.json({
            success: true,
            message: 'Xóa gói khám thành công'
        });
    } catch (error) {
        console.error('Error deleting goi kham:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa gói khám',
            error: error.message
        });
    }
});

module.exports = router;
