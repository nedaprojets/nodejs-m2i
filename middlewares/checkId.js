export async function checkId(req,res,next){
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
            return res.status(404).send("----- Id doit etre un chiffre !! -------")
        }
    req.id=id;

    next();
}

