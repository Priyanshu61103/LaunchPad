import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { setHostSwitch } from "../Redux/Slice/hostSlice/hostSlice";
import { setButton } from "../Redux/Slice/buttonSlice/buttonSlice";
import Host from "../Host/Host";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import Profile from "../Profile/Profile";
import { setDetails } from "../Redux/Slice/detailSlice/detailSlice";
import HeroJobs from "../Hero Section Jobs/HeroJobs";
import HeroInternships from "../Hero Internships Section/HeroInternships";
import { io } from "socket.io-client";

const socket = io.connect("http://localhost:3201");
socket.binaryType = "arraybuffer";
const Hero = () => {
  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const [heroImg, setHeroImg] = useState();
  const [aiImg, setAiImg] = useState();
  const [resumeImg, setResumeImg] = useState();
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profile = useSelector((state) => state.profile.value);
  const saveDetails = (data) => {
    dispatch(setDetails(data));
    navigate("/jobdetails");
  };

  useEffect(() => {
    socket.emit("send_elements", { element: "hero" });

    const handleHeroImage = (data) => {
      const blob = new Blob([data.fileData], { type: "image/png" });
      const blobURL = URL.createObjectURL(blob);
      if (data.fileName == "hero_image.png") setHeroImg(blobURL);
      if (data.fileName == "ai_mock_interview_image.png") setAiImg(blobURL);
      if (data.fileName == "resume-analysis.png") setResumeImg(blobURL);
    };

    socket.on("get_hero_elements", handleHeroImage);

    return () => socket.off("get_hero_elements", handleHeroImage);
  }, []);

  return (
    <div>
      {hostSwitch == "on" && <Host />}
      {profile && <Profile />}
      <div
        className={
          profile
            ? hostSwitch == "on"
              ? button == "on"
                ? "relative bottom-170 opacity-25 z-10"
                : "relative bottom-120 opacity-25 z-10"
              : button == "on"
                ? "relative bottom-110 opacity-25 z-10"
                : "relative bottom-60 opacity-25 z-10"
            : hostSwitch == "on"
              ? button == "on"
                ? "relative bottom-110 opacity-25 z-10"
                : "relative bottom-60 opacity-25 z-10"
              : button == "on"
                ? "relative bottom-50 opacity-25 z-10"
                : "opacity-100 z-10"
        }
      >
        <div
          className={"h-125 w-full flex items-center p-10 justify-around z-0"}
          style={{ backgroundColor: "rgb(20, 20 , 20)" }}
        >
          <div>
            <div className="flex gap-x-4 text-6xl font-semibold mb-4">
              <h1 className="text-blue-500">Launch</h1>
              <h1 className="text-gray-300">Your Career</h1>
            </div>
            <div className="w-150 text-lg text-gray-300">
              <p>
                Explore opportunities from across the globe to grow, showcase
                skills, gain CV points & get hired by your dream company.
              </p>
            </div>
          </div>
          <div>
            <img src={heroImg} alt="" />
          </div>
        </div>

        <HeroJobs />
        <HeroInternships />

        <div>
          <div>
            <h1 className="text-4xl text-gray-300 font-semibold mt-10 mb-2 ml-15">
              AI Driven Features
            </h1>
            <p className="text-sm text-gray-300 ml-15 mb-15">
              Master your concepts with AI-Powered full-length mock tests and
              Resume Analysis for 360° preparation!
            </p>
            <div className="h-80 w-full flex justify-around">
              <div className="h-80 w-110 rounded-2xl border-2 border-gray-300">
                <img
                  src={aiImg}
                  alt=""
                  className="h-60 w-110 rounded-t-2xl border-b-2 border-b-gray-300"
                ></img>
                <div className="h-20 w-110 flex justify-around items-center">
                  <h1 className="text-xl font-semibold text-blue-500">
                    AI-Driven Mock Interview
                  </h1>
                  <Link to="/aiinterview">
                    <button className="h-10 w-25 rounded-xl bg-blue-500 text-black font-semibold p-2">
                      Start Test
                    </button>
                  </Link>
                </div>
              </div>

              <div className="h-80 w-110 rounded-2xl border-2 border-gray-300">
                <img
                  src={resumeImg}
                  alt=""
                  className="h-60 w-110 rounded-t-2xl border-b-2 border-b-gray-300"
                ></img>
                <div className="h-20 w-110 flex justify-around items-center">
                  <h1 className="text-xl font-semibold text-blue-500">
                    Resume Analysis
                  </h1>
                  <Link to="/resume">
                    <button className="h-10 w-25 rounded-xl bg-blue-500 text-black font-semibold p-2">
                      Start
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
