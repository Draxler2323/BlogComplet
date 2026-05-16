const db= require("../config/Database");

exports.getAllNewsletter= function(callback) {
    db.query('SELECT * FROM newsletter', callback)
};
exports.getNewsletterById= function(id,callback) {
    db.query('SELECT * FROM newsletter WHERE id= ?', [id],callback)
};
exports.deleteNewsletter= function(id,callback) {
    db.query('DELETE FROM newsletter WHERE id= ?', [id],callback)
};
exports.updateNewsletter= function(id, updatenewsletter, callback) {
    db.query('UPDATE newsletter SET ? WHERE id= ?', [updatenewsletter,id],callback)
};

exports.createNewsletter= function(newData, callback) {
    db.query('INSERT INTO newsletter SET ?', newData, callback)
};
  