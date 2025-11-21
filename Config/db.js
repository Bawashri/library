import mysql from 'mysql2';

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'hello123moonlight',
    database:'library_db'
});

db.connect((err) => {
    if(err) {
        console.error('MySql connection failed:',err);
    } else {
        console.log('Mysql connected successfully');
    }
});

export default db;