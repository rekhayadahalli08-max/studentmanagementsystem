const express = require('express');
const pool = require('./db');
const cors=require('cors');
const path=require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,'../frontend')));


app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

     res.json({
            message: 'PostgreSQL connected successfully!',
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("DB error",error);
        res.status(500).json({
            message: 'Database connection failed',
            error:error.message

        });
    }
});
// GET: Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM student ORDER BY id'
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Unable to retrieve students'
        });
    }
    });

    // GET: Retrieve all marks
app.get('/marks', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM marks order by id'
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Unable to retrieve marks'
        });
    }
});
//GET: Retrieve all attendence
app.get('/attendence', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM attendence order by id'
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Unable to retrieve attendence'
        });
    }
});
app.get('/top-scorers', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT id,total,obtained
            FROM marks
            WHERE obtained = (
                SELECT MAX(obtained)
                FROM marks
            )
        `);

        res.json(result.rows);

    } catch (err) {
        res.status(500).send(err.message);
    }
});
app.get('/', (req, res) => {
    res.send('Student Management System API is running!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});