const express = require("express");
const {connectMongoDb } = require("./connection");//database connection
const userRoutes = require("./routes/user"); //importing routes
const { logReqRes } = require("./middlewares"); //middleware import
const app = express();
const port = 8000;


app.use(express.urlencoded({ extended: true }));//middleware-plugin
app.use(logReqRes("log.txt")); //middleware import

//mongodb connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube2025")
  .then(() => {
    console.log("connected to mongodb");
  })

//using routes
app.use("/api/users", userRoutes);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
