const sequelize = require('../config/db');

// Import models
const VaiTro = require('./VaiTro');
const NguoiDung = require('./NguoiDung');
const BenhNhan = require('./BenhNhan');
const ChuyenKhoa = require('./ChuyenKhoa');
const BacSi = require('./BacSi');
const DichVu = require('./DichVu');
const PhongKham = require('./PhongKham');
const DatLich = require('./DatLich');
const HoSoBenhAn = require('./HoSoBenhAn');
const DonThuoc = require('./DonThuoc');
const DonThuocItem = require('./DonThuocItem');
const ThanhToan = require('./ThanhToan');
const LichLamViec = require('./LichLamViec');
const DanhGia = require('./DanhGia');
const ThongBao = require('./ThongBao');
const AllCodes = require('./AllCodes');
const CaiDat = require('./CaiDat');
const CaiDatHeThong = require('./CaiDatHeThong');
const DeXuatTaiKham = require('./DeXuatTaiKham');
const NguoiThan = require('./NguoiThan'); // ✅ Thêm model NguoiThan
const KhamDinhKy = require('./KhamDinhKy'); // ✅ Thêm model KhamDinhKy
const GoiKhamDinhKy = require('./GoiKhamDinhKy'); // ✅ Thêm model GoiKhamDinhKy
const ChiSoSucKhoe = require('./ChiSoSucKhoe'); // ✅ Thêm model ChiSoSucKhoe
const KhamXinViec = require('./khamxinviec.model'); // ✅ Thêm model KhamXinViec
const NgayNghi = require('./NgayNghi'); // ✅ Thêm model NgayNghi
const DanhGiaHieuSuat = require('./DanhGiaHieuSuat'); // ✅ Thêm model DanhGiaHieuSuat
const KhenThuongKyLuat = require('./KhenThuongKyLuat'); // ✅ Thêm model KhenThuongKyLuat
const ChungChi = require('./ChungChi'); // ✅ Thêm model ChungChi
const ChamCong = require('./ChamCong'); // ✅ Thêm model ChamCong
const NghiPhep = require('./NghiPhep'); // ✅ Thêm model NghiPhep
const LichSu = require('./LichSu'); // ✅ Thêm model LichSu

// Định nghĩa quan hệ

// VaiTro - NguoiDung (1-n)
VaiTro.hasMany(NguoiDung, { foreignKey: 'vai_tro_id', as: 'nguoiDung' });
NguoiDung.belongsTo(VaiTro, { foreignKey: 'vai_tro_id', as: 'vaiTro' });

// NguoiDung - BenhNhan (1-1)
NguoiDung.hasOne(BenhNhan, { foreignKey: 'nguoi_dung_id', as: 'benhNhan' });
BenhNhan.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// NguoiDung - BacSi (1-1)
NguoiDung.hasOne(BacSi, { foreignKey: 'nguoi_dung_id', as: 'bacSi' });
BacSi.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// ChuyenKhoa - BacSi (1-n)
ChuyenKhoa.hasMany(BacSi, { foreignKey: 'chuyen_khoa_id', as: 'bacSi' });
BacSi.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// ChuyenKhoa - DichVu (1-n)
ChuyenKhoa.hasMany(DichVu, { foreignKey: 'chuyen_khoa_id', as: 'dichVu' });
DichVu.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// ChuyenKhoa - PhongKham (1-n)
ChuyenKhoa.hasMany(PhongKham, { foreignKey: 'chuyen_khoa_id', as: 'phongKham' });
PhongKham.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// BenhNhan - DatLich (1-n)
BenhNhan.hasMany(DatLich, { foreignKey: 'benh_nhan_id', as: 'datLich' });
DatLich.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// BacSi - DatLich (1-n)
BacSi.hasMany(DatLich, { foreignKey: 'bac_si_id', as: 'datLich' });
DatLich.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// ChuyenKhoa - DatLich (1-n)
ChuyenKhoa.hasMany(DatLich, { foreignKey: 'chuyen_khoa_id', as: 'datLich' });
DatLich.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// DatLich - HoSoBenhAn (1-1)
DatLich.hasOne(HoSoBenhAn, { foreignKey: 'dat_lich_id', as: 'hoSoBenhAn' });
HoSoBenhAn.belongsTo(DatLich, { foreignKey: 'dat_lich_id', as: 'datLich' });

// BenhNhan - HoSoBenhAn (1-n)
BenhNhan.hasMany(HoSoBenhAn, { foreignKey: 'benh_nhan_id', as: 'hoSoBenhAn' });
HoSoBenhAn.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// BacSi - HoSoBenhAn (1-n)
BacSi.hasMany(HoSoBenhAn, { foreignKey: 'bac_si_id', as: 'hoSoBenhAn' });
HoSoBenhAn.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// HoSoBenhAn - DonThuoc (1-n)
HoSoBenhAn.hasMany(DonThuoc, { foreignKey: 'ho_so_benh_an_id', as: 'donThuoc' });
DonThuoc.belongsTo(HoSoBenhAn, { foreignKey: 'ho_so_benh_an_id', as: 'hoSoBenhAn' });

// DonThuoc - DonThuocItem (1-n)
DonThuoc.hasMany(DonThuocItem, { foreignKey: 'don_thuoc_id', as: 'chiTiet' });
DonThuocItem.belongsTo(DonThuoc, { foreignKey: 'don_thuoc_id', as: 'donThuoc' });

// DatLich - ThanhToan (1-1)
DatLich.hasOne(ThanhToan, { foreignKey: 'dat_lich_id', as: 'thanhToan' });
ThanhToan.belongsTo(DatLich, { foreignKey: 'dat_lich_id', as: 'datLich' });

// BenhNhan - ThanhToan (1-n)
BenhNhan.hasMany(ThanhToan, { foreignKey: 'benh_nhan_id', as: 'thanhToan' });
ThanhToan.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// KhamDinhKy - ThanhToan (1-n) - Một chương trình có thể có nhiều lần thanh toán
KhamDinhKy.hasMany(ThanhToan, { foreignKey: 'kham_dinh_ky_id', as: 'thanhToan' });
ThanhToan.belongsTo(KhamDinhKy, { foreignKey: 'kham_dinh_ky_id', as: 'khamDinhKy' });

// KhamXinViec - ThanhToan (1-n)
KhamXinViec.hasMany(ThanhToan, { foreignKey: 'kham_xin_viec_id', as: 'thanhToan' });
ThanhToan.belongsTo(KhamXinViec, { foreignKey: 'kham_xin_viec_id', as: 'khamXinViec' });

// BacSi - LichLamViec (1-n)
BacSi.hasMany(LichLamViec, { foreignKey: 'bac_si_id', as: 'lichLamViec' });
LichLamViec.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// PhongKham - LichLamViec (1-n)
PhongKham.hasMany(LichLamViec, { foreignKey: 'phong_kham_id', as: 'lichLamViec' });
LichLamViec.belongsTo(PhongKham, { foreignKey: 'phong_kham_id', as: 'phongKham' });

// BenhNhan - DanhGia (1-n)
BenhNhan.hasMany(DanhGia, { foreignKey: 'benh_nhan_id', as: 'danhGia' });
DanhGia.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// BacSi - DanhGia (1-n)
BacSi.hasMany(DanhGia, { foreignKey: 'bac_si_id', as: 'danhGia' });
DanhGia.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// NguoiDung - ThongBao (1-n)
NguoiDung.hasMany(ThongBao, { foreignKey: 'nguoi_dung_id', as: 'thongBao' });
ThongBao.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// NguoiDung - ThongBao/PhanHoi - Người trả lời (1-n)
NguoiDung.hasMany(ThongBao, { foreignKey: 'nguoi_tra_loi_id', as: 'phanHoiTraLoi' });
ThongBao.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiTraLoi' });

// ========== QUAN HỆ TÁI KHÁM ==========

// HoSoBenhAn - DeXuatTaiKham (1-1)
HoSoBenhAn.hasOne(DeXuatTaiKham, { foreignKey: 'ho_so_benh_an_id', as: 'deXuatTaiKham' });
DeXuatTaiKham.belongsTo(HoSoBenhAn, { foreignKey: 'ho_so_benh_an_id', as: 'hoSoBenhAn' });

// DatLich (gốc) - DeXuatTaiKham (1-n) - Một lịch khám có thể tạo nhiều đề xuất
DatLich.hasMany(DeXuatTaiKham, { foreignKey: 'dat_lich_goc_id', as: 'deXuatTaiKhamList' });
DeXuatTaiKham.belongsTo(DatLich, { foreignKey: 'dat_lich_goc_id', as: 'datLichGoc' });

// BenhNhan - DeXuatTaiKham (1-n)
BenhNhan.hasMany(DeXuatTaiKham, { foreignKey: 'benh_nhan_id', as: 'dsDeXuatTaiKham' });
DeXuatTaiKham.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// BacSi - DeXuatTaiKham (1-n)
BacSi.hasMany(DeXuatTaiKham, { foreignKey: 'bac_si_id', as: 'dsDeXuatTaiKham' });
DeXuatTaiKham.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// ChuyenKhoa - DeXuatTaiKham (1-n)
ChuyenKhoa.hasMany(DeXuatTaiKham, { foreignKey: 'chuyen_khoa_id', as: 'dsDeXuatTaiKham' });
DeXuatTaiKham.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// DeXuatTaiKham - DatLich (tái khám) (1-1)
DeXuatTaiKham.hasOne(DatLich, { foreignKey: 'de_xuat_tai_kham_id', as: 'datLichTaiKham' });
DatLich.belongsTo(DeXuatTaiKham, { foreignKey: 'de_xuat_tai_kham_id', as: 'deXuatTaiKham' });

// DatLich - DatLich (Self-reference: lịch gốc -> lịch tái khám)
DatLich.hasMany(DatLich, { foreignKey: 'dat_lich_goc_id', as: 'lichTaiKham' });
DatLich.belongsTo(DatLich, { foreignKey: 'dat_lich_goc_id', as: 'datLichGoc' });

// ========== QUAN HỆ NGƯỜI THÂN ==========

// NguoiDung - NguoiThan (1-n)
NguoiDung.hasMany(NguoiThan, { foreignKey: 'nguoi_dung_id', as: 'nguoiThan' });
NguoiThan.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// ========== QUAN HỆ KHÁM ĐỊNH KỲ ==========

// BenhNhan - KhamDinhKy (1-n)
BenhNhan.hasMany(KhamDinhKy, { foreignKey: 'benh_nhan_id', as: 'khamDinhKy' });
KhamDinhKy.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// ChuyenKhoa - KhamDinhKy (1-n)
ChuyenKhoa.hasMany(KhamDinhKy, { foreignKey: 'chuyen_khoa_id', as: 'khamDinhKy' });
KhamDinhKy.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });

// BacSi - KhamDinhKy (1-n)
BacSi.hasMany(KhamDinhKy, { foreignKey: 'bac_si_id', as: 'khamDinhKy' });
KhamDinhKy.belongsTo(BacSi, { foreignKey: 'bac_si_id', as: 'bacSi' });

// DatLich - KhamDinhKy (n-1) - Nhiều lịch khám có thể thuộc 1 chương trình khám định kỳ
DatLich.belongsTo(KhamDinhKy, { foreignKey: 'kham_dinh_ky_id', as: 'khamDinhKy' });
KhamDinhKy.hasMany(DatLich, { foreignKey: 'kham_dinh_ky_id', as: 'datLich' });

// GoiKhamDinhKy - ChuyenKhoa (n-1)
GoiKhamDinhKy.belongsTo(ChuyenKhoa, { foreignKey: 'chuyen_khoa_id', as: 'chuyenKhoa' });
ChuyenKhoa.hasMany(GoiKhamDinhKy, { foreignKey: 'chuyen_khoa_id', as: 'goiKhamDinhKy' });

// KhamDinhKy - GoiKhamDinhKy (n-1)
KhamDinhKy.belongsTo(GoiKhamDinhKy, { foreignKey: 'goi_kham_id', as: 'goiKham' });
GoiKhamDinhKy.hasMany(KhamDinhKy, { foreignKey: 'goi_kham_id', as: 'khamDinhKy' });

// ========== QUAN HỆ CÁC BẢNG ĐỘNG KHÁM ĐỊNH KỲ ==========

// KhamDinhKy - ChiSoSucKhoe (1-n)
KhamDinhKy.hasMany(ChiSoSucKhoe, { foreignKey: 'kham_dinh_ky_id', as: 'chiSoSucKhoe' });
ChiSoSucKhoe.belongsTo(KhamDinhKy, { foreignKey: 'kham_dinh_ky_id', as: 'khamDinhKy' });

// DatLich - ChiSoSucKhoe (1-1)
DatLich.hasOne(ChiSoSucKhoe, { foreignKey: 'dat_lich_id', as: 'chiSoSucKhoe' });
ChiSoSucKhoe.belongsTo(DatLich, { foreignKey: 'dat_lich_id', as: 'datLich' });

// ========== QUAN HỆ KHÁM XIN VIỆC ==========

// DatLich - KhamXinViec (1-1)
DatLich.hasOne(KhamXinViec, { foreignKey: 'dat_lich_id', as: 'khamXinViec' });
KhamXinViec.belongsTo(DatLich, { foreignKey: 'dat_lich_id', as: 'datLich' });

// BenhNhan - KhamXinViec (1-n)
BenhNhan.hasMany(KhamXinViec, { foreignKey: 'benh_nhan_id', as: 'khamXinViec' });
KhamXinViec.belongsTo(BenhNhan, { foreignKey: 'benh_nhan_id', as: 'benhNhan' });

// ========== QUAN HỆ ĐÁNH GIÁ HIỆU SUẤT ==========

// NguoiDung - DanhGiaHieuSuat (1-n) - Nhân viên được đánh giá
NguoiDung.hasMany(DanhGiaHieuSuat, { foreignKey: 'nguoi_dung_id', as: 'danhGiaHieuSuat' });
DanhGiaHieuSuat.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// NguoiDung - DanhGiaHieuSuat (1-n) - Người đánh giá
NguoiDung.hasMany(DanhGiaHieuSuat, { foreignKey: 'nguoi_danh_gia_id', as: 'danhGiaDaThucHien' });
DanhGiaHieuSuat.belongsTo(NguoiDung, { foreignKey: 'nguoi_danh_gia_id', as: 'nguoiDanhGia' });

// ========== QUAN HỆ KHEN THƯỞNG KỶ LUẬT ==========

// NguoiDung - KhenThuongKyLuat (1-n) - Nhân viên được khen thưởng/kỷ luật
NguoiDung.hasMany(KhenThuongKyLuat, { foreignKey: 'nguoi_dung_id', as: 'khenThuongKyLuat' });
KhenThuongKyLuat.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// NguoiDung - KhenThuongKyLuat (1-n) - Người quyết định
NguoiDung.hasMany(KhenThuongKyLuat, { foreignKey: 'nguoi_quyet_dinh_id', as: 'quyetDinhKhenThuong' });
KhenThuongKyLuat.belongsTo(NguoiDung, { foreignKey: 'nguoi_quyet_dinh_id', as: 'nguoiQuyetDinh' });

// ========== QUAN HỆ CHỨNG CHỈ ==========

// NguoiDung - ChungChi (1-n)
NguoiDung.hasMany(ChungChi, { foreignKey: 'nguoi_dung_id', as: 'chungChi' });
ChungChi.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// ========== QUAN HỆ CHẤM CÔNG ==========

// NguoiDung - ChamCong (1-n)
NguoiDung.hasMany(ChamCong, { foreignKey: 'nguoi_dung_id', as: 'chamCong' });
ChamCong.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// ========== QUAN HỆ NGHỈ PHÉP ==========

// NguoiDung - NghiPhep (1-n) - Người xin nghỉ
NguoiDung.hasMany(NghiPhep, { foreignKey: 'nguoi_dung_id', as: 'nghiPhep' });
NghiPhep.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

// NguoiDung - NghiPhep (1-n) - Người duyệt
NguoiDung.hasMany(NghiPhep, { foreignKey: 'nguoi_duyet_id', as: 'duyetNghiPhep' });
NghiPhep.belongsTo(NguoiDung, { foreignKey: 'nguoi_duyet_id', as: 'nguoiDuyet' });

// ========== QUAN HỆ LỊCH SỬ HOẠT ĐỘNG ==========

// NguoiDung - LichSu (1-n)
NguoiDung.hasMany(LichSu, { foreignKey: 'nguoi_dung_id', as: 'lichSu' });
LichSu.belongsTo(NguoiDung, { foreignKey: 'nguoi_dung_id', as: 'nguoiDung' });

module.exports = {
    sequelize,
    VaiTro,
    NguoiDung,
    BenhNhan,
    ChuyenKhoa,
    BacSi,
    DichVu,
    PhongKham,
    DatLich,
    HoSoBenhAn,
    DonThuoc,
    DonThuocItem,
    ThanhToan,
    LichLamViec,
    DanhGia,
    ThongBao,
    AllCodes,
    CaiDat,
    CaiDatHeThong,
    DeXuatTaiKham,
    NguoiThan, // ✅ Export NguoiThan
    KhamDinhKy, // ✅ Export KhamDinhKy
    GoiKhamDinhKy, // ✅ Export GoiKhamDinhKy
    ChiSoSucKhoe, // ✅ Export ChiSoSucKhoe
    KhamXinViec, // ✅ Export KhamXinViec
    NgayNghi, // ✅ Export NgayNghi
    DanhGiaHieuSuat, // ✅ Export DanhGiaHieuSuat
    KhenThuongKyLuat, // ✅ Export KhenThuongKyLuat
    ChungChi, // ✅ Export ChungChi
    ChamCong, // ✅ Export ChamCong
    NghiPhep, // ✅ Export NghiPhep
    LichSu // ✅ Export LichSu
};
