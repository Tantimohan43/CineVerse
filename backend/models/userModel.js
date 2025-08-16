import db from '../config/db.js'

const query = `
    CREATE TABLE IF NOT EXISTS \`user_registration\` (
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
`;
export const userModel=()=>{
    db.query(query,(err,result)=>{
        if(err) throw err;
        console.log('User registration table created successfully');
    })
}