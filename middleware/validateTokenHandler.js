import expressAsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";

const validateToken = expressAsyncHandler(async (req, res, next) => {

    let token;
    let authHeader = req.header('Authorization') || req.header('authHeader'); //req.get('Authorization') || req.get('authHeader');

    if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];

        jwt.verify(token, process.env.ACCESS_TOKEN_KEY, (err, decoded) =>{
            if(err){
                return res.status(401).json({ message: 'No token, authorization denied' });
            }
            req.user = decoded;
            // console.log( "decoded => ", decoded);
            // console.log( "Logged In User => ", req.user);
            next();

        })

        if(!token){
            return res.status(401).json({ message: 'User is not authorized or token is missing' });
        }

    }else {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }


})


export default validateToken;




