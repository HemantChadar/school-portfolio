
require('./Connection/connection');
const express = require("express");
const cors = require("cors");
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(cors());


const userApi = require('./Routers/Routes'); 

app.use("/api", userApi);
app.use("/uploads", express.static("uploads"));

app.listen(5000, () => {
  console.log("Server running...");
});
 