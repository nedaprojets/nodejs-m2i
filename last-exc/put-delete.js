import express from 'express';
import fs from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { readFile } from 'fs/promises';

const app = express();
const PORT = 5000;
app.use(express.json())
express().use(express.json())
let cl = console.log;



const __filename = fileURLToPath(import.meta.url); /// C:\Users\NedaRASSOULIGHAHAR\Desktop\nodejs\index.js

const __dirname = dirname(__filename); // C:\Users\NedaRASSOULIGHAHAR\Desktop\nodejs

const usersPath = join(__dirname, "data", "users.json") // C:\Users\NedaRASSOULIGHAHAR\Desktop\nodejs\data\users.json
const concertsPath = join(__dirname, "data", "concerts.json")

async function readUsers() {

    const users = await readFile(usersPath, "utf-8")
    const usersObj = JSON.parse(users);
    cl(usersObj)
    return usersObj;
}
async function readConcerts() {
    

    const concerts = await readFile(concertsPath, "utf-8")
    const concertsObj = JSON.parse(concerts);
    return concertsObj;
}

app.get("/", (req, res) => {
    res.send("Bienvenue sur le site des utilisateurs")
})

//send data of users to view 
//**if we don't put async or wait , pending will be shown and no result  */

app.get("/users", async (req, res) => {

    const users = await readUsers();
    res.json(users)
})


/*delete a user by id from server*/

app.delete('/users/:id', async (req, res) => {
    const idTodelete = parseInt(req.params.id);

    if (isNaN(idTodelete)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    //delete by id with filter
    const users = await readUsers();
    const newUsers = users.filter(user => user.id !== idTodelete);

    //re-write it to file 

    await fs.writeFile(usersPath, JSON.stringify(newUsers, null, 2));

    cl("Objet après suppression :", newUsers);

    res.json({
        message: `L'utilisateur avec id ${idTodelete} est bien supprimé`
    });

})

/* delete from concerts */
app.delete('/concerts/:id', async (req, res) => {
    const idTodelete = parseInt(req.params.id);

    if (isNaN(idTodelete)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    //delete by id with filter
    const concerts = await readConcerts();
    const newConcerts = concerts.filter(concert => concert.id !== idTodelete);

    //re-write it to file 

    await fs.writeFile(concertsPath, JSON.stringify(newConcerts, null, 2));

    cl("Objet après suppression :", newConcerts);

    res.json({
        message: `Le concert avec id ${idTodelete} est bien supprimé`
    });



})



app.put('/users/:id' , async(req,res) => {
    const idToUpdate = parseInt(req.params.id);
    const{nom,email}=req.body;

    if (isNaN(idToUpdate)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    const users=await readUsers()

    const indexUserModify = users.findIndex(user => user.id==idToUpdate);
    if(indexUserModify==-1){
        return res.json({
        message:"utilisateur n'existe pas",
        
    })

    }
    // users[indexUserModify] = {nom,email}   // premier facon 
    users[indexUserModify] = { ...users[indexUserModify],nom,email }; // deuxieme facon 
    await fs.writeFile(usersPath,JSON.stringify(users,null,2))

    res.json({
        message:"modifié",
        user:users[indexUserModify]
    })


})

//Modifier Concert par id ensuite trouver index 
app.put('/concerts/:id' , async(req,res) => {
    const idToUpdate = parseInt(req.params.id);
    const{artiste,ville}=req.body;

    if (isNaN(idToUpdate)) {
        return res.json({
            message: "l'id doit etre un chiffre"
        })
    }
    const concerts=await readConcerts()

    const indexConcertModify = concerts.findIndex(concert => concert.id==idToUpdate);
    if(indexConcertModify==-1){
        return res.json({
        message:"concert n'existe pas",
        
    })
    
    }
    // users[indexUserModify] = {nom,email}   // premier facon 
    concerts[indexConcertModify] = { ...concerts[indexConcertModify],artiste,ville }; // deuxieme facon 
    await fs.writeFile(concertsPath,JSON.stringify(concerts,null,2))

    res.json({
        message:"modifié",
        concert:concerts[indexConcertModify]
    })
})



app.listen(PORT, () => {
    cl(`Serveur démaré sur ${PORT}`)
})

