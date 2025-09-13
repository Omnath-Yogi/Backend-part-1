import mongoose from "mongoose";
import { product } from "./product.model";

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "product",
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const OrderSchema = new mongoose.Schema(
  {
    orderPrice: {
      type: Number,
      required: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    orderItem: {
      type: [orderItemSchema],
    },

    adress:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:['PENDING','CANCELLED','DELIVERED'],
        default:"PENDING",
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", OrderSchema);
