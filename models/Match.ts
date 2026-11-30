import mongoose, { Schema, Model } from "mongoose";

export interface IMatch {
  userId: string;
  profileId: mongoose.Types.ObjectId;
  matchKey: string;
  createdAt: Date;
  updatedAt: Date;
}

const matchSchema = new Schema<IMatch>(
  {
    userId: {
      type: String,
      required: true,
    },

    profileId: {
      type: Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },

    matchKey: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const Match: Model<IMatch> =
  mongoose.models.Match ||
  mongoose.model<IMatch>("Match", matchSchema);

export default Match;
