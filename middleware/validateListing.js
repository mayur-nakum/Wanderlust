const { listingSchema } = require('../utils/schema')
const ExpressError = require('../utils/ExpressError')

module.exports = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.message);
    }
    next();
}