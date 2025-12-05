//npm init -y
//npm i express ejs mysql2
//npm i bcrypt
//node index.mjs to start
//^C to end
//npm install dotenv to hide
//npm i node-fetch to pull date from web apis
import 'dotenv/config';//import .env values
import express from 'express';
import mysql from 'mysql2/promise';
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
//for Express to get values using the POST method
app.use(express.urlencoded({extended:true}));
//setting up database connection pool
const pool = mysql.createPool({
    host: process.env.HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 10,
    waitForConnections: true
});
//routes
app.get('/', async(req, res) => {
   let sql = `SELECT COUNT(1) total
              FROM fe_comics`;
   const [totalRecords] = await pool.query(sql);
   let randomRecord = Math.floor(Math. random() * (totalRecords[0].total - 1)) 
   sql = `SELECT *
          FROM fe_comics
          NATURAL JOIN fe_comic_sites
          LIMIT ?, 1`
    const [randomComic] = await pool.query(sql, [randomRecord]);
    console.log({randomComic});
   res.render('home.ejs', {randomComic});
   
});
app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest
app.listen(3000, ()=>{
    console.log("Express server running")
})