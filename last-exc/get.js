import express from 'express';

const app  = express();
const PORT = 3000;

app.get("/users/",(req,res)=> {

    // res.send('welcome')

    const age=req.query.age
    const city= req.query.city

    res.send(`Age demandé : ${age}, Ville demandé : ${city}`)

})


app.get("/users/:id",(req,res)=> {

    const id = parseInt(req.params.id);

    if(isNaN(id)){
        return res.send("not a number")
    }

    res.send(`J'ai recu id :${id}`);
    
})
