const router = require('express').Router()
const newsController=require('../controllers/newsletterController')

router.get('/' ,newsController.getAll)
 .get('/:id' ,newsController.getNewsletterById)
 .post('/add',newsController.createNewsletter)
 .put('/edit/:id',newsController.updateNewsletter)
 .delete('/del/:id',newsController.deleteNewsletter)
 

module.exports  = router