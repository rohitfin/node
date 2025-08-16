
import express from 'express';
const router = express.Router();

import { getAllContacts, getContactById, addContact, updateContact, deleteContact } from '../controllers/contactController.js';
import validateToken from '../middleware/validateTokenHandler.js';

router.use(validateToken); // validate all the route

router.route('/').get(getAllContacts).post(getAllContacts);

router.route('/:id').get(getContactById).put(updateContact).delete(deleteContact)

router.route('/add').post(addContact);

// router.route('/:id').put(updateContact);

// router.route('/:id').delete(deleteContact);




export default router;