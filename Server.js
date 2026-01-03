// Load env variables
require('dotenv').config();

const app = require("./src/app");
const connectDb = require("./src/db")
// PORT define
const PORT = process.env.PORT || 4000;
connectDb();

// Start server
app.listen(PORT, () => {
    console.log("Server running on Port " + PORT);
    console.log("http://localhost:" + PORT);
});
