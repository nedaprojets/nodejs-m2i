//afichage d'un text simple entree du site
app.get("/", (req, res) => {
    res.send("Bienvenue sur ClassConnect")
})


//ajouter un utilisateur via post
app.post("/users", async (req, res) => {

    const data = req.body;
    await addIt(data, 'users')
    const table = await readEntry('users')
    res.json({
        "message": "Voici les donnees de utilisateur",
        "newUser": table
    })

})

//ajouter un post via post
app.post("/posts", async (req, res) => {

    const data = req.body;
    await addIt(data, 'posts')
    const table = await readEntry('posts')
    res.json({
        "message": "Voici les donnees des posts",
        "newUser": table
    })

})
//Afficher utilisateur via Get 
app.get("/users", async (req, res) => {

    const table = await readEntry('users')
    res.json({
        "message": "Voici la liste des utilisateurs",
        "users": table
    })
})


//Afficher liste posts via Get 
app.get("/posts", async (req, res) => {
    
    const table = await readEntry('posts')
    res.json({
        "message": "Voici la liste des posts",
        "posts": table
    })
})

//Recuperer un utilisateur via son Id
app.get("/users/:id", async (req, res) => {

    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.send("not a number")
    }

    const objJson = await readEntry('users');

    const indexObj = objJson.findIndex(obj => obj.id == id);


    if (indexObj == -1) {
        return res.json({
            message: "user n'existe pas",

        })
    }

    const path = filePath('users')
    const user = objJson[indexObj]; // deuxieme facon 

    res.json({
        "message": `Voici l'utilisateur avec id ${id}`,
        "user": user
    })

})

//Recuperer un poste via son Id

app.get("/posts/:id", async (req, res) => {

    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.send("not a number")
    }

    const objJson = await readEntry('posts');

    const indexObj = objJson.findIndex(obj => obj.id == id);

    if (indexObj == -1) {
        return res.json({
            message: "post n'existe pas",

        })
    }

    const path = filePath('posts')
    const user = objJson[indexObj]; // deuxieme facon 

    res.json({
        "message": `Voici l'utilisateur avec id ${id}`,
        "user": user
    })


})


//Modifier un utilisateur via son id + obj passé par body 
app.put('/users/:id', async (req, res) => {

    const idToUpdate = parseInt(req.params.id);
    const user = req.body;

    if (isNaN(idToUpdate)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    const objJson = await readEntry('users');

    const indexObj = objJson.findIndex(obj => obj.id == idToUpdate);

    if (indexObj == -1) {
        return res.json({
            message: "post n'existe pas",

        })
    }


    const path = filePath('users')
    objJson[indexObj] = user; // deuxieme facon 
    await fs.writeFile(path, JSON.stringify(objJson, null, 2))


    res.json({
        message: "modifié",
        user: user,
        users: objJson
    })
})


//Modifier un poste via son id + obj passé par body 
app.put('/posts/:id', async (req, res) => {

    const idToUpdate = parseInt(req.params.id);
    const post = req.body;

    if (isNaN(idToUpdate)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    const objJson = await readEntry('posts');

    const indexObj = objJson.findIndex(obj => obj.id == idToUpdate);

    if (indexObj == -1) {
        return res.json({
            message: "post n'existe pas",

        })
    }


    const path = filePath('posts')
    objJson[indexObj] = post; // deuxieme facon 
    await fs.writeFile(path, JSON.stringify(objJson, null, 2))


    res.json({
        message: "modifié",
        post: post,
        posts: objJson
    })
})

//delete a user by son id
app.delete('/users/:id', async (req, res) => {


    const idToDelete = parseInt(req.params.id);
    

    if (isNaN(idToDelete)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }

    const objJson = await readEntry('users');

    const newObjJson = objJson.filter(ob => ob.id !== idToDelete);
 
    //re-write it to file
    const path = filePath('users')
    await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

    res.json({
        message: `L'utilisateur avec id ${idToDelete} est bien supprimé`
    });

})

//delete a post by son id
app.delete('/posts/:id', async (req, res) => {


    const idToDelete = parseInt(req.params.id);

    if (isNaN(idToDelete)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }

    const objJson = await readEntry('posts');

    const newObjJson = objJson.filter(ob => ob.id !== idToDelete);
 
    //re-write it to file
    const path = filePath('posts')
    await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

    res.json({
        message: `L'utilisateur avec id ${idToDelete} est bien supprimé`
    });



})
