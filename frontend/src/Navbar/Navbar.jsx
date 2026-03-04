import React, { useEffect, useState } from "react";
import { Link, useRouteLoaderData } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setHostSwitch } from "../Redux/Slice/hostSlice/hostSlice";
import { setButton } from "../Redux/Slice/buttonSlice/buttonSlice";
import { setProfile } from "../Redux/Slice/profileSlice/profileSlice";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io.connect("http://localhost:3201");
socket.binaryType = "arraybuffer";
const Navbar = () => {
  const navigate = useNavigate();
  const gender = localStorage.getItem("gender");
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile.value);
  const element = "navbar";
  const [logoURL, setLogoURL] = useState();
  const [aiLogoURL, setAiLogoURL] = useState();
  const [hostURL, setHostURL] = useState();
  const [profileLogo1URL, setProfileLogo1URL] = useState();
  const [profileLogo2URL, setProfileLogo2URL] = useState();
  const [profileLogo3URL, setProfileLogo3URL] = useState();

  useEffect(() => {
    socket.emit("send_elements", { element });
    let index = 0;

    const handleNavbarElements = (data) => {
      const blob = new Blob([data.imgFile], { type: "image/png" });
      const blobURL = URL.createObjectURL(blob);
      if (data.fileName == "ailogo.png") setAiLogoURL(blobURL);
      if (data.fileName == "logo.png") setLogoURL(blobURL);
      if (data.fileName == "plus-icon.png") setHostURL(blobURL);
      if (data.fileName == "profile_icon_2.png") setProfileLogo1URL(blobURL);

      if (data.fileName == "profile_icon_3.png") setProfileLogo2URL(blobURL);
      if (data.fileName == "profile-logo.png") setProfileLogo3URL(blobURL);
    }

    socket.on("get_elements", handleNavbarElements);

    return () => socket.off("get_elements",handleNavbarElements);
  }, []);

  const profileHandler = () => {
    dispatch(setProfile());
  };

  return (
    <div
      className={hostSwitch == "on" || profile ? "opacity-25" : "opacity-100"}
    >
      <div
        className="h-25 w-full bg-black flex justify-around items-center mb-5"
        style={{ backgroundColor: "rgb(12, 12, 12)" }}
      >
        <div>
          <img src={logoURL} alt="" className="h-100" />
        </div>

        <Link to="/">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-500 hover:text-black">
            <h1>Home</h1>
          </div>
        </Link>
        <Link to="/jobpostings">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-500 hover:text-black">
            <h1>Jobs</h1>
          </div>
        </Link>
        <Link to="/internships">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-500 hover:text-black">
            <h1>Internships</h1>
          </div>
        </Link>
        <Link to="/about">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-500 hover:text-black">
            <h1>About</h1>
          </div>
        </Link>
        <div className="flex gap-x-5">
          <div onClick={() => dispatch(setButton())}>
            <button
              className={
                button === "off"
                  ? "h-12 w-32 flex justify-center items-center rounded-xl text-black font-bold gap-x-2 bg-blue-400"
                  : "h-12 w-32 flex justify-center items-center rounded-xl text-black font-bold gap-x-2 z-22 bg-blue-400"
              }
            >
              <img src={aiLogoURL} alt="" className="h-5 w-5" />
              <h1>AI Features</h1>
            </button>
          </div>

          <div>
            {localStorage.getItem("type") == "recruiter" && (
              <button
                className="h-12 w-22 flex justify-center items-center rounded-xl text-black font-bold gap-x-2 bg-blue-400 mr-2"
                onClick={() => dispatch(setHostSwitch())}
              >
                <img src={hostURL} alt="" className="h-5 w-5" />
                <h1>Host</h1>
              </button>
            )}
          </div>
        </div>
        <div>
          <input
            type="text"
            placeholder="Search Opportunities"
            className="h-10 p-5 w-50 border-2 rounded-full border-blue-400 placeholder:text-xs placeholder:text-gray-300 outline-0"
          />
        </div>
        <div>
          {localStorage.getItem("login") == undefined ? (
            <Link to="/SignUp">
              <button className="h-12 w-30 flex justify-center items-center rounded-xl text-black bg-blue-400 font-bold cursor-pointer">
                Sign In
              </button>
            </Link>
          ) : (
            <button
              onClick={profileHandler}
              className="h-15 w-15 border-4 rounded-full border-blue-500"
            >
              {gender == "male" && (
                <img src={profileLogo2URL} alt="" className="rounded-full" />
              )}

              {gender == "female" && (
                <img src={profileLogo1URL} alt="" className="rounded-full" />
              )}

               {gender == "other" && (
                <img src={profileLogo3URL} alt="" className="rounded-full" />
              )}
            </button>
          )}
        </div>
      </div>
      <div
        className={
          button == "on"
            ? "h-50 w-100 rounded-xl relative bottom-8 left-170 z-30"
            : "hidden"
        }
        style={{ backgroundColor: "rgb(20, 20, 20)" }}
      >
        <Link to="/aiinterview">
          <div className="h-25 w-90 m-4 border-b-2 border-b-blue-500 text-gray-300 text-xl flex items-center justify-center">
            <div className="flex gap-5">
              <img src="ailogo2.png" alt="" className="h-12 w-12" />
              <div>
                <h1 className="font-semibold">AI-Mock Interview</h1>
                <p className="text-xs">
                  {" "}
                  Master your concepts with AI-Powered full-length mock tests
                </p>
              </div>
              <div>
                <img
                  src="../plus-icon-2.png"
                  alt=""
                  className="h-6 w-8 relative top-4"
                />
              </div>
            </div>
          </div>
        </Link>
        <Link to="/resume">
          <div className="h-25 w-90 mx-4 text-gray-300 text-xl flex justify-center">
            <div className="flex gap-5">
              <img src="ailogo2.png" alt="" className="h-12 w-12" />
              <div>
                <h1 className="font-semibold">Resume Analysis</h1>
                <p className="text-xs">
                  {" "}
                  Gives you the most concise Resume Feedback
                </p>
              </div>
              <div>
                <img
                  src="../plus-icon-2.png"
                  alt=""
                  className="h-6 w-6 relative top-4"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
