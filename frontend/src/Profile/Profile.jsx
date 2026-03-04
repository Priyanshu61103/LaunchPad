import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setProfile } from "../Redux/Slice/profileSlice/profileSlice";
import { setButton } from "../Redux/Slice/buttonSlice/buttonSlice";
import { setHostSwitch } from "../Redux/Slice/hostSlice/hostSlice";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Profile = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile.value);
  const button = useSelector((state) => state.button.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const gender = localStorage.getItem("gender");
  const [login, setLogin] = useState(true);
  const navigate = useNavigate();
  const logOutPageHandler = () => {
    setLogin(!login);
  };

  const logOutHandler = () => {
     alert(localStorage.getItem("name")+" has successfully logged out.");
     localStorage.removeItem("login");
     localStorage.removeItem("name");
     localStorage.removeItem("type");
     navigate("/account-type");

  }

  return (
    <div
      className={
        hostSwitch == "off"
          ? button === "on"
            ? "relative left-240 bottom-60 h-60 w-100 pt-2 p-5 rounded-xl flex justify-center flex-wrap z-30"
            : "relative left-240 bottom-10 h-60 w-100 pt-2 p-5 rounded-xl flex justify-center flex-wrap z-30"
          : button === "on"
            ? "relative left-240 bottom-120 h-60 w-100 pt-2 p-5 rounded-xl flex justify-center flex-wrap z-30"
            : "relative left-240 bottom-70 h-60 w-100 pt-2 p-5 rounded-xl flex justify-center flex-wrap z-30"
      }
      id="loginDiv"
    >
      {profile && (
        <div
          className="h-80 w-80 rounded-xl flex justify-center text-gray-300"
          style={{ backgroundColor: "rgb(20, 20, 20)" }}
        >
          <div>
            <button className="h-25 w-25 border-4 rounded-full border-blue-500 mt-6 ml-24">
              <Link to="/profile-2"><img src={gender=="male"?"../profile_icon_3.png":gender=="female"?"../profile_icon_2.png":"../profile-logo.png"} alt="" className="rounded-full"/></Link>
            </button>
            <div className="mt-2 text-center">
              <h1 className="text-xl font-bold">
                {localStorage.getItem("name")}
              </h1>
              <h1>{localStorage.getItem("login")}</h1>
              <div className="flex justify-center items-center h-25 w-65 mx-5 rounded-xl border-2 border-blue-400 mt-4">
                <div>
                  <div className="h-12 w-65 flex justify-center text-blue-300 items-center">
                    <Link to="/edit-profile"><button className="flex gap-2">
                      <img
                        src="../edit-profile.png"
                        alt=""
                        className="h-5 w-5"
                      />
                      Edit Profile
                    </button></Link>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-60 border-1 border-blue-100"></div>
                  </div>
                  <div className="h-12 w-65 flex justify-center items-center text-blue-300">
                    <button onClick={logOutPageHandler} className="flex gap-2">
                      <img src="../log-out.png" alt="" className="h-5 w-5" />
                      Log Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {!login && (
        <div className="relative right-120 bottom-25">
          <div
            className="h-40 w-100 p-5 rounded-2xl border-2 border-blue-300"
            style={{ backgroundColor: "rgb(20, 20, 20)" }}
          >
            <div className="flex justify-between">
              <h1 className="text-gray-300 font-bold text-lg">
                Are you sure you want to Log Out ?
              </h1>
              <div onClick={()=>setLogin(!login)} className="h-12 w-12 relative left-5 bottom-3">
                <img src="../cancel-sign.png" alt="" />
              </div>
            </div>
            <div className="h-20 w-100 flex justify-center items-center gap-10 relative right-5">
              <button onClick = {logOutHandler} className="h-10 w-20 flex justify-center items-center rounded-xl bg-blue-500 text-black font-bold">
                <h1>Log Out</h1>
              </button>
              <button onClick={()=>setLogin(!login)} className="h-10 w-20 flex justify-center items-center rounded-xl bg-blue-500 text-black font-bold">
                <h1>Cancel</h1>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
