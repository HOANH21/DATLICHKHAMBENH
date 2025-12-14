import axiosClient from './axiosClient';

export interface VaiTro {
    id: number;
    ten_vai_tro: string;
    mo_ta?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface LayDanhSachVaiTroParams {
    keyword?: string;
    page?: number;
    limit?: number;
}

const vaiTroApi = {
    // Lấy tất cả vai trò (public endpoint)
    layTatCa: async () => {
        const url = '/vai-tro/tat-ca';
        return axiosClient.get(url);
    },

    // Lấy danh sách vai trò (cần quyền Admin)
    layDanhSach: async (params?: LayDanhSachVaiTroParams) => {
        const url = '/vai-tro';
        return axiosClient.get(url, { params });
    },

    // Lấy chi tiết vai trò
    chiTiet: async (id: number) => {
        const url = `/vai-tro/${id}`;
        return axiosClient.get(url);
    },

    // Tạo vai trò mới
    taoMoi: async (data: Partial<VaiTro>) => {
        const url = '/vai-tro';
        return axiosClient.post(url, data);
    },

    // Cập nhật vai trò
    capNhat: async (id: number, data: Partial<VaiTro>) => {
        const url = `/vai-tro/${id}`;
        return axiosClient.put(url, data);
    },

    // Xóa vai trò
    xoa: async (id: number) => {
        const url = `/vai-tro/${id}`;
        return axiosClient.delete(url);
    }
};

export default vaiTroApi;
