const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const {v4: uuidv4} = require("uuid")
//requiring method-overide for a delete and patch method.
const methodOverride = require("method-override");

//for parse the data which was come from the Frontend to json.
app.use(express.urlencoded({extended: true}));
app.use(express.json());

//for using the patch and delete method
app.use(methodOverride('_method'));

//for using of Templating ejs and view engine as a ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))

//using the Style css through the express and give batch directly to public
app.use(express.static(path.join(__dirname,"public")));


//creating the random database
let posts = [
{
    id: uuidv4(),
    username: "subodh",
    content: "I love coding and learning new things"
},
{
    id: uuidv4(),
    username: "Subidha",
    content: "I love reading and making best graphic"
},
{
    id: uuidv4(),
    username: "Bishnu",
    content: "I love making women beautyness and being a human being"
},
];

//Rendering the page of posts to browser.
app.get("/posts", (req, res)=>{   
    res.render("index.ejs",{posts})

});

//Rendering the page to create new content.
app.get("/posts/new", (req, res)=>{
    // const{username, content} = req.body;
    res.render("new.ejs")
});

//Get data from user and show on Home page
app.post("/posts", (req, res)=>{
    let{username, content} = req.body;
    let id= uuidv4();
    posts.push({id, username, content})
    // console.log(req.body)
    // res.send("Post request working");
    res.redirect("/posts")
});

//Show user saperate data to users.Individual.
app.get("/posts/:id", (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id===p.id)
    // console.log(id);
    console.log(post)
    res.render("show.ejs",{post})
});

//update the recently data to change the content.
app.patch("/posts/:id",(req, res)=>{
    let { id }= req.params;
    let newContent =  req.body.content;
    let post = posts.find((p)=> id === p.id);
    post.content = newContent;
    console.log(post);

    res.redirect("/posts");
});

//rendering the edit page for update data
app.get("/posts/:id/edit",(req,res)=>{
     let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("edit.ejs",{post});

})

//Delete the data from database.
app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    posts =posts.filter((p)=>id !== p.id);
    // res.send("Post Deletes")
    res.redirect("/posts")
})

//listening the port for a 8080.
app.listen(port,()=>{
    console.log(`Listening to port: ${port}`);
})