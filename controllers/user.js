const User = require('../models/user')

module.exports.renderSignupForm = (req, res, next) => {
    res.render("signup", { who: "Wanderlust - SingUp" })
}

module.exports.renderLoginForm = (req, res, next) => {
    res.render("login", { who: "Wanderlust - Login" })
}

module.exports.signupUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registerUser = await User.register(newUser, password)

        req.login(registerUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to wanderlust!");
            res.redirect("/");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
}

module.exports.loginUser = async (req, res, next) => {
    req.flash("success", "Welcome back to wanderlust!");
    const redirecrUrl = res.locals.redirectUrl || '/'
    res.redirect(redirecrUrl);
}

module.exports.logoutUser = (req, res, next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out!");
        res.redirect("/");
    })
}