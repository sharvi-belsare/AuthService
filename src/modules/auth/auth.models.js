import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      trim: true,
      minlength: 2,
      maxlength: 15,
      required: [true, "First name is required"],
    },
    last_name: {
      type: String,
      trim: true,
      minlength: 2,
      maxlength: 15,
      required: [true, "Last name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    password: {
      type: String,
      minlength: 8,
      maxlength: 50,
      required: [true, "Password is required"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    verificationToken: {
      type: String,
      select: false,
    },
    refreshToken: {
      type: String,
      select: false,
    },
    resetpasswordToken: {
      type: String,
      select: false,
    },
    resetpasswordExpires: {
      type: Date,
      select: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    deletedAt: {
        type: Date,
        default: null,
    }
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next){
    if(this.isModified("password")) return next ();
    this.password = await bcrypt.hash(this.password, 12);
    next();
})

userSchema.method.comparePassword = async function (clearTextPassword) {
    return bcrypt.compare(clearTextPassword, this.password);
}


export default mongoose.model("users", userSchema);
