import express from "express";
import bodyParser from "body-parser";
import { title } from "node:process";
const app = express();
const port = 3000;


app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));


let posts = [];
let currentId = 1;
app.get("/", (req, res) => {
res.render("index.ejs", {post : posts} );
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.post("/create", (req, res) => {
    const newPost = {
    id: currentId++,   
    title: req.body["post-title"],
    content: req.body["post-content"]
};
posts.push(newPost);
res.redirect("/");
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.get("/edit/:id", (req, res) => {
console.log("PARAM ID:", req.params.id);
  console.log("POSTS:", posts);

  const post = posts.find(p => p.id == req.params.id);
  console.log("FOUND POST:", post);
    res.render("edit.ejs", {post : post});
});

app.post("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    post.title = req.body["post-title"];
    post.content = req.body["post-content"];
    res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect("/");
});


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
