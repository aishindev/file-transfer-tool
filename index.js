// Express config
const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.static(__dirname + "/public"));
app.use(express.json());

// Network config
const port = 3000;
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
  let filesNames = readFiles();

  res.render("index", {
    filesNames,
  });
});

function readFiles() {
  return fs.readdirSync("files/");
}

// Example /download_image/imagen1
app.get("/download_image/:file_name", (req, res) => {
  let filename = req.params.file_name;
  res.download(path.join(__dirname, `files/${filename}`));
});

app.post("/upload_file", upload.single("file"), (req, res) => {
  res.json({ operationSuccess: true });
});

app.delete("/delete_file", (req, res) => {
  let { file_name } = req.body;

  if(file_name === undefined) return res.json({ operationSuccess: false });
  
  fs.unlink("files/" + file_name, (err) => {
    if (err) console.log(err);
    else {
      console.log("\nDeleted file: " + file_name);
    }
  });

  res.json({ operationSuccess: true });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
