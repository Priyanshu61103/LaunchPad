import React, { useState } from "react";
import SignUpBar from "../SignUpBar/SignUpBar";
import { useNavigate } from "react-router-dom";

const EmailPage = () => {
  const [info, setInfo] = useState({});
  const navigate = useNavigate();
  const submitHandler = async (event) => { 
    event.preventDefault();

    let data = await fetch("http://localhost:3200/email-send",{
        credentials:'include',
        method:"post",
        body:JSON.stringify(info),
        headers:{
            "content-type":"application/json"
        }
    });
    
    data = await data.json();
    console.log(data);
    if(data.success){
       alert("Otp Sent");
       navigate("/otp-verification");    
    }
  }
  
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
            <h1 className="text-xs text-gray-400 ml-18">Securely Sign In to Access Your Student or Recruiter Account</h1>
            <div className="h-100 w-100 flex justify-center items-center">
              <form onSubmit={submitHandler}>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  name="email"
                  onChange={(event) => setInfo({...info , email : event.target.value})}
                  className="h-15 w-87 text-white p-2 border-2 border-blue-500 rounded-lg"
                />
                <button className="h-15 w-87 flex justify-center items-center mt-5 rounded-xl font-bold bg-blue-400 text-lg cursor-pointer">
                  Continue with OTP <img src="../arrow.png" className="h-8 w-12"></img>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPage;
