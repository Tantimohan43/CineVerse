import express from 'express';
import {validationResult} from 'express-validator'
import {RegistorValidation } from './validations/authValidate.js';
import cors from 'cors';
const app = express();

const PORT = 5001;

app.use(cors());
app.use(express.json());

import { userModel} from './models/userModel.js';
import db from './config/db.js'
import { LoginValidation } from './validations/LoginValidate.js';

userModel();


app.get('/',(req,res)=>{
  const email='mohan@gmail.com'
    const query='SELECT * FROM `user_registration` WHERE email=?'
    db.query(query,email,(err,result)=>{
      console.log(result);
      if (err) {
        return res.status(500).json({ message: 'Error occurred during query execution' });
      }
      return res.status(200).json(result);
    })
})

app.post('/login',LoginValidation,(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array() });
  }
  const { email, password } = req.body;
  const query = 'SELECT * FROM `user_registration` WHERE email = ?';
  db.query(query,[email],(err,result)=>{
    console.log(result)
    if (err) {
      return res.status(500).json({ message: 'Error occurred during login' });
    }
    else if (result.length === 0) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    else if(result[0].password===password){
      return res.status(200).json({ message: 'Login successful', admin: result[0] });
    }
      return res.status(401).json({ message: 'Incorrect password' });
  })
})

app.post('/registration',RegistorValidation,(req,res)=>{
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array() });
  }
  else{
    console.log(req.body);
    const { username, email, password } = req.body;
    const query = 'INSERT INTO `user_registration` (username,email,password) values (?,?,?)'
    const values=[username,email,password];
    db.query(query,values , (err,result)=>{
      if (err) {
        console.log(err,'Database error')
        return res.status(500).json({ message: 'Error occurred during registration' });
      }
      return res.status(200).json({message:"successful registration"});
    })
  }
})

app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})

// export default router;


