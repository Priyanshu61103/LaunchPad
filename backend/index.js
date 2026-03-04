import express from "express";
import dbConnection from "./dbconfig.js";
import path from "path";
import nodemailer from "nodemailer";
import cors from "cors";
import jwt from "jsonwebtoken";
import session from "express-session";
import cookieParser from "cookie-parser";
import multer from "multer";
import { ObjectId } from "mongodb";
import { Server } from "socket.io";
import http from "http";
import fs from "fs";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    method: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("send_elements", async (data) => {
    console.log("SOCKET DATA:", data);
    if (data.element == "navbar") {
      let element = [
        "ailogo.png",
        "logo.png",
        "plus-icon.png",
        "profile_icon_2.png",
        "profile_icon_3.png",
        "profile-logo.png",
      ];
      for (let index = 0; index < element.length; index++) {
         let absPath = path.resolve("uploads/navbar");
         const imgFile = fs.readFileSync(absPath+"/"+element[index]);
         socket.emit("get_elements", { imgFile , fileName : element[index]});
      }
    }

    if(data.element == "hero"){
       let element = ["hero_image.png","ai_mock_interview_image.png","resume-analysis.png"];
       for(let i = 0 ; i < element.length ; i++){
          let absPath = path.resolve(`uploads/hero/${element[i]}`);
          const fileData = fs.readFileSync(absPath);
          socket.emit("get_hero_elements",{fileData,fileName:element[i]});
       }
    }

    if(data.element == "testimonials"){
       let element = ["profile_icon_1.png","profile_icon_2.png","profile_icon_3.png","profile_icon_4.png","profile_icon_5.png"];
       for(let i = 0 ; i < element.length ; i++){
          const absPath = path.resolve(`uploads/testimonials/${element[i]}`);
          const fileData = fs.readFileSync(absPath);
          socket.emit("get_testimonials_elements",{fileData,fileName:element[i]});
       }
    }

    if(data.element == "footer"){
       const element = ["google.png","x_icon.png","instagram.png","facebook-icon.png"];
       for(let i = 0 ; i < element.length ; i++){
          const absPath = path.resolve(`uploads/footer/${element[i]}`);
          const fileData = fs.readFileSync(absPath);
          socket.emit("get_footer_elements",{fileData,fileName:element[i]});
       }   
    }
    
    if(data.element == "jobs"){
      const obj = data.jobData;
      obj.length > 0 && obj.map((item)=>{
         const fileData = fs.readFileSync(item.file);
         socket.emit("get_job_logos",{fileData});
      })
    }

    if(data.element == "internships"){
      const obj = data.internshipData;
      obj.length > 0 && obj.map((item)=>{
        const fileData = fs.readFileSync(item.file);
        socket.emit("get_internships_logos",{fileData});
      }) 
    }
  });
});
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(
  session({
    secret: "apple",
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.static("Navbar"));
const resumeStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    // cb(error,dest location)
    return cb(null, "uploads/resume/");
  },
  filename: function (req, file, cb) {
    // cb(error,file name)
    return cb(null, file.originalname);
  },
});

const jobStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    return cb(null, "uploads/logo/job");
  },
  filename: (req, file, cb) => {
    return cb(null, file.originalname);
  },
});

const internshipStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    return cb(null, "uploads/logo/internships/");
  },
  filename: (req, file, cb) => {
    return cb(null, file.originalname);
  },
});

const resumeUpload = multer({ storage: resumeStorage });
const jobUpload = multer({ storage: jobStorage });
const internshipUpload = multer({ storage: internshipStorage });
const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "",
    pass: "",
  },
});

app.get("/job-data", verifyJsonWebToken, async (req, resp) => {
  const db = await dbConnection();
  const collection = db.collection("job-data");
  const result = await collection.find().toArray();
  if (result) {
    resp.send({ message: "Data Fetched", success: true, result });
  } else {
    resp.send({ message: "Data Not Fetched", success: false });
  }
});

app.get("/internship-data", verifyJsonWebToken, async (req, resp) => {
  const db = await dbConnection();
  const collection = db.collection("internship-data");
  const result = await collection.find().toArray();
  if (result) {
    resp.send({ message: "Data Fetched", success: true, result });
  } else {
    resp.send({ message: "Data Not Fetched", success: false });
  }
});

app.post(
  "/job-post-data",
  verifyJsonWebToken,
  jobUpload.single("companyLogo"),
  async (req, resp) => {
    const data = req.body;
    const file = req.file;
    data["file"] = file.path;
    const db = await dbConnection();
    const collection = db.collection("job-data");
    const result = await collection.insertOne(data);
    if (result) {
      resp.send({ message: "Data Inserted", success: true, result });
    } else {
      resp.send({ message: "Data Not Inserted", success: false });
    }
  },
);

app.post(
  "/internship-post-data",
  verifyJsonWebToken,
  internshipUpload.single("companyImg"),
  async (req, resp) => {
    const data = req.body;
    const file = req.file;
    data["file"] = file.path;
    const db = await dbConnection();
    const collection = db.collection("internship-data");
    const result = await collection.insertOne(data);
    if (result) {
      resp.send({ message: "Data Inserted", success: true, result });
    } else {
      resp.send({ message: "Data Not Inserted", success: false });
    }
  },
);

app.post("/email-send", (req, resp) => {
  const otp = Math.floor(Math.random() * 1000000);

  const emailId = req.body.email;
  const mailOptions = {
    from: "",
    to: emailId,
    subject: "OTP Verification by Team LaunchPad",
    text: `The Otp to Verify your Email ID is ${otp}.`,
  };

  transport.sendMail(mailOptions, (error, info) => {
    if (error) {
      resp.send({ message: "Mail Not Sent", success: false });
      return;
    }
    req.session.otp = otp;
    req.session.email = emailId;
    console.log(req.session);
    resp.send({ message: "Mail Sent", success: true });
  });
});

app.get("/otp-verification", (req, resp) => {
  const otp = req.session.otp;
  const email = req.session.email;
  console.log(req.session);
  if (otp) {
    resp.send({ message: "Otp Sent", success: true, otp, email });
    return;
  }
  resp.send({ message: "Otp Not Sent", success: false });
});

app.post("/check-user", async (req, resp) => {
  const email = req.body.email;
  console.log(req.body);
  const db = await dbConnection();
  const collection = db.collection("login");
  const result = await collection.findOne({ email });
  console.log(result);
  if (result) {
    jwt.sign(result, "apple", { expiresIn: "10d" }, (error, token) => {
      console.log("Token Created Successfully");
      resp.send({
        message: "User Already Exists",
        success: true,
        result,
        token,
      });
    });
  } else {
    resp.send({ message: "New User", success: false });
  }
});

app.post(
  "/account-creation",
  resumeUpload.single("resume"),
  async (req, resp) => {
    const db = await dbConnection();
    const collection = db.collection("login");
    const data = req.body;
    const file = req.file;
    let userName = "@";
    for (let i = 0; i < data.name.length; i++) {
      if (i < data.name.length && userName.length < 5) {
        userName += data.name[i];
      } else {
        while (i < data.name.length && data.name[i] != " ") i++;
        i++;
        while (i < data.name.length && userName.length < 9) {
          userName += data.name[i];
          i++;
        }
        break;
      }
    }

    for (let i = data.startDate.length - 2; i < data.startDate.length; i++) {
      userName += data.startDate[i];
    }

    for (
      let i = data.completionDate.length - 2;
      i < data.completionDate.length;
      i++
    ) {
      userName += data.completionDate[i];
    }

    userName = userName.toLowerCase();
    console.log("userName : ", userName);
    console.log("data : ", data);
    console.log("resume : ", file);
    if (file);
    data["file"] = file.path;
    data["userName"] = userName;
    const result = await collection.insertOne(data);
    if (result) {
      jwt.sign(req.body, "apple", { expiresIn: "10d" }, (error, token) => {
        resp.send({ message: "User Account Created", success: true, token });
      });
    } else {
      resp.send({ message: "Error! Account Not Created", success: false });
    }
  },
);

app.get("/get-user-data/:email", verifyJsonWebToken, async (req, resp) => {
  const email = req.params.email;
  const db = await dbConnection();
  const collection = db.collection("login");
  const result = await collection.findOne({ email });
  console.log(result);
  if (result) {
    resp.send({ message: "Data Fetched", success: true, result });
  } else {
    resp.send({ message: "Data Not Fetched", success: false });
  }
});

app.post("/get-resume-file", verifyJsonWebToken, async (req, resp) => {
  const file = req.body;
  console.log(`file : ${file}`);
  const absPath = path.resolve(file);
  resp.sendFile(absPath);
});

app.get("/populate-data/:email", verifyJsonWebToken, async (req, resp) => {
  const email = req.params.email;
  const db = await dbConnection();
  const collection = db.collection("login");
  const result = await collection.findOne({ email });
  if (result) {
    resp.send({ message: "Data Fetched", success: true, result });
  } else {
    resp.send({ message: "Data Not Fetched", success: false });
  }
});

app.post(
  "/update-data",
  verifyJsonWebToken,
  resumeUpload.single("resume"),
  async (req, resp) => {
    const data = req.body;
    const file = req.file;
    console.log(file);
    let userName = "@";
    for (let i = 0; i < data.name.length; i++) {
      if (i < data.name.length && userName.length < 5) {
        userName += data.name[i];
      } else {
        while (i < data.name.length && data.name[i] != " ") i++;
        i++;
        while (i < data.name.length && userName.length < 9) {
          userName += data.name[i];
          i++;
        }
        break;
      }
    }

    for (let i = data.startDate.length - 2; i < data.startDate.length; i++) {
      userName += data.startDate[i];
    }

    for (
      let i = data.completionDate.length - 2;
      i < data.completionDate.length;
      i++
    ) {
      userName += data.completionDate[i];
    }

    userName = userName.toLowerCase();
    data["userName"] = userName;
    data["file"] = file.path;
    console.log(data._id);
    const db = await dbConnection();
    const collection = db.collection("login");
    const result1 = await collection.deleteOne({ _id: data._id });
    console.log(result1);
    if (result1.deletedCount) {
      const result2 = await collection.insertOne(data);
      if (result2) {
        resp.send({ message: "Data Updated", success: true, result: result2 });
      } else {
        resp.send({ message: "Data Not Updated", success: false });
      }
    } else {
      resp.send({ message: "Data Not Updated", success: false });
    }
  },
);

function verifyJsonWebToken(req, resp, next) {
  // console.log("Cookie Parser : ",req.cookies);
  const token = req.cookies.token;
  jwt.verify(token, "apple", { expiresIn: "10d" }, (error, data) => {
    if (error) {
      return resp.send({ message: "Token Not Verified", success: false });
    }
    console.log("Token Verified Successfully");
    next();
  });
}

server.listen(3201);
app.listen(3200);
