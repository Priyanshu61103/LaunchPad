import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";

const socket = io.connect("http://localhost:3201");
const Footer = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profile = useSelector((state) => state.profile.value);
  const [image1, setImage1] = useState();
  const [image2, setImage2] = useState();
  const [image3, setImage3] = useState();
  const [image4, setImage4] = useState();

  useEffect(() => {
    socket.emit("send_elements", { element: "footer" });

    const handleFooterImages = (data) => {
      const blob = new Blob([data.fileData], { type: "image/png" });
      const blobURL = URL.createObjectURL(blob);
      if (data.fileName == "google.png") setImage1(blobURL);
      if (data.fileName == "x_icon.png") setImage2(blobURL);
      if (data.fileName == "instagram.png") setImage3(blobURL);
      if (data.fileName == "facebook-icon.png") setImage4(blobURL);
    };

    socket.on("get_footer_elements", handleFooterImages);

    return () => socket.off("get_footer_elements", handleFooterImages);
  }, []);

  return (
    <div
      className={
        profile
          ? hostSwitch == "on"
            ? button == "on"
              ? "h-135 relative bottom-170 opacity-25 z-10"
              : "h-135 relative bottom-120 opacity-25 z-10"
            : button == "on"
              ? "h-135 relative bottom-110 opacity-25 z-10"
              : "h-135 relative bottom-60 opacity-25 z-10"
          : hostSwitch == "on"
            ? button == "on"
              ? "h-135 relative bottom-110 opacity-25 z-10"
              : "h-135 relative bottom-60 opacity-25 z-10"
            : button == "on"
              ? "h-135 relative bottom-50 opacity-25 z-10"
              : "h-135 opacity-100 z-10"
      }
      style={{ backgroundColor: "rgb(20, 20 , 20)" }}
    >
      <div className="flex gap-x-12">
        <div>
          <img src="../logo.png" alt="" className="h-60 w-60" />
          <p className="text-sm text-gray-300 relative bottom-25 left-23">
            AI-Powered Career Evolution
          </p>
          <p className="text-lg text-gray-300 w-80 relative left-15 bottom-15">
            Unlock your career with personalized upskilling and career guidance.
          </p>
        </div>

        <div className="w-0.5 h-100 bg-gray-300 opacity-25 mt-10"></div>

        <div className="mt-25">
          <h1 className="text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Quick Links
          </h1>
          <ul className="text-gray-300 mt-10">
            <li className="mb-5">1. Home</li>
            <li className="mb-5">2. Jobs</li>
            <li className="mb-5">3. Internships</li>
            <li className="mb-5">4. About</li>
            <li className="mb-5">5. AI Mock Interview</li>
          </ul>
        </div>

        <div className="w-0.5 h-100 bg-gray-300 opacity-25 mt-10"></div>

        <div className="mt-25">
          <h1 className="text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Connect
          </h1>
          <div className="flex gap-x-5 mt-10">
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center">
              <img src={image1} alt="" className="h-8 w-8 rounded-full"/>
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center">
              <img src={image2} alt="" />
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center">
              <img src={image3} alt="" className="h-8 w-8 rounded-full"/>
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center">
              <img src={image4} alt="" className="h-8 w-8 rounded-full"/>
            </button>
          </div>
        </div>

        <div className="w-0.5 h-100 bg-gray-300 opacity-25 mt-10"></div>

        <div className="mt-25">
          <h1 className="text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Contact
          </h1>
          <div className="text-md text-gray-300 mt-10">
            <h1 className="mb-2">Email : LaunchPad123@gmail.com</h1>
            <h1 className="mb-2">Phone No : +91 123456789</h1>
            <h1>Address : 123 Tech Lane , Innovation City</h1>
          </div>
        </div>
      </div>
      <div className="h-0.5 w-full flex justify-center">
        <div className="h-0.5 w-320 rounded-xl bg-blue-500 mt-8"></div>
      </div>
      <div className="text-md text-gray-300 relative top-12 flex justify-around">
        <h1>© 2025 LaunchPad. All Rights Reserved</h1>
        <div className="w-80 flex justify-around">
          <h1>Privacy Policy</h1>
          <h1>Terms of Service</h1>
        </div>
      </div>
    </div>
  );
};

export default Footer;
