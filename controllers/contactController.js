
import expressAsyncHandler from "express-async-handler";
import { Contact } from "../models/contact.model.js";

// @desc Get All Contact
// @route Get contacts
// @access Private
export const getAllContacts = expressAsyncHandler(async (req, res) => {
    const contacts = await Contact.find({ createdBy: req.user.id }); // only created owner, data will return
    res.status(200).json(contacts);
})
/*
// without express async handler - handled manually
export const getAllContacts = async (req, res) => {
    try {
        res.status(200).json({
            message: '👤 All Contacts',
        });
    } catch (error) {
        next(error);
    }
}
*/

// @desc Get Contact by id
// @route Get contacts/:id
// @access Private
export const getContactById = expressAsyncHandler(async (req, res) => {
    const contactId = req.params.id;
    // const contact = await Contact.findById(contactId)
    const contact = await Contact.findOne({
        _id: contactId,
        createdBy: req.user.id
    }).populate("createdBy", "userName email");

    if (!contact) {
        return res.status(404).json({ message: '❌ Contact not found or access denied' });
    }

    res.status(200).json({
        message: `📞 Contact ID: ${contactId}`,
        contact,
    });

})

// @desc Add Contact
// @route POST contacts/add
// @access Private
export const addContact = expressAsyncHandler(async (req, res) => {
    const contactData = req.body;
    const { name, email } = contactData;
    if (!name || !email) {
        return res.status(400).json({ message: '❌ Name and Email are required' });
    }
    const newContact = await Contact.create({ ...contactData, createdBy: req.user.id });
    res.status(201).json({
        message: '✅ Contact Added',
        contact: newContact
    });
})

// @desc Update Contact
// @route PUT contact/:id
// @access Private
export const updateContact = expressAsyncHandler(async (req, res) => {
    const contactId = req.params.id;
    // const contact = await Contact.findById(contactId);
    const contact = await Contact.findOne({
        _id: contactId,
        createdBy: req.user.id
    })

    if (!contact) {
        return res.status(404).json({ message: '❌ Contact not found or access denied' });
    }

    // const updatedData = await Contact.findByIdAndUpdate(contactId, req.body, { new: true });
    const updatedData = await Contact.findOneAndUpdate(
        { _id: contactId, createdBy: req.user.id },
        req.body,
        { new: true }
    );

    res.status(200).json({
        message: `✅ Contact ID: ${contactId} Updated`,
        updatedContact: updatedData
    });
})

// @desc Delete Contact
// @route DELETE contacts/:id
// @access Private
export const deleteContact = expressAsyncHandler(async (req, res) => {
    const contactId = req.params.id;
    // const contactIndex = await Contact.findByIdAndDelete(contactId);
    const contactIndex = await Contact.findOneAndDelete({
        _id: contactId,
        createdBy: req.user.id
    })
    if (!contactIndex) {
        return res.status(404).json({ message: '❌ Contact Not Found' });
    }

    res.status(200).json({
        message: `❌ Contact ID: ${contactId} Deleted`
    });
})

















