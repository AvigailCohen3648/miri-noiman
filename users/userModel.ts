import mongoose, { Schema } from "mongoose";

export interface Iuser {
  userId: string;
  name: string;
  birthDate: Date;
  age?: number;
}

const userSchema = new Schema<Iuser>({
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  birthDate: { type: Date, required: true },
});

userSchema.virtual("age").get(function () {
  const currentYear = new Date().getFullYear();
  const birthYear = this.birthDate.getFullYear();
  const age = currentYear - birthYear;
  return age;
});
userSchema.set("toJSON", { virtuals: true });
export const userModel = mongoose.model<Iuser>("User", userSchema);
