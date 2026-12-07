const Listing = require('../models/listing') 

module.exports =  async (req, res, next) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing.owner._id.equals(req.user._id)){
        req.flash("error", "You don't have permission to manage listing.");
        return res.redirect(`/listing/${id}`);
    }
    next();
}