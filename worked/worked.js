import { readFile } from 'fs/promises';
import fs from 'fs/promises';
import { dirname,join} from 'path';
import { fileURLToPath } from 'url';


const cl=console.log;
const __filename=fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath=join(__dirname,"document","notes.txt");
const contenu="lets write"

cl(filePath)

async function writeFile(){
    await fs.writeFile(filePath,contenu);
}
async function addText(){
    await fs.appendFile(filePath,"\nnew line is there hooraaaaa")
}

async function lire(){
    const contenu=await readFile(filePath,"utf-8")
    cl(contenu)
}

async function deleteFile(){
        await fs.unlink(filePath)
}

async function main(){
        await writeFile();
        await lire();
        await addText();
        await lire();
        // await deleteFile();
}


main();