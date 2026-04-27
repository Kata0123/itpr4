const express = require('express');
const router = express.Router();
const pool = require('../db'); 

// === ВАРИАНТ 1: Простой GET-запрос ===
// Получаем список всех локаций
router.get('/locations', async (req, res) => {
    try {
        // Делаем простой запрос ко всем строкам в таблице locations
        const result = await pool.query('SELECT * FROM locations');

        // Отправляем массив с данными (result.rows) обратно клиенту
        res.status(200).json({
            count: result.rowCount, // количество найденных записей
            data: result.rows       // сами данные
        });

    } catch (error) {
        console.error('Ошибка при получении локаций:', error);
        res.status(500).json({ error: 'Ошибка сервера при загрузке локаций' });
    }
});


// === ВАРИАНТ 2: Продвинутый GET-запрос с JOIN ===
// Получаем список экскурсий, но вместо непонятных ID подставляем реальные названия
router.get('/excursions', async (req, res) => {
    try {
        // Используем SQL JOIN, чтобы связать экскурсию с её локацией и гидом
        const query = `
            SELECT 
                e.excursion_id,
                e.scheduled_time,
                e.max_participants,
                l.title AS location_name,
                u.full_name AS guide_name
            FROM excursions e
            JOIN locations l ON e.location_id = l.location_id
            JOIN users u ON e.guide_id = u.user_id
        `;

        const result = await pool.query(query);

        res.status(200).json({
            count: result.rowCount,
            excursions: result.rows
        });

    } catch (error) {
        console.error('Ошибка при получении экскурсий:', error);
        res.status(500).json({ error: 'Ошибка сервера при загрузке экскурсий' });
    }
});

module.exports = router;