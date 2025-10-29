const server = require("./server.js")

api = {}

api.initAPI = function() {

    server.app.get("/home", (req,res) => {
        res.send("Home")
    });
}

module.exports = api;