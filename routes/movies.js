const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/movies', async (req, res) => {
    try {
        const query = `
      SELECT 
        movies.id,
        movies.title,
        movies.description,
        users.full_name AS added_by
      FROM movies
      JOIN users ON movies.user_id = users.id
      ORDER BY movies.id;
    `;

        const result = await pool.query(query);

        res.status(200).json({
            count: result.rowCount,
            movies: result.rows
        });
    } catch (error) {
        console.error('Ошибка при получении фильмов:', error);

        res.status(500).json({
            error: 'Ошибка сервера при загрузке фильмов'
        });
    }
});

router.get('/cinemas', async (req, res) => {
    try {
        const result = await pool.query(
            `
      SELECT id, name, address
      FROM cinemas
      ORDER BY id;
      `
        );

        res.status(200).json({
            count: result.rowCount,
            cinemas: result.rows
        });
    } catch (error) {
        console.error('Ошибка при получении кинотеатров:', error);

        res.status(500).json({
            error: 'Ошибка сервера при загрузке кинотеатров'
        });
    }
});

router.get('/screenings', async (req, res) => {
    try {
        const query = `
      SELECT 
        movies.title,
        cinemas.name AS cinema,
        screenings.start_time
      FROM screenings
      JOIN movies ON screenings.movie_id = movies.id
      JOIN cinemas ON screenings.cinema_id = cinemas.id
      ORDER BY screenings.start_time;
    `;

        const result = await pool.query(query);

        res.status(200).json({
            count: result.rowCount,
            screenings: result.rows
        });
    } catch (error) {
        console.error('Ошибка при получении сеансов:', error);

        res.status(500).json({
            error: 'Ошибка сервера при загрузке расписания'
        });
    }
});

router.get('/schedule', async (req, res) => {
    try {
        const result = await pool.query(
            `
      SELECT *
      FROM full_schedule
      ORDER BY start_time;
      `
        );

        res.status(200).json({
            count: result.rowCount,
            schedule: result.rows
        });
    } catch (error) {
        console.error('Ошибка при получении полного расписания:', error);

        res.status(500).json({
            error: 'Ошибка сервера при загрузке полного расписания'
        });
    }
});

module.exports = router;