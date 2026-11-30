import mongoose, { Schema, Model } from "mongoose";

export interface IProfile {
  name: string;
  age: number;
  photo: string;
  bio: string;
  location: string;
  interests: string[];
  likedCurrentUser: boolean;
}

const profileSchema = new Schema<IProfile>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 18,
    },

    photo: {
      type: String,
      required: true,
    },

    bio: {
      type: String,
      required: true,
      maxlength: 200,
    },

    location: {
      type: String,
      required: true,
    },

    interests: {
      type: [String],
      default: [],
    },

    // Internal demo data. Never expose through API.
    likedCurrentUser: {
      type: Boolean,
      default: false,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

const Profile: Model<IProfile> =
  mongoose.models.Profile ||
  mongoose.model<IProfile>("Profile", profileSchema);

export default Profile;