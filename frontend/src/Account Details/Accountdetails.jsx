import React, { useState } from "react";
import SignUpBar2 from "../SignUpBar/SignUpBar2";
import { useNavigate } from "react-router-dom";
const Accountdetails = () => {
  const type = localStorage.getItem("type");
  const [info, setInfo] = useState({ userType: type });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const submitHandler = async (event) => {
    event.preventDefault();
    const fileInput = document.querySelector("#resumeFile");
    setFile(fileInput.files[0]);
    // For  Multer (to store files in server) , always use FormData because json can only pass text formData can pass both text and file
    const formData = new FormData();
    // formData.append(key,value);
    formData.append("userType", info.userType);
    formData.append("name", info.name);
    formData.append("email", info.email);
    formData.append("college", info.college);
    formData.append("degree", info.degree);
    formData.append("specialization", info.specialization);
    formData.append("startDate", info.startDate);
    formData.append("gender", info.gender);
    formData.append("completionDate", info.completionDate);
    formData.append("cgpa", info.cgpa);
    formData.append("skills", info.skills);
    formData.append("about", info.about);
    formData.append("password", info.password);
    formData.append("resume", file);
    let data = await fetch("http://localhost:3200/account-creation", {
      credentials: "include",
      method: "Post",
      body: formData,
    });
    data = await data.json();
    if (data.success) {
      console.log(info.result);
      alert("Your Account is Created " + info.name);
      localStorage.setItem("name", info.name);
      localStorage.setItem("login", info.email);
      localStorage.setItem("gender", info.gender);
      document.cookie = "token=" + data.token;
      navigate("/");
    } else {
      alert("Error! Try Again");
    }
  };
  return (
    <div
      className="flex justify-center items-center h-480 w-full"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <div className="flex border-4 border-blue-500 rounded-lg">
        <div>
          <SignUpBar2 />
        </div>
        <div className="h-450 w-180 flex justify-center border-l-4  border-l-blue-400 content-center">
          <div>
            <h1 className="text-4xl font-bold text-blue-400 mt-10 ml-18">
              Sign Up
            </h1>
            <h1 className="text-xs text-gray-400 mb-10 ml-18">
              Securely Sign In to Access Your Student or Recruiter Account
            </h1>
            <div className="h-410 w-100 flex justify-center items-center">
              <form className="flex gap-5 flex-wrap" onSubmit={submitHandler}>
                <div>
                  <h1 className="text-md font-bold text-blue-400">Name</h1>
                  <input
                    type="text"
                    onChange={(event) =>
                      setInfo({ ...info, name: event.target.value })
                    }
                    placeholder="Enter your Name"
                    name="name"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Email</h1>
                  <input
                    type="email"
                    onChange={(event) =>
                      setInfo({ ...info, email: event.target.value })
                    }
                    placeholder="Enter your Email ID"
                    name="email"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Gender</h1>
                  <select
                    name="gender"
                    id=""
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                    onChange={(event) => {
                      setInfo({ ...info, gender: event.target.value });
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
                  <h1 className="text-md font-bold text-blue-400">College</h1>
                  <input
                    type="text"
                    onChange={(event) =>
                      setInfo({ ...info, college: event.target.value })
                    }
                    placeholder="Enter your College Name"
                    name="college"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Degree</h1>
                  <input
                    type="text"
                    onChange={(event) =>
                      setInfo({ ...info, degree: event.target.value })
                    }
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
                    onChange={(event) =>
                      setInfo({ ...info, specialization: event.target.value })
                    }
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
                    onChange={(event) =>
                      setInfo({ ...info, startDate: event.target.value })
                    }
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
                    placeholder="Enter its Completion Date"
                    onChange={(event) =>
                      setInfo({ ...info, completionDate: event.target.value })
                    }
                    name="completion date"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">CGPA</h1>
                  <input
                    type="text"
                    placeholder="Enter Your CGPA"
                    onChange={(event) =>
                      setInfo({ ...info, cgpa: event.target.value })
                    }
                    name="cgpa"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Skills</h1>
                  <input
                    type="text"
                    placeholder="Enter Your Skills"
                    onChange={(event) =>
                      setInfo({ ...info, skills: event.target.value })
                    }
                    name="cgpa"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">About</h1>
                  <textarea
                    type="text"
                    placeholder="Enter About Yourself"
                    onChange={(event) =>
                      setInfo({ ...info, about: event.target.value })
                    }
                    name="about"
                    rows="7"
                    cols="77"
                    className="text-white p-2 border-2 border-blue-500 rounded-lg"
                  ></textarea>
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Password</h1>
                  <input
                    type="password"
                    placeholder="Enter your Password"
                    onChange={(event) =>
                      setInfo({ ...info, password: event.target.value })
                    }
                    name="password"
                    className="h-15 w-150 text-white p-2 border-2 border-blue-500 rounded-lg"
                  />
                </div>

                <div>
                  <h1 className="text-md font-bold text-blue-400">Resume</h1>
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
  );
};

export default Accountdetails;
