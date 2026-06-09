//server ko start krna

const app = require('./app');  //exported file ko recieve kro

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})