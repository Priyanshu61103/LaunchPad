import React from "react";
import SignUpBar from "../SignUpBar/SignUpBar";
import { useNavigate } from "react-router-dom";

const AccountType = () => {
  const navigate = useNavigate();
  const typeHandler = (type) => {
     localStorage.setItem("type",type);
     navigate("/signUp");
  }
  return (
    <div
      className=" h-165 w-full flex justify-center items-center"
      style={{ backgroundColor: "rgb(25, 25 , 25)" }}
    >
      <div className="h-142 w-225 flex border-4 border-blue-500 rounded-lg">
        <SignUpBar />
        <div className="flex justify-center items-center ml-5">
          <div>
            <h1 className="text-3xl font-bold text-blue-500 flex justify-center items-center mb-10">
              Tell your Account Type ?
            </h1>
            <div>
              <button onClick = {()=>typeHandler("student")} className="h-20 w-80 flex justify-center items-center border-2 border-blue-600  text-blue-500 rounded-xl mb-5 font-bold text-xl hover:bg-blue-300 hover:text-white">
                Student
              </button>
            </div>
            <div>
              <button onClick = {()=>typeHandler("recruiter")} className="h-20 w-80 flex justify-center items-center border-2 border-blue-600  text-blue-500 rounded-xl mb-5 font-bold text-xl hover:bg-blue-300 hover:text-white">Recruiter</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountType;
