//General : ajouter un utilisateur/post via post
app.post("/:entry", async (req, res) => {

    try {
        const entryP = req.params.entry;
        const data = req.body;

        if (!data) {

            return res.status(400).json(
                {
                    "erreur": `Vos données sont invalides`,
                    "Vos données": data
                }
            )

        }

        await addIt(data, entryP)
        const table = await readEntry(entryP)
        res.status(201).json({
            "message": `Voici la liste des ${entryP}`,
            "nouveau ": table
        })


    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur interne",
            erreur: err.message
        })
    }

})

//General : Afficher la liste users/posts
app.get("/:entry", async (req, res) => {

    try {
        const entry = req.params.entry;
        const table = await readEntry(entry)
        res.status(200).json({
            "message": `Voici la liste des ${entry}`,
            "posts": table
        });
    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur interne",
            erreur: err.message
        })
    }

})


//General : Recuperer un post/user via son Id
app.get("/:entry/:id",checkId, async (req, res) => {

    try {
        const id=req.id;
        // const id = parseInt(req.params.id);
        const entry = req.params.entry;

        // if (isNaN(id)) {
        //     return res.status(404).send("not a number")
        // }

        const objJson = await readEntry(entry);

        const indexObj = objJson.findIndex(obj => obj.id == id);


        if (indexObj == -1) {
            return res.status(404).json({
                message: "Donnée demandée n'éxiste pas",

            })
        }

        const path = filePath(entry)
        const donnee = objJson[indexObj]; // deuxieme facon 

        res.status(200).json({
            "message": `Voici l'utilisateur avec id ${id}`,
            "donnée": donnee
        })

    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur interne",
            erreur: err.message
        })
    }

})


//General : Modifier un utilisateur/post via son id + obj passé par body 
app.put('/:entry/:id', async (req, res) => {

    try {

        const idToUpdate = parseInt(req.params.id);
        const entry = req.params.entry;
        const donnee = req.body;

    

        if (isNaN(idToUpdate)) {
            return res.status(404).json({
                message: "l'id doit etre un chiffre"
            })
        }
        const objJson = await readEntry(entry);

        const indexObj = objJson.findIndex(obj => obj.id == idToUpdate);

        if (indexObj == -1) {
            return res.status(400).json({
                message: "donnée n'existe pas",

            })
        }

        const path = filePath(entry)
        objJson[indexObj] = donnee; // deuxieme facon 
        await fs.writeFile(path, JSON.stringify(objJson, null, 2))


        res.status(200).json({
            "message": "modifié",
            "donnée": donnee,
            "Toutes les données": objJson
        })

    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur interne",
            erreur: err.message
        })
    }


})



//General : delete a user/post by son id
app.delete('/:entry/:id', async (req, res) => {

    try {

        const idToDelete = parseInt(req.params.id);
        const entry = req.params.entry;

        if (isNaN(idToDelete)) {
            return res.status(404).json({
                message: "L'id doit etre un chiffre"
            })
        }

        const objJson = await readEntry(entry);

        const indexObj = objJson.findIndex(obj => obj.id == idToDelete);

        if (indexObj == -1) {
            return res.status(404).json({
                message: "ID n'existe pas",

            })
        }

        const newObjJson = objJson.filter(ob => ob.id !== idToDelete);

        //re-write it to file
        const path = filePath(entry)
        await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

        res.status(204).json({
            message: `les données avec id ${idToDelete} est bien supprimé`
        });

    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur interne",
            erreur: err.message
        })
    }

})
