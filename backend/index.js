const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const studentRouter = require("./student");
const courseRouter = require("./course");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/students", studentRouter);
app.use("/course", courseRouter);

const port = Number(process.env.PORT || 3000);

let server;

if (require.main === module) {
    if (!Number.isInteger(port) || port <= 0 || port > 65535) {
        throw new Error("PORT must be a valid port number");
    }

    server = app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

module.exports = app;
module.exports.server = server;
