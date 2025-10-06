const express = require("express");

const isAuth = require("../Middleware/authMiddleware");
const { createBlogController, readBlogsController, readMyBlogsController, editMyBlogController } = require("../Controllers/BlogController");

const BlogRouter = express.Router();

// /blog/create-blog
BlogRouter.post("/create-blog",createBlogController);

// /blog/get-blogs
BlogRouter.get("/get-blogs",readBlogsController);

// /blog/get-myblogs
BlogRouter.get("/get-myblogs",readMyBlogsController);

// blog/edit-blog
BlogRouter.post("/edit-blog", editMyBlogController);
module.exports = BlogRouter 