import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Testimonials from "../Testimonials/Testimonials";
import Footer from "../Footer/Footer";
import Filter from "../Filter/Filter";
import { useSelector } from "react-redux";
import { setJobImages , jobImageEmpty} from "../Redux/Slice/jobSlice/jobSlice";
import Host from "../Host/Host";
import Profile from "../Profile/Profile";
import { Link } from "react-router-dom";
import { getAllJobs } from "../services/jobService";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setDetails } from "../Redux/Slice/detailSlice/detailSlice";
import { io } from "socket.io-client";

const socket = io.connect("http://localhost:3201");

const Jobs = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const details = useSelector((state) => state.details.value);
  const button = useSelector((state) => state.button.value);
  const profile = useSelector((state) => state.profile.value);
  const [jobData, setJobData] = useState([]);
  const jobImages = useSelector((state) => state.jobImages.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(jobImageEmpty());
    getJobsList();
    if (jobData.length > 0) {
      socket.emit("send_elements", { element: "jobs", jobData });
      const handleJobImages = (data) => {
        const blob = new Blob([data.fileData], { type: "image/png" });
        const blobURL = URL.createObjectURL(blob);
        dispatch(setJobImages(blobURL));
      } 
      socket.on("get_job_logos", handleJobImages);
        console.log("JOB DATA : ", jobImages);
        return ()=>socket.off("get_job_logos",handleJobImages);
    }
  }, [jobData.length]);

  const getJobsList = async () => {
    let info = await fetch("http://localhost:3200/job-data", {
      credentials: "include",
    });
    info = await info.json();
    if (info.success) {
      setJobData(info.result);
    }
  };

  const saveDetails = (data) => {
    dispatch(setDetails(data));
    navigate("/job-details");
  };

  return (
    <div
      className="h-fit w-full text-white"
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
        <div className="flex gap-10">
          <Filter />
          <div className="w-full">
            <div>
              <div className="flex justify-center mb-2">
                <h1 className="text-4xl text-gray-300 font-semibold">Jobs</h1>
              </div>
              <div className="flex justify-center mb-10">
                <h1 className="text-md text-gray-300">
                  Find jobs that fit your career aspirations.
                </h1>
              </div>
            </div>

            {jobData.length > 0 ? (
              jobData.map((job, index) => (
                <div
                  key={index}
                  className="h-60 w-180 rounded-xl border-2 border-blue-500 p-5 mb-10"
                  style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                >
                  <div className="h-7 w-32 border-2 border-gray-200 rounded-xl flex justify-center items-center gap-1 px-2">
                    <img
                      src="../target_icon.png"
                      alt=""
                      className="h-4 w-4 object-contain flex-shrink-0"
                    />
                    <h1 className="text-xs text-blue-400 whitespace-nowrap">
                      Actively Hiring
                    </h1>
                  </div>
                  <div className="w-160 h-20 flex mt-1 flex-row justify-between items-center">
                    <div>
                      <h1 className="text-xl font-semibold text-gray-300 mt-4">
                        {job.title}
                      </h1>
                      <h2 className="text-sm text-gray-300 mt-1">
                        {job.company}
                      </h2>
                    </div>
                    <div className="h-fit w-30 mb-10">
                      <img
                        src={jobImages[index] ? jobImages[index].payload : "#"}
                        alt=""
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="w-170 flex justify-center my-1">
                    <div className="h-0.5 w-170 bg-gray-200 rounded-xl opacity-20"></div>
                  </div>
                  <div className="w-160 h-20 flex mt-1 flex-row justify-between items-center">
                    <div>
                      <div className="flex gap-2 mt-5">
                        <img
                          src="../location_image.png"
                          alt=""
                          className="h-4 w-4"
                        />
                        <p className="text-xs text-gray-300">{job.location}</p>
                      </div>

                      <div className="flex justify-between mt-2">
                        <div className="flex gap-2">
                          <img
                            src="../date_posted_icon.png"
                            alt=""
                            className="h-4 w-4"
                            style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                          />
                          <p className="text-xs text-gray-300">
                            Posted 1 week ago
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <button
                        className="h-8 w-30 bg-blue-500 text-black text-sm font-semibold rounded-xl"
                        onClick={() => saveDetails(job)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400">No Jobs Available</p>
            )}
          </div>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Jobs;
