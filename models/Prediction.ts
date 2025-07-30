import mongoose from "mongoose"

const PredictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  symbol: {
    type: String,
    required: true,
    uppercase: true,
  },
  model: {
    type: String,
    required: true,
    enum: ["lstm", "gru", "transformer", "hybrid"],
  },
  days: {
    type: Number,
    required: true,
    min: 1,
    max: 90,
  },
  predictions: [
    {
      date: String,
      predicted: Number,
      confidence: Number,
      high: Number,
      low: Number,
    },
  ],
  metrics: {
    mse: Number,
    rmse: Number,
    mae: Number,
    r2: Number,
    accuracy: Number,
  },
  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "completed",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

PredictionSchema.index({ userId: 1, createdAt: -1 })
PredictionSchema.index({ symbol: 1, createdAt: -1 })

export default mongoose.models.Prediction || mongoose.model("Prediction", PredictionSchema)
