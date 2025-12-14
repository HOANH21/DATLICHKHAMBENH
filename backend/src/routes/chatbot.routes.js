const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbot.controller');

// Public routes - Không cần đăng nhập
router.post('/chat', chatbotController.chat);
router.get('/quick-suggestions', chatbotController.getQuickSuggestions);

// 🆕 Lấy gói khám
router.get('/goi-kham', chatbotController.getGoiKham);

// Smart suggestions - Có thể dùng không đăng nhập
router.post('/suggest-doctors', chatbotController.suggestDoctors);
router.post('/suggest-time-slots', chatbotController.suggestTimeSlots);

module.exports = router;
