// CRUD OPERATION 1.Get 2.Post 3.PUT/PATCH(update data partially) 4.DELETE
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const methodOverride = require("method-override");
app.use(express.urlencoded({ extended: true })); // this is used for the converting the incoming data into readbale format
const { v4: uuidv4 } = require("uuid");

app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // setting our path for the incoming ejs file
app.use(express.static(path.join(__dirname, "public"))); // setting our path for the static file like style.css script.js etc

let posts = [
  {
    id: uuidv4(),
    username: "AttaurRahman",
    content: "Hello World, I am from Pakistan",
  },
  {
    id: uuidv4(),
    username: "Hanif",
    content: "Hello Cybers Team, I am a future cyber expert",
  },
  {
    id: uuidv4(),
    username: "Kashif",
    content: "Hello Traders, Today the market is so volatile.",
  },
];

// 1.index --> To Show all the posts
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts }); // we are sending our arrays
});

// 2.Create -->
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4(); // we are creating this cause it is not present in the req.body while creating new post
  posts.push({ id, username, content });
  res.redirect("/posts");
});

// 3.Show route -->
app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id); // the id we got we will find that id in the posts array and then we will findout our post then we will pass it to show.ejs

  res.render("show.ejs", { post });
});

// 4.Update Route -->
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content; // this is the content that send from the form side textarea where we give a name=content
  let post = posts.find((p) => id === p.id);
  post.content = newContent;
  res.redirect("/posts");
});
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});

// 5.Destory route --->
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

app.get("/", (req, res) => {
  res.send("request is recieved");
});
app.listen(port, () => {
  console.log("listening to port : 8080");
});
