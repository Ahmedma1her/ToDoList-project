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


const taskroutes=require("./routes/taskroutes")

app.use("/api/tasks", taskroutes)














//server listening to requests
    app.listen(port,()=>
    console.log(`server running on port ${port}`)
    )



