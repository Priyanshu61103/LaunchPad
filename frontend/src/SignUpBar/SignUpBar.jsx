import React from "react";

const SignUpBar = () => {
  return (
    <div className="h-140 w-120 bg-amber-200 rounded-tl-lg">
      <div className="h-40 w-120 flex justify-start relative bottom-30 right-25">
        <img src="../logo.png" alt="" className="h-100 w-fit" />
      </div>
      <div className="h-110 w-140 relative bottom-10 right-5">
        <img src="../signup_image.png" alt="" className="h-110" />
      </div>
    </div>
  );
};

export default SignUpBar;
