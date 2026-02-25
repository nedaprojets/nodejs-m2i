import { readFile } from 'fs/promises';
import fs from 'fs/promises';
import { dirname,join} from 'path';
import { fileURLToPath } from 'url';


const cl=console.log;
//si on le cree pour la premier fois , il faut avec des [] 

// 1- recuperer json 2-convertir en objet avec json.pars 3-ajouter un autre objet dedans 4- reconvertir en json avec stringify en meme temps sur writeFile 
// pour garder le format json il faut null , 2 en parametre

const __filename=fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath=join(__dirname,"document","data.json");


async function lireData(){
     const contenu=await readFile(filePath,"utf-8")
     const data = JSON.parse(contenu);
     cl(data)
     return data;
}


async function addData(entry){
    const data= await lireData();
    data.push(entry);
    await fs.writeFile(filePath,JSON.stringify(data,null,2))
    const newData= await lireData();
    cl(newData)
}


const newD={
    name: "ops",
    familyName: "Boan",
    age: "50"
  }
  
addData(newD);

