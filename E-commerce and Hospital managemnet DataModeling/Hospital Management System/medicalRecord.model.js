import mongoose from "mongoose";

const medicalRecordSchema =new mongoose.Schema({},{timestamps:true})

export const medicalRecordr = mongoose.model("medicalRecord",medicalRecordSchema)