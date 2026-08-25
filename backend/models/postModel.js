const db= require("../config/Database");

exports.getPosteCategorie= function(slug,callback) {
    db.query('select \
        categorie.cat_nom,\
        poste.titre,\
        poste.contenu,\
        poste.cat_id,\
        poste.id,\
        poste.image\
        from  categorie,poste \
    where categorie.id=poste.cat_id  AND categorie.slug=? order by poste.id desc',  [slug],callback)
};
exports.getAllPoste=function(data,limit,callback){
    db.query(data,limit,callback) 
}
exports.getImagePoste=function(data,callback){
    db.query('SELECT * FROM poste order by poste.id desc limit 3', data,callback) 
}
exports.getRecentPoste=function(callback){
    db.query("select * from poste  order by poste.date_poste desc LIMIT 3",callback) 
}
exports.getPosteById= function(slug,callback) {
    db.query('SELECT * FROM poste WHERE slug= ?', [slug],callback)
};
exports.deletePoste= function(id,callback) {
    db.query('DELETE FROM poste WHERE id= ?', [id],callback)
};
exports.updatePoste= function(id, updatePoste, callback) {
    db.query('UPDATE poste SET ? WHERE id= ?', [updatePoste,id],callback)
};

exports.createPoste= function(newData, callback) {
    db.query('INSERT INTO poste SET ?', newData, callback)
};
  