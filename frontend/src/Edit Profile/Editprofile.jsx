import React, { useEffect, useState } from "react";
import SignUpBar2 from "../SignUpBar/SignUpBar2";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Testimonials from "../Testimonials/Testimonials";
import Footer from "../Footer/Footer";
import { useSelector } from "react-redux";
import Host from "../Host/Host";
import Profile from "../Profile/profile";
const Editprofile = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profile = useSelector((state) => state.profile.value);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [degree, setDegree] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [password, setPassword] = useState("");
  const [about, setAbout] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [skills, setSkills] = useState("");
  const [userName, setUserName] = useState("");
  const [userType, setUserType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [completionDate, setCompletionDate] = useState("");
  const [file, setFile] = useState();
  const [gender, setGender] = useState("");
  const [id, setId] = useState();
  const navigate = useNavigate();
  const emailId = localStorage.getItem("login");
  const populateData = async () => {
    let data = await fetch(`http://localhost:3200/populate-data/${emailId}`, {
      credentials: "include",
    });
    data = await data.json();
    if (data.success) {
      console.log(data);
      setName(data.result.name);
      setEmail(data.result.email);
      setCollege(data.result.college);
      setDegree(data.result.degree);
      setSpecialization(data.result.specialization);
      setCgpa(data.result.cgpa);
      setFile(data.result.file);
      setSkills(data.result.skills);
      setStartDate(data.result.startDate);
      setCompletionDate(data.result.completionDate);
      setPassword(data.result.password);
      setAbout(data.result.about);
      setUserName(data.result.userName);
      setUserType(data.result.userType);
      setGender(data.result.gender);
      setId(data.result._id);
    }
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    const fileInput = document.querySelector("#resumeFile");
    setFile(fileInput.files[0]);
    if (file != undefined) {
      formData.append("_id", id);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("gender", gender);
      formData.append("college", college);
      formData.append("degree", degree);
      formData.append("specialization", specialization);
      formData.append("about", about);
      formData.append("skills", skills);
      formData.append("password", password);
      formData.append("userName", userName);
      formData.append("userType", userType);
      formData.append("startDate", startDate);
      formData.append("completionDate", completionDate);
      formData.append("resume", file);
      formData.append("cgpa", cgpa);
      for (const [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }
      let data = await fetch("http://localhost:3200/update-data", {
        method: "post",
        body: formData,
        credentials: "include",
      });

      data = await data.json();
      console.log(data);
      if (data.success) {
        localStorage.setItem("name", name);
        localStorage.setItem("login", email);
        localStorage.setItem("gender", gender);
        localStorage.getItem("type",userType);
        navigate("/");
        alert("Your Data is Updated");
      }
    }
  };
  useEffect(() => {
    populateData();
  }, []);

  return (
    <div style={{ backgroundColor: "rgb(25,25,25)" }}>
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {profile && <Profile />}
      <div>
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
          <div className="flex justify-center items-center h-480 w-full">
            <div className="flex border-4 border-blue-500 rounded-lg">
              <div>
                <SignUpBar2 />
              </div>
              <div className="h-450 w-180 flex justify-center border-l-4  border-l-blue-400 content-center">
                <div>
                  <h1 className="text-4xl font-bold text-blue-400 mt-10 ml-18">
                    Edit Profile
                  </h1>
                  <h1 className="text-xs text-gray-400 ml-18 mb-10">
                    Securely Edit Your Profile to Update the Information
                  </h1>
                  <div className="h-410 w-100 flex justify-center items-center">
                    <form
                      className="flex gap-5 flex-wrap"
                      onSubmit={submitHandler}
                    >
                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Name
                        </h1>
                        <input
                          type="text"
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                          }}
                          placeholder="Enter your Name"
                          name="name"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Email
                        </h1>
                        <input
                          type="email"
                          value={email}
                          onChange={(event) => {
                            setEmail(event.target.value);
                          }}
                          placeholder="Enter your Email ID"
                          name="email"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Gender
                        </h1>
                        <select
                          name="gender"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                          onChange={(event) => {
                            setGender(event.target.value);
                          }}
                        >
                          <option
                            value="#"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            --Select One--
                          </option>

                          <option
                            value="male"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            Male
                          </option>

                          <option
                            value="female"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            Female
                          </option>

                          <option
                            value="other"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            Other
                          </option>
                        </select>
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          College
                        </h1>
                        <input
                          type="text"
                          onChange={(event) => {
                            setCollege(event.target.value);
                          }}
                          value={college}
                          placeholder="Enter your College Name"
                          name="college"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Degree
                        </h1>
                        <input
                          type="text"
                          onChange={(event) => {
                            setDegree(event.target.value);
                          }}
                          value={degree}
                          placeholder="Enter your Degree Name"
                          name="degree"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Specialization
                        </h1>
                        <input
                          type="text"
                          onChange={(event) => {
                            setSpecialization(event.target.value);
                          }}
                          value={specialization}
                          placeholder="Enter Degree Specialization"
                          name="degree"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Start Date
                        </h1>
                        <input
                          type="text"
                          value={startDate}
                          onChange={(event) => {
                            setStartDate(event.target.value);
                          }}
                          placeholder="Enter its Start Date"
                          name="start date"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Completion Date
                        </h1>
                        <input
                          type="text"
                          onChange={(event) => {
                            setCompletionDate(event.target.value);
                          }}
                          value={completionDate}
                          placeholder="Enter its Completion Date"
                          name="completion date"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          CGPA
                        </h1>
                        <input
                          type="text"
                          value={cgpa}
                          onChange={(event) => {
                            setCgpa(event.target.value);
                          }}
                          placeholder="Enter Your CGPA"
                          name="cgpa"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Skills
                        </h1>
                        <input
                          type="text"
                          onChange={(event) => {
                            setSkills(event.target.value);
                          }}
                          value={skills}
                          placeholder="Enter Your Skills"
                          name="cgpa"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          About
                        </h1>
                        <textarea
                          type="text"
                          value={about}
                          onChange={(event) => {
                            setAbout(event.target.value);
                          }}
                          placeholder="Enter About Yourself"
                          name="about"
                          rows="7"
                          cols="77"
                          className="text-white p-2 border-2 border-blue-500 rounded-lg"
                        ></textarea>
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Password
                        </h1>
                        <input
                          type="password"
                          value={password}
                          onChange={(event) => {
                            setPassword(event.target.value);
                          }}
                          placeholder="Enter your Password"
                          name="password"
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          UserType
                        </h1>
                        <select
                          name="userType"
                          id=""
                          className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                          onChange={(event) => {
                            setUserType(event.target.value);
                          }}
                        >
                          <option
                            value="#"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            --Select One--
                          </option>

                          <option
                            value="student"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            Student
                          </option>
                          <option
                            value="recruiter"
                            className="text-blue-500 border-2 border-blue-500"
                            style={{ backgroundColor: "rgb(25,25,25)" }}
                          >
                            Recruiter
                          </option>
                        </select>
                      </div>

                      <div>
                        <h1 className="text-md font-bold text-blue-400">
                          Resume
                        </h1>
                        <input
                          type="file"
                          id="resumeFile"
                          placeholder="Submit your Resume"
                          name="resume"
                          className="h-15 w-150 text-gray-400 p-2 border-2 border-blue-500 rounded-lg"
                        />
                      </div>

                      <button className="h-15 w-150 flex justify-center items-center mt-5 rounded-xl font-bold bg-blue-400 text-lg cursor-pointer">
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Testimonials />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Editprofile;
