import express from "express";
import { checkForPass, existingEmail, hashPassword, insertData } from "../model/auth.model.js";

const router = express.Router();
router.post("/", async (req, res) => {
  try {
    const { name, email, college, password } = req.body;
    const hashpass=await hashPassword(password);
    console.log(hashpass);
    const saveData = await insertData(name, email, college, hashpass);
    res.status(201).json({ message: "Student registered successfully" });

  } catch (err) {
    res.status(500).json({ message: "Error inserting student", error: err.message });
  }
});

router.post("/done",async(req,res)=>{
    try{
        const{email,password}=req.body;

        const isEmail=await existingEmail(email);
        if(isEmail){
            const checkPass=await checkForPass(email,password);

            if(checkPass){
                res.status(201).json({message:"Login successfully"});
            }
            else{
                res.status(401).json({message:"Invalid password"});
            }
        }
        else{
            console.log('email is not existing');
        }
    }
    catch(error){
        console.log(error);
    }
})

export const authRoute = router;
export const authLogin=router;
