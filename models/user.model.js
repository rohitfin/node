import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: [true, "Please add the contact name"]
        },
        email: {
            type: String,
            required: [true, "Please add the email"],
            unique: [true, "Email address already taken"]
        },
        password: {
            type: String,
            required: [true, "Please add user password"]
        }

    },
    {
        timestamps: true
    }
)

export const User = mongoose.model('User', UserSchema);