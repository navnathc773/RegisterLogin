import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";


export const Login=()=>{
    const[user,setuser]=useState({
        email:"",
        password:"",
    })

    const navigate=useNavigate();

    const handlevalue=(e)=>{
        const name=e.target.name;
        const value=e.target.value;

        setuser((prev)=>({...prev,[name]:value}));
    }

    const handlesubmit=async(e)=>{
        e.preventDefault();

        const logo=await fetch('http://localhost:3000/api/login/done',{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(user)
        })
        console.log(user);

        if(logo.ok){
            alert("Login successfully");
            navigate('/');
        }
        else{
            alert("Invalid credentials");
        }
    }
    return(
    <div className="login-container">
      <h2 className="login-title">Login</h2>
      <form className="login-form" action="" onSubmit={handlesubmit} method="POST">
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            onChange={handlevalue}
            value={user.email}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={handlevalue}
            required
          />
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
    )
}