const ExcelJS = require("exceljs");
const express = require("express");
const router = express.Router();
router.get("/test", (req, res) => {

res.json({
message: "API WORKING"
});

});

const Enquiry = require("../models/Enquiry");
router.get("/test", (req, res) => {

res.json({
message: "API WORKING"
});

});

router.post("/", async (req, res) => {

try {

console.log("BODY:", req.body);

const enquiry = new Enquiry(req.body);

console.log("SAVING:", enquiry);

await enquiry.save();

res.json({
  message: "Enquiry saved successfully"
});


} catch (error) {


console.log(error);

res.status(500).json({
  message: "Server error"
});


}

});

router.get("/", async (req, res) => {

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
router.get("/export/excel", async (req, res) => {

  try {

    const enquiries = await Enquiry.find().sort({
      createdAt: -1
    });

    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet("Enquiries");

    worksheet.columns = [
      { header: "Name", key: "name", width: 25 },
      { header: "Phone", key: "phone", width: 20 },
      { header: "Location", key: "location", width: 25 },
      { header: "Project Type", key: "projectType", width: 25 },
      { header: "Message", key: "message", width: 50 },
      { header: "Date", key: "createdAt", width: 25 }
    ];

    enquiries.forEach((item) => {

      worksheet.addRow({
        name: item.name,
        phone: item.phone,
        location: item.location,
        projectType: item.projectType,
        message: item.message,
        createdAt: new Date(item.createdAt).toLocaleString()
      });

    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=enquiries.xlsx"
    );

    await workbook.xlsx.write(res);

    res.end();

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Excel export failed"
    });

  }

});
module.exports = router;
