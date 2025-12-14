@echo off
chcp 65001 > nul
echo.
echo ========================================
echo    KHỞI ĐỘNG BACKEND + FRONTEND
echo ========================================
echo.

REM 1. Khởi động Backend
echo [1/2] Khởi động Backend...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm start"
timeout /t 5 /nobreak > nul

REM 2. Khởi động Frontend
echo [2/2] Khởi động Frontend...
start "Frontend" cmd /k "cd /d %~dp0frontend-benh-nhan && npm run dev"
timeout /t 5 /nobreak > nul

echo.
echo ========================================
echo    ĐÃ KHỞI ĐỘNG!
echo ========================================
echo.
echo ✅ Backend:  http://localhost:5000
echo ✅ Frontend: http://localhost:3001
echo.
echo 📋 BẠN CẦN CHẠY MIGRATION:
echo    1. Mở MySQL Workbench hoặc PHPMyAdmin
echo    2. Kết nối database: datlichkhambenh_bd
echo    3. Chạy file: backend/migrations/setup-online-payment-data.sql
echo.
echo 🎯 SAU ĐÓ:
echo    1. Vào http://localhost:3001/dat-lich
echo    2. Click tab "Khám Xin Việc"
echo    3. Điền form → Bước 3 sẽ thấy gói khám
echo.
pause
