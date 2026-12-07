const Listing = require('../models/listing')
const Review = require('../models/review')

module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id)
    const newReview = new Review(req.body.review)
    newReview.author = req.user._id
    listing.reviews.push(newReview)

    await newReview.save()
    await listing.save()

    req.flash("success", "Review was added successfully.")
    res.redirect(`/listing/${req.params.id}`)
}

module.exports.deleteReview = async (req, res) => {
    const {id, reviewId} = req.params

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}})
    await Review.findByIdAndDelete(reviewId)
    
    req.flash("success", "Review was deleted successfully.")
    res.redirect(`/listing/${id}`)
}