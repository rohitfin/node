import express from "express";
const router = express.Router();
import validateToken from "../middleware/validateTokenHandler.js"

import { getAllUser, getUser, registerUser, updateUser, getCurrentUser, getLoginUser } from '../controllers/userController.js';

router.route('/').get(getAllUser);
router.route('/:id').get(validateToken, getUser) //.post(getUser).put(updateUser); //.delete(deleteUser);

router.route('/profile').post(getAllUser);

// router.post('/login', (req, res) => {
//   res.send('📸 User login');
// });
router.route('/login').post(getLoginUser);

router.route('/current').post(validateToken, getCurrentUser);
router.route('/register').post(registerUser);

// module.exports = router;

export default router;
