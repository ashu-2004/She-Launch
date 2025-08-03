const mongoose =require("mongoose");

const investmentSchema = new mongoose.Schema(
  {
    investorId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "Investor",
    },
    entrepreneurId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    amount: {
      type: Number,
      required: [true, "Investment amount is required"],
      min: [10000, "Investment amount must be at least 10000"],
    },
  },
  { timestamps: true }
);

const Investment = mongoose.model("Investment", investmentSchema);

module.exports = Investment;