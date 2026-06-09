const express = require('express');  // import the Express framework
const app = express();  // server instance create kr rhe h

app.use(express.json()); // Parse JSON bodies (middleware)

const notes=[]



app.post('/notes',(req,res)=>{  //api to post data
    console.log(req.body)
    notes.push(req.body)
    res.status(201).json({

        message:"Note created successfully"
    })
})

app.get('/notes',(req,res)=>{ //api to get data (yaha pr api name same hai (/notes) lekin methood is different(get))
    res.status(200).json({
        message:"notes fetched successfully",
        notes:notes
    })
})
/*delete me notes is static but index is dynamic which can be changed 
so this dynamic part is called params
and we use " : " this before params so express will get to know that this is params 
*/
app.delete('/notes/:index',(req,res)=>{

    const index=req.params.index /* access index  */

    delete notes[index]  //better is to use splice bcs it shows null rather than complete remove

    res.status(200).json({
        message:"note deleted successfully"
    })


})


/*  update data */

app.patch("/notes/:index",(req,res)=>{
    const index=req.params.index
    const description=req.body.description

    notes[index].description=description;

    res.status(200).json({
        message:"Updated successfully!"
    })

})

module.exports=app //abh app dusre module ke lie bhi available hai
