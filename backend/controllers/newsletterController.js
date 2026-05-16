const modelnews=require('../models/newsletterModel')

exports.getAll =function (req, res) {
    modelnews.getAllNewsletter((err, data)=> {
        if (err) 
        {
            throw err;
        }
        res.json(data)
    });
};
exports.getNewsletterById =function (req, res) {
    modelnews.getNewsletterById(req.params.id,(err, data)=> {
        if (err) throw err;
        res.json(data.row)
    });
};
exports.deleteNewsletter =function (req, res) {
    modelnews.deleteNewsletter(req.params.id,(err, data)=> {
        if (err) {
            throw err;
        }
        res.json({'message':'newsletter deleted successfully'})
    });
};
exports.createNewsletter= function(req, res) {
    const newData={
        email:req.body.email
    }
    modelnews.createNewsletter(newData, (err, result)=>{
        if (err) {
            throw err;
        }
        res.json({'message':'newsletter created successfully'})
    });
};
exports.updateNewsletter= function(req, res) {
    const updateNewsletter={
        email:req.body.email
    };
    modelnews.updateNewsletter(req.params.id,updateNewsletter, (err, result)=>{
        if (err) throw err,
        res.json({message:'category updated successfully'})
    });
};