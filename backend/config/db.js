
import mysql from 'mysql'


const db=mysql.createConnection({
    user:'root',
    password:'',
    host:'localhost',
    database:'watch_movies'
})
db.connect((err)=>{
    if (err){
        console.error("Failed to connect Database:", err.message);
    };
    console.log('Database connected successfully');
})

export default db
