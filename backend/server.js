require("dotenv").config();
const aiRoutes = require("./routes/aiRoutes");

const cors = require("cors");
const Enquiry = require("./models/Enquiry");

const express = require("express");
const app = express();
app.use(cors());
app.use(express.json());
const mongoose = require("mongoose");

require("dotenv").config();


app.use((req, res, next) => {
  console.log("👉 REQUEST RECEIVED");
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Body:", req.body);
  next();
});
const enquiryRoutes = require("./routes/enquiryRoutes");


app.use(cors());
app.use(express.json());

app.use("/api/enquiries", enquiryRoutes);
app.use("/api/ai", aiRoutes);
app.get("/", (req, res) => {
  res.send("SD Enterprises Backend Running");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("MongoDB Connected");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

})
.catch((error) => {
  console.log(error);
});

app.get("/api/enquiries", async (req, res) => {
  try {

    const enquiries = await Enquiry.find().sort({
      createdAt: -1
    });

    res.json(enquiries);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Failed to fetch enquiries"
    });
  }
});
app.delete("/api/enquiries/:id", async (req, res) => {

  try {

    await Enquiry.findByIdAndDelete(req.params.id);

    res.json({
      message: "Enquiry deleted successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Delete failed"
    });

  }
});