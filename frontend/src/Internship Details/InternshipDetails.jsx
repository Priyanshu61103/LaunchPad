import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../Navbar/Navbar";
import Testimonials from "../Testimonials/Testimonials";
import Footer from "../Footer/Footer";
import Profile from "../Profile/profile";
import Host from "../Host/Host";
const InternshipDetails = () => {
  const details = useSelector((state) => state.details.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const profile = useSelector((state) => state.profile.value);
  const button = useSelector((state) => state.button.value);
  console.log(details.payload);
  const internshipData = details.payload;
  const eligibility = internshipData.eligibility;
  const skills = internshipData.skills;
  let eligibilityInfo = [];
  let skillsInfo = [];
  let index = 0;
  let info = "";
  for (let i = 0; eligibility && i < eligibility.length; i++) {
    if (eligibility[i] == "\n") {
      if (info != "") eligibilityInfo[index] = info;
      info = "";
      index++;
    } else info += eligibility[i];
  }

  index = 0;
  info = "";
  for (let i = 0; skills && i < skills.length; i++) {
    if (skills[i] == "\n") {
      if (info != "") skillsInfo[index] = info;
      info = "";
      index++;
    } else info += skills[i];
  }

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
          className="h-fit w-200 rounded-xl border-2 border-blue-500 ml-40 p-10"
          style={{ backgroundColor: "rgb(20, 20 , 20)" }}
        >
          <div className="h-40 w-180 flex items-center justify-between">
            <div>
              <div
                className="rounded-xl w-20 flex justify-center border-2 bg-blue-500 mb-4"
                style={{ color: "rgb(25,25,25)" }}
              >
                <p className="font-bold text-lg">{internshipData.mode}</p>
              </div>

              <h1 className="font-bold text-6xl text-gray-400">
                {internshipData.title}
              </h1>
              <p className="font-semibold text-lg text-gray-400">
                {internshipData.company}
              </p>
            </div>

            <div className="flex justify-center items-center h-50 w-50 rounded-full border-6 border-blue-500">
              <img src={internshipData.file} alt="" className="h-fit w-30" />
            </div>
          </div>

          <div className="w-175 h-20 flex justify-between items-center mt-10">
            <div
              className="w-35 h-18 p-2 flex items-center text-black border-2 border-black rounded-xl gap-1"
              style={{ backgroundColor: "rgb(67, 142, 255)" }}
            >
              <img src="../location-image.png" alt="" className="h-11 w-11" />
              <div className="text-sm">
                <p className="font-bold">Location</p>
                <p>{internshipData.location}</p>
              </div>
            </div>
            <div>
              <h1
                className="w-50 h-18 flex gap-2 items-center justify-center p-5 rounded-xl border-2 border-black text-xl text-black"
                style={{ backgroundColor: "rgb(67, 142, 255)" }}
              >
                <img src="../target-icon-2.png" alt="" className="h-11 w-11" />
                <div className="text-sm">
                  <p className="font-bold">Domain</p>
                  <p>{internshipData.domain}</p>
                </div>
              </h1>
            </div>
            <div>
              <h1
                className="w-40 h-18 flex items-center justify-center p-5 rounded-xl border-2 border-black text-black gap-2"
                style={{ backgroundColor: "rgb(67, 142, 255)" }}
              >
                <img
                  src="../date_posted_icon_2.png"
                  alt=""
                  className="h-9 w-9"
                />
                <div className="text-sm">
                  <p className="font-bold">Apply By</p>
                  <p>{internshipData.apply}</p>
                </div>
              </h1>
            </div>
            <div>
              <h1
                className="w-35 h-18 flex gap-2 items-center justify-center p-5 rounded-xl border-2 border-black text-black"
                style={{ backgroundColor: "rgb(67, 142, 255)" }}
              >
                <img src="../location-image.png" alt="" className="h-11 w-11" />
                <div className="text-sm">
                  <p className="font-bold">Stipend</p>
                  <p>{internshipData.stipend}</p>
                </div>
              </h1>
            </div>
          </div>
          {internshipData.about && (
            <div>
              <div className="mt-5">
                <div className="h-0.5 w-180 bg-blue-400"></div>
              </div>
              <div className="mt-5">
                <h1 className="font-bold font-sans text-blue-500 text-2xl mb-3">
                  About The Company
                </h1>
                <div className="text-gray-400 font-bold">{internshipData.about}</div>
              </div>
            </div>
          )}

          {eligibility && (
            <div>
              <div className="mt-5">
                <div className="h-0.5 w-180 bg-blue-400"></div>
              </div>
              <div className="mt-5">
                <h1 className="font-bold font-sans text-blue-500 text-2xl mb-3">
                  Eligibility
                </h1>
                {eligibilityInfo.map((data, index) => (
                  <div key={index}>
                    <ul className="mb-2 border-2 border-gray-300 text-blue-300 rounded-xl p-5">
                      <li>{data}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills && (
            <div>
              <div className="mt-5">
                <div className="h-0.5 w-180 bg-blue-400"></div>
              </div>
              <div className="mt-5">
                <h1 className="font-bold font-sans text-blue-500 text-2xl mb-3">
                  Skills
                </h1>
                {skillsInfo.map((data, index) => (
                  <div key={index}>
                    <ul className="mb-2 border-2 border-gray-300 text-blue-300 rounded-xl p-5">
                      <li>{data}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5">
            <div className="h-0.5 w-180 bg-blue-400"></div>
          </div>
          <div className="mt-5">
            <h1 className="font-bold font-sans text-blue-500 text-2xl mb-5">
              More Details
            </h1>
            <div>
              <ul className="flex gap-7 justify-center items-center">
                <li className="w-50 mb-2 border-2 font-bold border-gray-300 text-blue-300 rounded-xl p-5">
                  Start Date : {internshipData.startDate}
                </li>
                <li className="w-60 mb-2 border-2 font-bold border-gray-300 text-blue-300 rounded-xl p-5">
                  Duration : {internshipData.duration} months
                </li>
                <li className="w-55 mb-2 border-2 font-bold border-gray-300 text-blue-300 rounded-xl p-5">
                  Number of Openings : {internshipData.openings}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5">
            <div className="h-0.5 w-180 bg-blue-400"></div>
          </div>
          <div className="h-20 flex justify-center items-center">
            <button className="h-10 w-30 flex justify-center items-center bg-blue-500 rounded-xl font-bold text-black">
              Apply
            </button>
          </div>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default InternshipDetails;
