import React from "react";

const SignUpBar2 = () => {
  return (
    <div>
      <div className="h-140 w-140 bg-amber-200 rounded-tl-lg">
      <div className="h-40 w-140 flex justify-start relative bottom-30 right-25">
        <img src="../logo.png" alt="" className="h-100 w-fit" />
      </div>
      <div className="h-120 w-150 relative bottom-20">
        <img src="../signup_image.png" alt="" className="h-120" />
      </div>
    </div>

      <div className="h-150 w-140 bg-red-300 rounded-bl-lg">
        <div className="h-130 w-140 relative top-30 right-3">
          <img
            src="../students_signup_image.png"
            alt=""
            className="h-120 w-140"
          />
        </div>
      </div>

      <div className="h-160 w-140 bg-green-300 rounded-bl-lg">
        <div className="h-120 w-165 relative top-40 right-7">
          <img
            src="../student_signup_image_2.png"
            alt=""
            className="h-120 w-145"
          />
        </div>
      </div>
    </div>
  );
};

export default SignUpBar2;
