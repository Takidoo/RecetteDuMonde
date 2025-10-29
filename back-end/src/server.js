const express = require("express");

const server = {};
const app = express();
const port = 4444;

server.start = function() {
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`)
    });
}

server.stop = function() {
    app.removeAllListeners();
}

server.app = app;

module.exports = server;