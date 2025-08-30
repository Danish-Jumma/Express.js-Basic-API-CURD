const express = require("express");
const app = express();

// to read json request body
app.use(express.json());

// users list
let users = [
    {
        id : 1,
        name : "Danish",
        email : "danish123@gmail.com"
    },
    {
        id : 2,
        name : "Jagdesh",
        email : "jagdesh23@gmail.com"
    }
];

//************** * create ******************
app.post("/users", (req,res)=>{
    // creating new user
    const newUser = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email
    };
    // adding new user to users list
    users.push(newUser);
    res.json(newUser);
})

//************** * read ******************
app.get("/users", (req,res)=>{
    res.json(users)
})


//************** * update ******************
app.put("/users/:id", (req,res)=>{
    const id = parseInt(req.params.id);
    const user = users.find(u=> u.id == id);
    
    if(!user) return res.status(404).json({mesaage : "User not found"});
    user.name = req.body.name;
    user.email = req.body.email;
    
    res.json(user);
    
})


//************** * delete ******************
app.delete("/users/:id", (req,res)=>{
   const id = req.params.id;
   const userIndex = users.findIndex(u => u.id == id);

   if(userIndex === -1){
    res.json({
        mesaage: "User not found",
    });
   }

   const deletedUser = users.splice(userIndex,1);
   console.log(deletedUser)
   res.json({
    message: "User deleted",
    user : deletedUser[0]
   })
})




app.listen(3000, ()=>{
    console.log(`Server runnning at port 3000`);
})