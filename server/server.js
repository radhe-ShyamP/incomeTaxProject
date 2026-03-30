const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");


const app = express();

app.use(cors());
app.use(express.json());
const connectDB = require("./config/db");

dotenv.config();
connectDB();

// mongoose.connect("mongodb://127.0.0.1:27017/celebrations");

app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/quotes", require("./routes/quoteRoutes"));
app.use("/api/festivals", require("./routes/festivalRoutes"));
app.use("/api/settings", require("./routes/settingsRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});



// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", require("./routes/authRoutes"));

// app.listen(process.env.PORT, () =>
//   console.log(`✅ Server running on port ${process.env.PORT}`)
// );




// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", require("./routes/authRoutes"));

// app.listen(8000, () => console.log(" Server Running on 8000"));
