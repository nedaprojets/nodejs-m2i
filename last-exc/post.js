app.post("/users",(req,res) => {


    // const data=req.body;
    // res.json(data[0]) // json vs send
   
    const {name , familyName , age }=req.body;
    res.json({
        "message":"Voici les donnees de utilisateur",
        "newUser" : name
    })


})



app.post("/users",(req,res) => {


    // const data=req.body;
    // res.json(data[0]) // json vs send
   
    const {name , familyName , age }=req.body;
    // res.json({
    //     "message":"Voici les donnees de utilisateur",
    //     "name" : name,
    //     "family name" : familyName
    // })
    cl(typeof(name))
    res.send("Voici les donnees de utilisateur \n"+
        "name :" + name+
        +" family name " + familyName )
})