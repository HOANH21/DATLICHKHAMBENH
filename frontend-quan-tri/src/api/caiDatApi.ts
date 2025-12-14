import axiosClient from './axiosClient';

export interface CaiDatHeThong {
    [key: string]: any;
}

const caiDatApi = {
    // Lấy tất cả cài đặt
    layTatCa: () => {
        return axiosClient.get('/cai-dat-he-thong');
    },

    // Lấy cài đặt theo nhóm
    layTheoNhom: (nhom: string) => {
        return axiosClient.get(`/cai-dat-he-thong/nhom/${nhom}`);
    },

    // Lấy một cài đặt
    layMotCaiDat: (khoa: string) => {
        return axiosClient.get(`/cai-dat-he-thong/${khoa}`);
    },

    // Cập nhật cài đặt (bulk)
    capNhat: (settings: CaiDatHeThong) => {
        return axiosClient.put('/cai-dat-he-thong', settings);
    },

    // Cập nhật một cài đặt
    capNhatMot: (khoa: string, gia_tri: any) => {
        return axiosClient.put(`/cai-dat-he-thong/${khoa}`, { gia_tri });
    },

    // Reset về mặc định
    resetMacDinh: () => {
        return axiosClient.post('/cai-dat-he-thong/reset');
    }
};

export default caiDatApi;
