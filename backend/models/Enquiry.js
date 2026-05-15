const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({

name: {
type: String
},

phone: {
type: String
},

location: {
type: String
},

projectType: {
type: String
},

message: {
type: String
},

createdAt: {
type: Date,
default: Date.now
}

});

module.exports = mongoose.model("Enquiry", enquirySchema);
