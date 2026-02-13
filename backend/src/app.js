const express = require("express");
const multer = require("multer");
const postModel = require("./models/post.model.js");
const uploadFile = require("./services/storage.service.js");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors()); // - Disable (Comment it) when testing in local

const upload = new multer({ storage: multer.memoryStorage() });

app.get("/posts", async (req, res) => {
  const posts = await postModel.find();

  res.status(200).json({
    message: "Posts fetched successfully",
    posts: posts,
  });
});

app.post("/create-post", upload.single("image"), async (req, res) => {
  const image = req.file.buffer;
  const fileName = req.file.originalname;
  const caption = req.body.caption;

  const response = await uploadFile(image, fileName);

  const post = await postModel.create({
    image: response.url,
    caption: caption,
  });

  res.status(201).json({
    message: "Post created successfully",
    post: post,
  });
});

module.exports = app;
