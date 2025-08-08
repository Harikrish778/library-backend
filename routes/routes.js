const express=require('express')
const jwt=require('../middlewaes/jwtmiddleware')
const admin=require('../middlewaes/jwtmiddleware')
const usercontroller=require('../Controllers/userController')
const bookcontroller=require('../Controllers/bookController')

const router=express.Router()

router.post('/userreg',usercontroller.userreg)
router.post('/userlog',usercontroller.userlog)
router.get('/allusers',usercontroller.getallUsers)

//books

router.post('/addbooks',bookcontroller.addbooks)
router.get('/allbooks',bookcontroller.fetchallbooks)
router.put('/editbooks/:id',bookcontroller.updateBooks)
router.delete('/delbooks/:id',bookcontroller.deleteBooks)

module.exports=router
