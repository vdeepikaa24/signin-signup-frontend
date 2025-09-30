 import React from "react";
 import "./login.css";
 import { Link } from "react-router-dom";
  
 
 const Login = () => {
   return (
       <div className="addUser">
         <h3>Sign In</h3>
         <form className="addUserForm">
             <div className="inputGroup">
                 <label htmlFor="email">Email:</label>
                 <input
                 type="email"
                 id="email"
                 autoComplete="off"
                 placeholder="Enter your Email"
                 />
                 <label htmlFor="name">Password:</label>
                 <input
                 type="password"
                 id="password"
                 autoComplete="off"
                 placeholder="Enter password"
                 />
                 <button type="submit" class="btn btn-secondary">
                   Login
                   </button>
             </div>
         </form>
         <div className="login">
           <p>Don't have an account ? </p>
           <Link to="/" type="submit" class="btn btn-success">
             Sign up
             </Link>
         </div>
       </div>
   )
 }
 
 export default Login ;
 