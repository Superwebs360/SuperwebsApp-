const { SignUp, Login } = require('../controllers/AuthController');
const { SignUpValidation, LoginValidation } = require('../middlewares/AuthValidation');

const router = require('express').Router();


router.post('/login',LoginValidation,Login)

router.post('/signup',SignUpValidation,SignUp)


module.exports = router;


