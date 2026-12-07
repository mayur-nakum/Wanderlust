const express = require('express')
const router = express.Router({ mergeParams: true })
const wrapAsync = require('../utils/wrapAsync')
const isLogin = require('../middleware/isLogin')
const validateReview = require('../middleware/validateReview')
const isAuthor = require('../middleware/isAuthor')
const reviewController = require('../controllers/reviews')

// Add New Review 
router.post("/",isLogin, validateReview, wrapAsync(reviewController.createReview))

// Delete Review
router.delete("/:reviewId",isLogin, isAuthor, wrapAsync(reviewController.deleteReview))

module.exports = router