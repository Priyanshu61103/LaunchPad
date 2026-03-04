import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./Home/Home.jsx";
import Jobs from "./Jobs/Jobs";
import Internships from "./Internships/Internships";
import {store} from "./Redux/Store/store";
import {Provider} from "react-redux";
import Jobs2 from "./Jobs Host/Jobs2";
import Internships2 from "./Internships Host/Internships2";
import Resume from "./Resume/Resume.jsx";
import Interview from "./Interview/Interview.jsx"
import AiSetup from "./Interview/Aisetup.jsx";
import About from "./About/About.jsx";
import ResumeFeedBack from "./Resume/ResumeFeedBack.jsx";
import "react-toastify/dist/ReactToastify.css";
import SignUp from "./Sign Up/SignUp.jsx";
import Protected from "./Protected/Protected.jsx";
import JobDetails from "./Job Details/JobDetails.jsx";
import InternshipDetails from "./Internship Details/InternshipDetails.jsx";
import Response404 from "./404/Response404.jsx";
import AccountType from "./Account Type/AccountType.jsx";
import Accountdetails from "./Account Details/Accountdetails.jsx"
import Otpverification from "./Otp Verification/Otpverification.jsx";
import Editprofile from "./Edit Profile/Editprofile.jsx";
import Profile2 from "./Profile 2/Profile2.jsx";

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Protected><Home /></Protected>}></Route>
          <Route path="/jobpostings" element={<Protected><Jobs /></Protected>}></Route>
          <Route path="/internships" element={<Protected><Internships /></Protected>}></Route>
          <Route path="/signUp" element={<SignUp/>}></Route>
          <Route path="/resume" element={<Protected><Resume /></Protected>}></Route>
          <Route path="/jobhost" element={<Protected><Jobs2 /></Protected>}></Route>
          <Route path="/internshiphost" element={<Protected><Internships2 /></Protected>}></Route>
          <Route path="/aiinterview" element={<Protected><Interview /></Protected>}></Route>
          <Route path="/aisetup" element={<Protected><AiSetup/></Protected>}></Route>
          <Route path="/about" element={<Protected><About/></Protected>}></Route>
          <Route path="/resume-feedback" element={<Protected><ResumeFeedBack/></Protected>}></Route>
          <Route path="/otp-verification" element={<Otpverification/>}></Route>
          <Route path="/job-details" element = {<Protected><JobDetails/></Protected>}></Route>
          <Route path="/internship-details" element = {<Protected><InternshipDetails/></Protected>}></Route>
          <Route path="/account-type" element = {<AccountType/>}></Route>
          <Route path="/account-details" element = {<Accountdetails/>}></Route>
          <Route path="/edit-profile" element={<Editprofile/>}></Route>
          <Route path="/profile-2" element={<Profile2/>}></Route>
          {/* The 404 catch-all route MUST be last */}
          <Route path = "*" element={<Protected><Response404/></Protected>}></Route>
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;
