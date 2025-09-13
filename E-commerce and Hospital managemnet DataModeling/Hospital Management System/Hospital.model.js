import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    adressLine1: {
      type: String,
      required: true,
    },

    adressLine2: {
      type: String,
      required: true,
    },

    adressLine3: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    specializedIn: {
      type: String,
    },
  },
  { timestamps: true }
);

export const hospital = mongoose.model("hospital", hospitalSchema);
