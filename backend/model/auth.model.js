import mysql from "mysql2/promise";
import bcrypt from "bcrypt";
// Create connection
const logo = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Navnath@773",
  database: "madhu",
});

// Create table if it doesn't exist
await logo.execute(`
  CREATE TABLE IF NOT EXISTS student (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    college VARCHAR(150),
    password VARCHAR(255) NOT NULL
  )
`);
// Insert function
export const insertData = async (name, email, college, password) => {
  try {
    const query = `
      INSERT INTO student (name, email, college, password)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await logo.execute(query, [
      name,
      email,
      college,
      password,
    ]);
    console.log("✅ Data inserted successfully!", result);
    return result;
  } catch (error) {
    console.error("❌ Error inserting data:", error.message);
    throw error;
  }
};


export const hashPassword = async (password) => {
  const saltRounds = 10;  // you can adjust this
  return await bcrypt.hash(password, saltRounds);
};


export const existingEmail=async(email)=>{
    try{
        const [rows] = await logo.execute(
            "SELECT * FROM student WHERE email = ? LIMIT 1",
            [email]
        );
        // console.log(rows.length);
        return rows.length > 0; 
    }
    catch(error){
        console.log(error);
    }
}

export const checkForPass=async(email,password)=>{
    try{
        const [rows]=await logo.execute("SELECT password from student where email= ? LIMIT 1",[email]);

        if(rows.length==0){
            return false;
        }

    const storedPassword=rows[0].password;

    console.log(storedPassword);

    const local=await bcrypt.compare(password,storedPassword);

    return local;
    }
    catch(error){
        console.log(error);
    }
    
}