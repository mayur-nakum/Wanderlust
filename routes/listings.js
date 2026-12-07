const express = require('express')
const router = express.Router()
const wrapAsync = require('../utils/wrapAsync')
const isLogin = require('../middleware/isLogin')
const isOwner = require('../middleware/isOwner')
const validateListing = require('../middleware/validateListing')
const listingController = require('../controllers/listing')

const multer = require('multer')
// const { storage } = require('../cloudConfig')
const storage  = require('../localStorage')
const upload = multer({ storage })
 
router.route("/new")
    .get(isLogin, listingController.renderNewForm)
    .post(isLogin, validateListing, upload.single("listing[image]"), wrapAsync(listingController.addNewListing))

router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLogin, isOwner, validateListing, upload.single("listing[image]"), wrapAsync(listingController.updateListing))
    .delete(isLogin, isOwner, wrapAsync(listingController.deleteListing))

router.get("/:id/edit", isLogin, isOwner, wrapAsync(listingController.renderEditForm))



module.exports = router