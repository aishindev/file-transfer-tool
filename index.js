// General config
require('dotenv').config({quiet: true})

// Express config
const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.static(__dirname + "/public"));
app.use(express.json());

// Network config
let host = process.env.PRIVATE_IP;
const port = process.env.PORT;
const path = require("path");

// External package
const fs = require("fs");

// Multer Config
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "files/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

app.get("/", (req, res) => {
  res.render("index", {
    filesNames: readFilesNames(),
  });
});

function readFilesNames() {
  return fs.readdirSync("files/");
}

app.get("/download_image/:file_name", (req, res) => {
  let filename = req.params.file_name;
  console.log("File Downloaded: " + filename);
  res.download(path.join(__dirname, `files/${filename}`));
});

app.post("/upload_file", upload.single("file"), (req, res) => {
  if(req.file === undefined) return res.json({ operationSuccess: false });
  console.log(req.file.originalname);
  res.json({ operationSuccess: true });
});

app.delete("/delete_file", (req, res) => {
  let { file_name } = req.body;
  
  fs.unlink("files/" + file_name, (err) => {
    if (err) { 
      console.log("The user try: " + file_name);
      switch(err.errno){
        case -21: console.log("Error, file name not provided");
        break;
        case -2: console.log("Error, File dont exist");
        break;
        default: console.log(err)
      }; 
      return res.json({ operationSuccess: false })
    }
    else { console.log("Deleted file: " + file_name); res.json({ operationSuccess: true })}
  });
});

app.listen(port, host, () => {
  console.log(`App working at the url: ${host}:${port}`);
});
