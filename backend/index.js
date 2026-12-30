
// require('./Connection/connection');
// const express = require("express");
// const cors = require("cors");
// require('dotenv').config();
// const app = express();
// app.use(express.json());
// app.use(cors());


// const userApi = require('./Routers/Routes'); 

// app.use("/api", userApi);
// app.use("/uploads", express.static("uploads"));

// app.listen(5000, () => {
//   console.log("Server running...");
// });





require('dotenv').config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

require('./Connection/connection');

const userApi = require('./Routers/Routes');

app.use("/api", userApi);
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});