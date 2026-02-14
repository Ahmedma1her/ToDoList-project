require ("dotenv").config();

const express=require ("express")

const app=express();

const port=process.env.PORT

//getting the tasks schema
const Task= require("./models/Tasks")

//for using json
app.use((express.json()))



// connecting database
const mongoose = require ("mongoose")


async function db_connection(){
try {
    await mongoose.connect(process.env.Db_URL)
    console.log("connected db successfully");
    
} catch (error) {
    console.log("error in db connection ");
    
}
}
    db_connection();


app.post("/api/tasks",async(req,res)=>{
    try {
        
        const task = (await Task.create(req.body));
        res.status(200).json({
            request: 200,
            msg: task,
            status: "task created",
        })

        }

     catch (error) {
        res.status(400).json({
            status: "creation failed "
        })
    }

})


app.get("/api/tasks", async(req,res)=>{
    try {
        const task=await Task.find(req.body);
        res.status(200).json({
            request: 200,
            msg: task,
            status: "all tasks retrieved "
        })
    } catch (error) {
         res.status(400).json({
            status: "return failed "
        })
    }
})

















//server listening to requests
    app.listen(port,()=>
    console.log(`server running on port ${port}`)
    )



