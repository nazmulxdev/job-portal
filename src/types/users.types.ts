import mongoose from "mongoose";

export interface IUser {
  userName: string;
  fullName: string;
  email: string;
  password: string;
  _id?: mongoose.Types.ObjectId;
  role: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}
