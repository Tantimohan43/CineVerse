import db from '../config/db.js'
const query = `
    CREATE TABLE IF NOT EXISTS \`user-registration\` (
        emp_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
`;
const adminTable = () => {
    db.query(query, (err, result) => {
        if (err) {
            console.error("Failed to create table:", err.message);
        } else {
            console.log("Table 'admin-registration' created or already exists.");
        }
    });
}
export default adminTable;