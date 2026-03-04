import React, { useState } from "react";
import SignUpBar from "../SignUpBar/SignUpBar";
import { useNavigate } from "react-router-dom";

const Otp = () => {
  const navigate = useNavigate();
  const [info, setInfo] = useState({});

  const checkUser = async (data) => {
     let userInfo = await fetch("http://localhost:3200/check-user",{
        credentials:"include",
        method:"post",
        body:JSON.stringify(data),
        headers:{
            "content-type":"application/json",
        }
     });
     userInfo = await userInfo.json();
     console.log(userInfo);
     if(userInfo.success){
        localStorage.setItem("login",userInfo.result.email);
        localStorage.setItem("type",userInfo.result.userType);
        localStorage.setItem("name",userInfo.result.name);
        localStorage.setItem("gender",userInfo.result.gender);
        alert("Welcome Back "+userInfo.result.name);
        document.cookie = "token="+userInfo.token;
        navigate("/");
     }else{
         // Sign In Functionality
         navigate("/account-details");
     }  
  }

  const submitHandler = async (event) => {
    event.preventDefault();
    let data = await fetch("http://localhost:3200/otp-verification",{credentials:"include"});
    data = await data.json();
    console.log(data);  
    if (data.success) {
      if (info.otp == data.otp) {
        console.log("Success");
        alert("Otp Verified Successfully");
        checkUser(data);
        return;
      }
    }
    alert("Error ! Try Again");
  };

  return (
    <div
      className="flex justify-center items-center h-165 w-full"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <div className="flex border-4 border-blue-500 rounded-lg">
        <SignUpBar />
        <div className="h-140 w-100 flex justify-center border-l-4  border-l-blue-400 content-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-400 mt-10 ml-18">
              Sign Up
            </h1>
            <h1 className="text-xs text-gray-400 ml-18">
              Securely Sign In to Access Your Student or Recruiter Account
            </h1>
            <div className="h-100 w-100 flex justify-center items-center">
              <form onSubmit={submitHandler}>
                <input
                  type="text"
                  placeholder="Enter your OTP"
                  name="otp"
                  onChange={(event) =>
                    setInfo({ ...info, otp: event.target.value })
                  }
                  className="h-15 w-87 text-white p-2 border-2 border-blue-500 rounded-lg"
                />
                <button className="h-15 w-87 flex justify-center items-center mt-5 rounded-xl font-bold bg-blue-400 text-lg cursor-pointer">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
