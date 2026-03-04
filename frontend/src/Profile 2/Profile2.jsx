import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../Navbar/Navbar";
import Testimonials from "../Testimonials/Testimonials";
import Footer from "../Footer/Footer";
import Profile from "../Profile/profile";
import Host from "../Host/Host";
import { Link } from "react-router-dom";

const Profile2 = () => {
  const details = useSelector((state) => state.details.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const profile = useSelector((state) => state.profile.value);
  const button = useSelector((state) => state.button.value);
  const [profileData, setProfileData] = useState({});
  const gender = localStorage.getItem("gender");
  let skillsArray = [];
  let startYear;
  let completionYear;
  let educationArray = [];
  const currentYear = "2026";
  const email = localStorage.getItem("login");
  const getData = async () => {
    let data = await fetch(`http://localhost:3200/get-user-data/${email}`, {
      credentials: "include",
    });

    data = await data.json();
    if (data.success) {
      console.log(data);
      if (profileData != data.result) setProfileData(data.result);
    }
  };

  const getFile = async () => {
    let data = await fetch(`http://localhost:3200/get-resume-file`, {
      credentials: "include",
      method: "post",
      body: profileData.file,
      headers: {
        "content-type": "text/plain",
      },
    });
    if (data) {
      // blob in JavaScript is a data type which stores raw binary data such as PDF , images
      // Step 1  : Creating blob for PDF(data)
      const blob = await data.blob();
      // Step 2  : Frontend pe kahan aayega ye blob so , to show blob we will an URL of blob
      const blobURL = URL.createObjectURL(blob);
      // Step 3  : To open that URl on clicking the button , we will use window.open(blobURL)
      window.open(blobURL);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (profileData.skills) {
    skillsArray = profileData.skills.split(",");
    console.log(skillsArray);
  }
  if (profileData.startDate) {
    startYear = profileData.startDate.split(" ");
    startYear = startYear[startYear.length - 1];
  }
  if (profileData.completionDate) {
    completionYear = profileData.completionDate.split(" ");
    completionYear = completionYear[completionYear.length - 1];
  }

  if (profileData.degree) {
    let arr = [profileData.degree, profileData.specialization];
    let itr = 0;
    for (let i = 0; i < arr.length * 2 - 1; i++) {
      if (i % 2 == 0) {
        educationArray[i] = arr[itr];
        itr++;
      } else {
        educationArray[i] = "#";
      }
    }
  }

  console.log(educationArray);

  return (
    <div
      className="h-760 w-full text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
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
          className="h-fit w-250 rounded-xl border-2 border-blue-500 ml-40 p-10"
          style={{ backgroundColor: "rgb(20, 20 , 20)" }}
        >
          {" "}
          <div className="flex ml-5 gap-10">
            <img
              src={gender=="male"?"../profile_icon_3.jpg":gender=="female"?"../profile_icon_2.jpg":"../profile-logo.png"}
              alt=""
              className="h-40 w-40 rounded-full"
            />
            <div className="h-40 flex items-center">
              <div>
                <div className="flex justify-between gap-50">
                  <div>
                    <h1 className="text-4xl font-bold text-blue-600">
                      {profileData.name}
                    </h1>
                    <h1 className="text-xl text-gray-400 mt-1">
                      {profileData.userName}
                    </h1>
                  </div>
                  <div>
                    <Link to="/edit-profile"><button className="flex justify-center items-center bg-blue-600 rounded-xl gap-2 p-3">
                      <img src="../edit-profile-2.png" alt="" className="h-5 w-5"/>
                      <h1 className="font-semibold">Edit Profile</h1>
                    </button></Link>
                  </div>
                </div>
                <div className="mt-5 flex gap-4">
                  <div className="h-10 w-10 flex justify-center items-center rounded-lg border-2 border-blue-500">
                    <img src="../college-icon.png" alt="" className="h-8 w-8" />
                  </div>
                  <div className="h-10 text-lg text-gray-400 flex items-center">
                    <h1>{profileData.college}</h1>
                  </div>
                </div>

                <div className="mt-2 flex gap-4">
                  <div className="h-10 w-10 flex justify-center items-center rounded-lg border-2 border-blue-500">
                    <img src="../degree-icon.png" alt="" className="h-8 w-8" />
                  </div>
                  <div className="h-10 text-lg text-gray-400 flex items-center">
                    <h1>{profileData.degree}</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2">About</h1>
            </div>
            <p className="text-lg text-gray-400 m-4">{profileData.about}</p>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2">Resume</h1>
            </div>
            <button
              onClick={getFile}
              className="h-12 w-40 p-8 rounded-lg flex justify-center items-center border-2 gap-5 border-blue-500 mt-10 ml-3"
            >
              <img src="../resume-icon.png" alt="" className="h-8 w-8" />
              <h1 className="text-lg text-gray-400">Resume</h1>
            </button>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2">Skills</h1>
            </div>
            <div className="w-240 flex gap-5 flex-wrap mt-10 ml-3">
              {skillsArray.length > 0 &&
                skillsArray.map((item) => (
                  <div className="h-10 w-fit p-5 border-2 border-blue-500 rounded-full flex  justify-center items-center text-gray-200">
                    <h1>{item}</h1>
                  </div>
                ))}
            </div>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2">
                Education
              </h1>
            </div>
            <div className="flex gap-5 mt-5 ml-3">
              <div className="h-15 w-15 flex justify-center items-center rounded-lg border-2 border-blue-500">
                <img src="../college-icon.png" alt="" className="h-12 w-12" />
              </div>
              <div>
                <h1 className="text-xl text-blue-400">{profileData.college}</h1>
                <div className="mt-1">
                  <div className="h-8 flex items-center gap-2">
                    <img src="../degree-icon.png" alt="" className="h-5 w-5" />
                    <div className="text-gray-400 text-sm flex gap-2">
                      {educationArray.length > 0 &&
                        educationArray.map((item) => <div>{item}</div>)}
                    </div>
                  </div>

                  <div className="h-8 flex items-center gap-2">
                    <img src="../calender.png" alt="" className="h-5 w-5" />
                    <ul className="text-gray-400 text-sm flex gap-1">
                      <li>{startYear}</li>
                      <li>-</li>
                      <li>
                        {completionYear > currentYear
                          ? "Present"
                          : completionYear}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="ml-23 mt-2 text-gray-400">
              <h1 className="text-md">CGPA</h1>
              <h1 className="font-semibold text-blue-500">
                {profileData.cgpa}
              </h1>
            </div>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2 mb-1">
                Projects
              </h1>
              <p className="text-xs text-gray-400 ml-2">
                Unveil your projects to the world and pave your path to
                professional greatness!
              </p>
            </div>
            <p className="text-lg text-blue-500 m-2 mt-5">Add Projects</p>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2 mb-1">
                Work Experience
              </h1>
              <p className="text-xs text-gray-400 ml-2">
                Narrate your professional journey and fast-track your way to new
                career heights!
              </p>
            </div>
            <p className="text-lg text-blue-500 m-2 mt-5">
              Add Work Experience
            </p>
          </div>
          <div className="m-10 h-1 w-230 bg-blue-500 relative right-10"></div>
          <div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 m-2 mb-1">
                Achievements
              </h1>
              <p className="text-xs text-gray-400 ml-2">
                Broadcast your triumphs and make a remarkable impression on
                industry leaders!
              </p>
            </div>
            <p className="text-lg text-blue-500 m-2 mt-5">Add Achievements</p>
          </div>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Profile2;
