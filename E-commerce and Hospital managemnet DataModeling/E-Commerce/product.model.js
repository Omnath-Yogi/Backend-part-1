import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    discription: {
      required: true,
      type: String,
    },
    name: {
      required: true,
      type: String,
    },

    productImages: {
      type: String,
    },

    price: {
      type: Number,
      default: 0,
    },
    stock: {
      default: 0,
      type: number,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",

      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export const product = mongoose.model("product", productSchema);
