export async function getRoute(req,res,next){

    console.log("Methode :"+ req.method + " URL :" + req.url)
    next();
}


export async function notFound(req,res){
     res.status(404).send(   "****    ******   *  Page n'existe pas :(    ****   *****  **  ")
}