function checkAcceptable(req, res, next) {
    const isAcceptable = req.headers["is_acceptable"];

    if (isAcceptable === "true") {
        next(); // Continue the request
    } else {
        res.status(403).json({
            message: "is_acceptable must be true"
        });
    }
}

module.exports = checkAcceptable;