import React from "react";
import { Link } from "react-router";
import facebookIcon from "../assets/login page images/facebook.png";
import googleIcon from "../assets/login page images/google.png";
import instagramIcon from "../assets/login page images/instagram.png";
import linkdinIcon from "../assets/login page images/linkdin.png";

function Login() {
  return (
    <div className="h-[100vh] flex justify-center">
      <div className="boxDiv w-fit px-1 py-0.5 shadow-xl h-[70vh] rounded-2xl mt-5">
        <form className="max-w-83 m-auto flex flex-col gap-5 mt-16" action="">
        <h1 className="text-2xl font-bold text-center">Log In</h1>
        <div className="emailAddressInput flex flex-col gap-2.5">
          <label htmlFor="">Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            className="input" 
          />
        </div>
        <div className="passwordInput flex flex-col gap-2.5">
          <label htmlFor="">Email Address</label>
          <input
            type="password"
            placeholder="Enter password"
            className="input"
          />
        </div>
        <div className="remembrMeFrogotten flex items-center justify-between">
          <div className="rememberMe flex items-center gap-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <h3 className="text-xl">Remember me</h3>
          </div>
          <Link to="" className="frogottenPassword text-blue-600">
            Forgot Password ?
          </Link>
        </div>
      </form>
      <div className="orLineTag flex items-center gap-5 w-full justify-center mt-5">
        <div className="left border-[1.5px] w-37"></div>
        <h1 className="text-xl font-bold text-blue-600">or</h1>
        <div className="left border-[1.5px] w-37"></div>
      </div>
      <div className="social-icons flex items-center justify-center gap-8 mt-5">
        <img src={facebookIcon} className="h-10 w-10" alt="" srcset="" />
        <img src={googleIcon} className="h-10 w-10" alt="" srcset="" />
        <img src={linkdinIcon} className="h-10 w-10" alt="" srcset="" />
        <img src={instagramIcon} className="h-10 w-10" alt="" srcset="" />
      </div>
      </div>
      
    </div>
  );
}

export default Login;
