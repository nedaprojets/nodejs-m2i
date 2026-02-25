import express from 'express';
import fs from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { readFile } from 'fs/promises';
import { checkId } from './middlewares/checkId.js'
import { getRoute, notFound } from './middlewares/globals.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = 4000;
app.use(express.json())
express().use(express.json())
let cl = console.log;

//un middleware globale
app.use(getRoute);


const __filename = fileURLToPath(import.meta.url); /// C:\Users\NedaRASSOULIGHAHAR\Desktop\nodejs\index.js

const __dirname = dirname(__filename); // C:\Users\NedaRASSOULIGHAHAR\Desktop\nodejs

function filePath(nomFichier) {
    const path = join(__dirname, 'data', `${nomFichier}.json`)
    return path
}

async function readEntry(nomFichier) {
    const path = filePath(nomFichier)
    const json = await readFile(path, "utf-8")
    const objJson = JSON.parse(json);
    return objJson;
}

// readEntry('users')

async function addIt(entryToWrite, nomFichier) {

    const path = filePath(nomFichier)
    const objJson = await readEntry(nomFichier)
    objJson.push(entryToWrite);
    await fs.writeFile(path, JSON.stringify(objJson, null, 2))

}


async function editIt(objAmodifier, nomFichier) {

    const objJson = await readEntry(nomFichier);
    const idToUpdated = objAmodifier.id
    const indexObjModify = objJson.findIndex(obj => obj.id == idToUpdated);


    const path = filePath(nomFichier)
    objJson[indexObjModify] = objAmodifier; // deuxieme facon 
    await fs.writeFile(path, JSON.stringify(objJson, null, 2))


}


async function deleteIt(index, nomFichier) {


    //delete by id with filter
    const objJson = await readEntry(nomFichier);
    const newObjJson = objJson.filter(ob => ob.id !== index);

    //re-write it to file
    const path = filePath(nomFichier)
    await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

}

//Message bienvenue
app.get("/", (req, res) => {
    res.status(200).send("Bienvenue sur ClassConnect")
})

//ajouter un utilisateur via post
app.post("/users", async (req, res, next) => {
    try {
        const data = req.body;
        const { name, email, password, role } = req.body


        if (!name || email || password || role) {
            const error = new Error("Veuillez remplir tous les champs")
            error.statusCode = 400;
            throw error
        }
        await addIt(data, 'users')
        const table = await readEntry('users')
        res.json({
            "message": "Voici les donnees de utilisateur",
            "newUser": table
        })

    } catch (err) {
        next(err)
    }


})

//ajouter un post via post
app.post("/posts", async (req, res, next) => {

    try {
        const data = req.body;
        const { content } = req.body.content

       if (!content) {
            const error = new Error("Veuillez remplir tous les champs")
            error.statusCode = 400;
            throw error
        }
        
        await addIt(data, 'posts')

        const table = await readEntry('posts')

        res.json({
            "message": "Voici les donnees des posts",
            "newUser": table
        })

    } catch (err) {
        next(err)
    }

})


//Afficher utilisateur via Get 
app.get("/users", async (req, res, next) => {
    try {
        const table = await readEntry('users')


        res.status(200).json({
            "message": `Voici la liste des utilisateurs`,
            "posts": table
        });

    } catch (err) {
        next(err)
    }
})


//Afficher liste posts via Get 
app.get("/posts", async (req, res) => {
    try {
        const table = await readEntry('posts')

        res.status(200).json({
            "message": "Voici la liste des posts",
            "posts": table
        });

    } catch (err) {
        next(err)
    }
})

//Recuperer un utilisateur via son Id
app.get("/users/:id", checkId, async (req, res,next) => {
    try {
        const id = req.id;

        const objJson = await readEntry('users');

        const indexObj = objJson.findIndex(obj => obj.id == id);


        if (indexObj == -1) {
            const error = new Error("Donnée demandée n'éxiste pas")
            error.statusCode = 404;
            throw error
        }

        const path = filePath('users')
        const user = objJson[indexObj]; // deuxieme facon 

        res.json({
            "message": `Voici l'utilisateur avec id ${id}`,
            "user": user
        })

    } catch (err) {
        next(err)
    }


})

//Recuperer un poste via son Id

app.get("/posts/:id", async (req, res ,next) => {
    try {
        const id = req.id;

        const objJson = await readEntry('posts');

        const indexObj = objJson.findIndex(obj => obj.id == id);

        if (indexObj == -1) {
            const error = new Error("Post demandée n'éxiste pas")
            error.statusCode = 404;
            throw error
        }

        const path = filePath('posts')
        const user = objJson[indexObj]; // deuxieme facon 

        res.json({
            "message": `Voici l'utilisateur avec id ${id}`,
            "user": user
        })

    } catch (err) {
        next(err)
    }
})


//Modifier un utilisateur via son id + obj passé par body 
app.put('/users/:id', checkId, async (req, res ,next) => {

    try {
        const idToUpdate = req.id;
        const user = req.body;

        const objJson = await readEntry('users');

        const indexObj = objJson.findIndex(obj => obj.id == idToUpdate);

        if (indexObj == -1) {
            const error = new Error("Utilisateur demandée n'éxiste pas")
            error.statusCode = 400;
            throw error
        }


        const path = filePath('users')
        objJson[indexObj] = user; // deuxieme facon 
        await fs.writeFile(path, JSON.stringify(objJson, null, 2))


        res.json({
            message: "modifié",
            user: user,
            users: objJson
        })

    } catch (err) {
        next(err)
    }

})


//Modifier un poste via son id + obj passé par body 
app.put('/posts/:id', checkId, async (req, res, next) => {
    try {
        const idToUpdate = req.id;
        const post = req.body;

        const objJson = await readEntry('posts');

        const indexObj = objJson.findIndex(obj => obj.id == idToUpdate);

        if (indexObj == -1) {
            const error = new Error("Post demandée n'éxiste pas")
            error.statusCode = 400;
            throw error
        }


        const path = filePath('posts')
        objJson[indexObj] = post; // deuxieme facon 
        await fs.writeFile(path, JSON.stringify(objJson, null, 2))


        res.json({
            message: "modifié",
            post: post,
            posts: objJson
        })

    } catch (err) {
        next(err)
    }

})

//delete a user by son id
app.delete('/users/:id', checkId, async (req, res ,next) => {

    try {
        const idToDelete = req.id;


        const objJson = await readEntry('users');

        const newObjJson = objJson.filter(ob => ob.id !== idToDelete);

        const indexObj = objJson.findIndex(obj => obj.id == idToDelete);

        if (indexObj == -1) {

            const error = new Error("User demandée n'éxiste pas / plus")
            error.statusCode = 404;
            throw error

        }

        //re-write it to file
        const path = filePath('users')
        await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

        res.json({
            message: `L'utilisateur avec id ${idToDelete} est bien supprimé`
        });

    } catch (err) {
        next(err)
    }


})

//delete a post by son id
app.delete('/posts/:id', checkId, async (req, res ,next) => {

    try {
        const idToDelete = req.id;


        const objJson = await readEntry('posts');

        const newObjJson = objJson.filter(ob => ob.id !== idToDelete);

        const indexObj = objJson.findIndex(obj => obj.id == idToDelete);

        if (indexObj == -1) {

            const error = new Error("Post demandée n'éxiste pas / plus")
            error.statusCode = 404;
            throw error

        }

        //re-write it to file
        const path = filePath('posts')
        await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

        res.json({
            message: `Le post avec id ${idToDelete} est bien supprimé`
        });

    } catch (err) {
        next(err)
    }

})


app.use(notFound)
app.use(errorHandler)


app.listen(PORT, () => {
    cl(`Serveur démaré sur ${PORT}`)
})

