const router = require('express').Router()
const { signUp, getAll, getOneUser, updateUser, deleteUser } = require('../controller/userController')
const upload = require('../middleware/multer')

const  signupUpload = upload.fields([
  {name : 'profilePicture' , maxCount : 1},
  {name: 'gallery', maxCount: 8}
  
])

router.post('/user',signupUpload, signUp)
router.get('/user', getAll)
router.get('/user/:id', getOneUser)
router.put('/user/:id',signupUpload,updateUser)
router.delete('/user/:id',deleteUser)

module.exports = router