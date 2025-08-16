import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
    {
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User", // reference of the modal
        },
        name: {
            type: String,
            required: [true, "Please add the contact name"]
        },
        email: {
            type: String,
            required: [true, "Please add the email"]
        }

    },
    {
        timestamps: true
    }
)

export const Contact = mongoose.model('Contact', ContactSchema);