async function unknowEndpoint(req,res) {
    res.status(404).send("Unkown Endpoint");
}

module.exports = unknowEndpoint;