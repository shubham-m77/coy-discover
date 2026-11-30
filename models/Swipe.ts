import mongoose, { Schema, Model } from "mongoose";

export interface ISwipe {
  swiperId: string;
  targetId: mongoose.Types.ObjectId;
  action: "like" | "pass";
}

const swipeSchema = new Schema<ISwipe>(
  {
    swiperId: {
      type: String,
      required: true,
    },

    targetId: {
      type: Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },

    action: {
      type: String,
      enum: ["like", "pass"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// A user can swipe on a profile only once.
swipeSchema.index(
  { swiperId: 1, targetId: 1 },
  { unique: true }
);

const Swipe: Model<ISwipe> =
  mongoose.models.Swipe ||
  mongoose.model<ISwipe>("Swipe", swipeSchema);

export default Swipe;