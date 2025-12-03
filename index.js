const express = require('express')
const app = express()
const port = 3000
const path = require('path');
const fs = require("fs")

fs.unlink

// Multer Config
const multer  = require('multer')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "files/")
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
})

const upload = multer({ storage: storage })


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/index.html'))
})

// Example /download_image/imagen1
app.get('/download_image/:file_name', (req, res) => {
  let filename = req.params.file_name;
  console.log(filename)
  res.json({funciona: "si"})
  //res.download(path.join(__dirname, 'imagen.png'))
})

app.post('/upload_image', upload.single('file'), (req, res) => {
  res.json({operationSuccess: true})  
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})