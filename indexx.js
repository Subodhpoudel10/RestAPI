const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const methodOverride = require('method-override')
const { v4 : uuidv4 } = require("uuid")
uuidv4();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(methodOverride('_method'));

app.get("/",(req, res)=>{
    res.send("Server working")
})

let posts = [
    {
        id: uuidv4(),
        username:"subodhpoudel",
        content:"Everyone love coding when they know how to do",
    },
    {
        id: uuidv4(),
        username:"Subidha",
        content:"Everyone love coding when they know how to do",
    },
    {
        id: uuidv4(),
        username:"dhruba",
        content:"Everyone love coding when they know how to do",
    },
    {
        id: uuidv4(),
        username:"bishnu",
        content:"Everyone love coding when they know how to do",
    },
]

//index route
app.get("/posts", (req, res)=>{
   res.render("index.ejs",{posts})
    
});

//Create & New Route
app.get("/posts/new", (req, res)=>{
    res.render("new.ejs");
});

//Create route
app.post("/posts",(req, res)=>{
    console.log(req.body);
    // res.send("post requesting working")
    let id = uuidv4();
    let {username, content}= req.body;
    posts.push({username, content, id});

    res.redirect("/posts")
});

//Show route seprately
app.get("/posts/:id",(req, res)=>{
    let { id } = req.params;
    let post = posts.find((p)=>id ===(p.id));
    console.log(post);
    res.render("show.ejs", {post})
})

//Patch
app.get("/posts/:id/edit", (req,res)=>{
    let { id } = req.params;
    let post = posts.find((p)=>id ===(p.id));
    res.render("edit.ejs",{post})
})

app.patch("/posts/:id", ( req, res )=>{
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=>id === (p.id));
    post.content = newContent;
    
    res.redirect("/posts")
})

// app.patch("/posts/:id", (req,res)=>{
//     let { id } = req.params;
//     let newContent = req.body.content;
//     let post = posts.find((p)=>id ===(p.id));
//     post.content = newContent;
//     console.log(newContent)
//     res.redirect("/posts")
// });

//Destroy route
app.delete("/posts/:id", (req, res)=>{
    let { id } = req.params;
     posts = posts.filter((p)=>id !== p.id)
    res.redirect("/posts");

})
    

app.listen(port, ()=>{
    console.log("Listening to port:",port)
});