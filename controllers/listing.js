const Listing = require('../models/listing')
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN
const geocodingClient = mbxGeocoding({ accessToken: mapToken })

module.exports.renderNewForm = (req, res) => {
    res.render("new_listing", { who: "Wanderlust - Create New Listing" })
}

module.exports.addNewListing = async (req, res) => {
    const response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
    }).send();

    const newListing = new Listing(req.body.listing)
    newListing.owner = req.user._id;
    newListing.image = {
        url: `/uploads/${req.file.filename}`,
        filename: req.file.filename
    };
    newListing.geometry = response.body.features[0].geometry;
    await newListing.save()
    
    req.flash("success", "New listing created successfully.")
    res.redirect("/")
}

module.exports.showListing = async (req, res) => {
    const { id } = req.params
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            }
        })
        .populate("owner")
        
    if (!listing) {
        req.flash("error", "Listing you requested for does not exists!");
        return res.redirect("/");
    }

    res.render("listing", { listing, who: "Wanderlust - View Listing" })
}

module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params
    const listing = await Listing.findById(id)
    if (!listing) {
        req.flash("error", "Listing you requested for does not exists!");
        return res.redirect("/");
    }
    res.render("edit_listing", { listing, who: "Wanderlust - Edit Listing" })
}

module.exports.updateListing = async (req, res) => {
    const { id } = req.params
    const listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { runValidators: true, returnDocument: "after" }
    );

    if (req.file) {
        listing.image = {
            url: `/uploads/${req.file.filename}`,
            filename: req.file.filename
        };
        await listing.save();
    }

    req.flash("success", "Listing updated successfully.")
    res.redirect(`/listing/${id}`)
}

module.exports.deleteListing = async (req, res) => {
    const { id } = req.params
    const listing = await Listing.findByIdAndDelete(id)
    req.flash("success", "Listing deleted successfully.")
    res.redirect("/")
}
