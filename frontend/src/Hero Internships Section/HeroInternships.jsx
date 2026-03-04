import React from "react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setDetails } from "../Redux/Slice/detailSlice/detailSlice";
import { useNavigate } from "react-router-dom";
import { setInternshipImages,internshipImageEmpty } from "../Redux/Slice/internshipSlice/internshipSlice";
import { io } from "socket.io-client";

const socket = io.connect("http://localhost:3201");
const HeroInternships = () => {
  const [internshipData, setinternshipData] = useState([]);
  const [counter, setCounter] = useState(0);
  const details = useSelector((state) => state.details.value);
  const internshipImages = useSelector((state)=>state.internshipImages.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    getAllInternships();
    if (internshipData.length > 0) {
      dispatch(internshipImageEmpty());
      socket.emit("send_elements", { element: "internships", internshipData });

      const handleInternshipImages = (data) => {
        const blob = new Blob([data.fileData], { type: "image/png" });
        const blobURL = URL.createObjectURL(blob);
        dispatch(setInternshipImages(blobURL));
      };

      socket.on("get_internships_logos", handleInternshipImages);
      console.log("Internship Images : ", internshipImages);
      return () => socket.off("get_internships_logos", handleInternshipImages);
    }
  }, [internshipData.length]);
  const getAllInternships = async () => {
    let info = await fetch("http://localhost:3200/internship-data", {
      credentials: "include",
    });
    info = await info.json();
    if (info.success) {
      setinternshipData(info.result);
    }
  };

  const saveDetails = (item) => {
    dispatch(setDetails(item));
    navigate("/internship-details");
  };

  const lessValueAdjuster = () => {
    if (counter > 0) setCounter(counter - 1);
    console.log(counter);
  };

  const moreValueAdjuster = () => {
    if (counter < internshipData.length - 4) setCounter(counter + 1);
    console.log(counter);
  };

  return (
    <div>
      <h1 className="text-4xl font-semibold mt-10 mb-2 ml-15 text-gray-300">
        Internships
      </h1>
      <p className="text-sm text-gray-300 ml-15 mb-10">
        Find internships that fit your career aspirations.
      </p>
      <div>
        <div className="w-325 mx-5 flex justify-between">
          <div className="h-60 flex items-center">
            <img
              src="../less_than_icon.png"
              alt=""
              className="h-5 w-5"
              onClick={lessValueAdjuster}
            />
          </div>
          <div className="flex gap-x-2 ml-5">
            {internshipData.length > 0 ? (
              internshipData.map((item, index) =>
                index >= Math.abs(counter) && index < Math.abs(counter + 4) ? (
                  <div key={item._id}>
                    <div
                      className={
                        Math.abs(counter) <= index
                          ? "h-fit w-75 rounded-xl border-2 border-blue-500 p-5"
                          : "hidden"
                      }
                      style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                    >
                      <div className="h-fit w-fit p-1 border-2 border-gray-300 rounded-full flex justify-center items-center">
                        <img
                          src="../target_icon.png"
                          alt=""
                          className="h-7 w-7"
                        />
                        <h1 className="text-xs text-blue-400">
                          Actively Hiring
                        </h1>
                      </div>
                      <div className="w-70 h-20 flex mt-1">
                        <div>
                          <h1 className="w-40 text-md font-semibold text-gray-300 mt-4">
                            {item.title}
                          </h1>
                          <h2 className="text-sm text-gray-300 mt-1">
                            {item.company}
                          </h2>
                        </div>
                        <div className="h-19 w-25 flex justify-end items-center mr-10">
                          <img src={internshipImages[index] ? internshipImages[index].payload : "#"} alt="" className="h-15 w-15" />
                        </div>
                      </div>

                      <div className="w-65 flex justify-center my-1">
                        <div className="h-0.5 w-65 bg-gray-200 rounded-xl opacity-20"></div>
                      </div>

                      <div className="flex gap-2 mt-5">
                        <img
                          src="../location_image.png"
                          alt=""
                          className="h-4 w-4"
                        />
                        <p className="text-xs text-gray-300">{item.location}</p>
                      </div>

                      <div className="w-65 flex justify-between mt-2 ">
                        <div className="flex gap-2">
                          <img
                            src="../date_posted_icon.png"
                            alt=""
                            className="h-4 w-4"
                            style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                          />
                          <p className="text-xs text-gray-300">
                            Apply By : {item.applyBy}
                          </p>
                        </div>
                        <div>
                          <button
                            onClick={() => saveDetails(item)}
                            className="h-8 w-25 bg-blue-500 text-black text-sm font-semibold rounded-xl relative bottom-2"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null,
              )
            ) : (
              <div>
                <p>No Internships Available</p>
              </div>
            )}
          </div>

          <div className="h-60 flex items-center">
            <img
              src="../more_than_icon.png"
              alt=""
              className="h-6 w-6"
              onClick={moreValueAdjuster}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroInternships;
