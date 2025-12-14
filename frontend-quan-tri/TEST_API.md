# Test API Response

## Cách test:

1. Mở DevTools (F12) → Console
2. Vào trang http://localhost:3004/nhan-su/nhan-vien
3. Xem console logs để kiểm tra:
   - `📊 Response nhân viên full:` - Response đầy đủ
   - `📊 Response.data:` - Data layer
   - `📊 All users:` - Danh sách users trước khi lọc
   - `📊 Nhân viên sau lọc:` - Sau khi lọc bỏ bệnh nhân
   - `📊 Response vai trò full:` - Response vai trò
   - `📊 All roles:` - Danh sách vai trò
   - `📊 Roles sau lọc:` - Vai trò sau khi lọc bỏ bệnh nhân

## Cấu trúc Response đúng:

### API: GET /api/nguoi-dung
```json
{
  "success": true,
  "data": {
    "nguoiDungs": [
      {
        "id": 18,
        "ho_ten": "Nguyễn Văn Thành",
        "email": "bs018@binhduong.vn",
        "vai_tro_id": 2,
        "trang_thai": "Hoạt động",
        "vaiTro": {
          "id": 2,
          "ten_vai_tro": "Bác sĩ"
        }
      }
    ],
    "pagination": {
      "total": 12,
      "page": 1,
      "limit": 50,
      "totalPages": 1
    }
  }
}
```

### API: GET /api/vai-tro/tat-ca
```json
{
  "success": true,
  "data": {
    "vaitros": [
      { "id": 1, "ten_vai_tro": "Bệnh nhân", "mo_ta": "..." },
      { "id": 2, "ten_vai_tro": "Bác sĩ", "mo_ta": "..." },
      { "id": 3, "ten_vai_tro": "Lễ tân", "mo_ta": "..." },
      { "id": 4, "ten_vai_tro": "Quản trị viên (Admin)", "mo_ta": "..." }
    ]
  }
}
```

## Kiểm tra:

1. ✅ Backend trả về đúng structure
2. ✅ Frontend parse đúng `response.data.data.nguoiDungs`
3. ✅ Lọc bỏ bệnh nhân (vai_tro_id = 1)
4. ✅ Hiển thị vai trò từ relationship `vaiTro` hoặc fallback từ danh sách `roles`
5. ✅ Tăng limit từ 12 lên 50 để hiển thị nhiều nhân viên hơn
