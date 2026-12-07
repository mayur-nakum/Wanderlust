const express = require('express')
const router = express.Router()
const passport = require('passport')
const saveRedirectUrl = require('../middleware/saveRedirectUrl')
const userController = require('../controllers/user')

router.route('/signup')
    .get(userController.renderSignupForm)
    .post(userController.signupUser)

router.route('/login')
    .get(userController.renderLoginForm)
    .post(
        saveRedirectUrl,
        passport.authenticate('local', {
            failureRedirect: '/login',
            failureFlash: true
        }),
        userController.loginUser
    )

router.get('/logout', userController.logoutUser)

module.exports = router