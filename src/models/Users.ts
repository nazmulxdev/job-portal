import { model, models, Schema } from "mongoose";
import { IUser } from "../types/users.types";

const userSchema = new Schema<IUser>(
  {
    userName: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, default: "user" },
  },
  {
    timestamps: true,
  },
);

const User = models?.User || model<IUser>("users", userSchema);

export default User;
