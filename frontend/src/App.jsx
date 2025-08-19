import { useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

export const App = () => {
  const [user,setuser]=useState({
    name:"",
    email:"",
    college:"",
    password:""
  })

  const navigate=useNavigate();


  const handleinput=(e)=>{
    const name=e.target.name;
    const value=e.target.value;

    setuser((prev)=>({...prev,[name]:value}));

  }
  
  const handlesubmit=async(e)=>{
    e.preventDefault();

    const response=await fetch(`http://localhost:3000/api/path`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify(user),
    });

    if(response.ok){
      alert("data inserted successfully");
      navigate('/login');
    }

    // console.log(user);
  }
  return (
    <div className="form-container">
      <h2 className="form-title">Registration Form</h2>
      <form className="form" method="POST" onSubmit={handlesubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" placeholder="Enter your full name" value={user.name} onChange={handleinput} />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="Enter your email" value={user.email} onChange={handleinput}/>
        </div>

        <div className="form-group">
          <label htmlFor="college">College</label>
          <input type="text" id="college" name="college" placeholder="Enter your college name" value={user.college} onChange={handleinput}/>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="Enter password" value={user.password} onChange={handleinput}/>
        </div>

        <button type="submit" className="submit-btn">Register</button>
      </form>
    </div>
  );
};
