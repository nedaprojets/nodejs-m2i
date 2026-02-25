import express from 'express';
import fs from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { readFile } from 'fs/promises';

let cl = console.log;

// 1. Créez un dossier data à la racine de votre projet.
// 2. À l’intérieur, créez users.json et posts.json pour stocker les données des utilisateurs et
// des messages.
// 3. Écrivez un script Node.js pour :
// o Lire les fichiers
// o Ajouter un nouvel utilisateur ou un post
// o Modifier ou supprimer une entrée
// 4. Utilisez path pour générer les chemins de fichiers de manière dynamique.



const __filename = fileURLToPath(import.meta.url); 

const __dirname = dirname(__filename);

function filePath(nomFichier){
   const path = join(__dirname, 'data', `${nomFichier}.json`)
   return path
}

async function readEntry(nomFichier) {
    const path=filePath(nomFichier)
    const json= await readFile(path, "utf-8")
    const objJson= JSON.parse(json);
    return objJson;
}

// readEntry('users')

async function addIt(entryToWrite,nomFichier) {

    const path=filePath(nomFichier)
    const objJson= await readEntry(nomFichier)
    objJson.push(entryToWrite);
    await fs.writeFile(path, JSON.stringify(objJson, null, 2))
   
}


async function editIt(objAmodifier,nomFichier){

    const objJson = await readEntry(nomFichier);
    const idToUpdated=objAmodifier.id
    const indexObjModify = objJson.findIndex(obj=> obj.id==idToUpdated);

    
    const path= filePath(nomFichier)
    objJson[indexObjModify] = objAmodifier; // deuxieme facon 
    await fs.writeFile(path,JSON.stringify(objJson,null,2))
    

}
const user={
    "id": 3,
    "name": "Alice Dup",
    "email": "@",
    "password": "0000123",
    "role": "cc"
}
// editIt(user,'users');


async function deleteIt(index,nomFichier){

 
    //delete by id with filter
    const objJson = await readEntry(nomFichier);
    const newObjJson = objJson.filter(ob => ob.id !== index);

    //re-write it to file
    const path= filePath(nomFichier)
    await fs.writeFile(path, JSON.stringify(newObjJson, null, 2))

}
