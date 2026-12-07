if(process.env.NODE_ENV != "production") {
    require('dotenv').config()
}

const express = require('express')
const connectDB = require('./config/db')
const ejsMate = require('ejs-mate')
const path = require('path')
const methodOverride = require('method-override')

const session = require('express-session')
const mongo = require('connect-mongo')
const flash = require('connect-flash')
const passport = require('passport')
const LocalStrategy =  require('passport-local')

const User = require('./models/user')
const ExpressError = require('./utils/ExpressError')
const wrapAsync = require('./utils/wrapAsync')
const Listing = require('./models/listing')

const listingsRouter = require('./routes/listings') 
const reviewsRouter = require('./routes/reviews')
const userRouter = require('./routes/user')


const app = express()
const port = process.env.PORT

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

app.engine("ejs", ejsMate)

app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride("_method"))
app.use("/bootstrap", express.static(path.join(__dirname, "node_modules/bootstrap/dist/")))

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const store = mongo.MongoStore.create({
    mongoUrl: process.env.MONGODB_URL,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
})

store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE:",err);
})

const sessionOption = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expire: Date.now() * 7 * 24 * 60 * 60 * 1000,
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly : true
    }
}

app.use(session(sessionOption))
app.use(flash())

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser()); // store user information in session
passport.deserializeUser(User.deserializeUser()); // unstore user information in session

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next()
})

app.use('/listing', listingsRouter)
app.use('/listing/:id/reviews', reviewsRouter)
app.use('/', userRouter)

connectDB();

// Index page
app.get("/", wrapAsync(async (req, res) => {
    const { q } = req.query;
    const filter = q ? { location: { $regex: q, $options: "i"} } : {};

    const listings = await Listing.find(filter);

    res.render("index", { listings, who: 'Wanderlust'})
}))

app.all("/*splat", (req, res) => {
    throw new ExpressError(404, "Page Not Found!");
})

app.use((err, req, res, next) => {
    if (err.name === "CastError" || err.statusCode === 404) {
       return res.render("error", {who: "Error"})
    }
    req.flash("error", err.message)
    res.redirect("/")
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`)
})