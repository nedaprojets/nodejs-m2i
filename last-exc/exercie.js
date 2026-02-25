import express from 'express';
import fs from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

let cl = console.log;

app.use(express.json())

//retourner un text simple

app.get("/", (req, res) => {
    res.send("Bienvenue sur le site oficiel du Festival de Musique ! Découvrez vos artistes et concerts favoris")
})

//Route GET avec paramètres (req.params)
app.get("/artistes/:id/:genre/:nom", (req, res) => {

    const id = parseInt(req.params.id);
    const nom = req.params.nom;
    const genre = req.params.genre;
    if (isNaN(id)) {
        res.json({
            "message ": "L'id doit être un nombre"
        })
        return;
    }

    res.json({
        "message": `L'artiste${nom} performe dans la categorie ${genre}`,
        "id ": id,
        "nom": nom,
        " genre ": genre
    })
})


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const filePath = join(__dirname, "document", "concert.json")

//readconcert
async function readConcert() {

    const concertString = await fs.readFile(filePath, "utf-8");
    const concertObject = JSON.parse(concertString);
    return concertObject;
}

app.get("/concerts", async (req, res) => {

    const concerts =await readConcert();
    res.json(concerts)
})

//receptyion du donnée par post , maj la BDD et envoi du donnee à la vue 
app.post("/concerts", async (req, res) => {
    //recuperer les donnes de body 
    const data = req.body;

    //recuperer les donnees du json 
    const concertObject = await readConcert();

    //ajouter du donnees a objet du json
    concertObject.push(data);
    //mettre a jour le json meme
    await fs.writeFile(filePath, JSON.stringify(concertObject, null, 2))
    //relire le fichier json
    const lastDatatoSend = await readConcert();
    //envoi vers l'utilisateur
    res.json(lastDatatoSend)

})


app.listen(PORT, () => {
    console.log(`Serveur démaré sur ${PORT}`)
})

