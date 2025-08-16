

import { STATUS_CODES } from '../constants/statusCodes.js';

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;

    switch (statusCode) {
        case STATUS_CODES.OK:
            res.json({ errorType: `${STATUS_CODES.OK} OK`, title: "Request succeeded", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.CREATED:
            res.json({ errorType: `${STATUS_CODES.CREATED} Created`, title: "Resource created successfully", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.ACCEPTED:
            res.json({ errorType: `${STATUS_CODES.ACCEPTED} Accepted`, title: "Request accepted but not yet processed", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.NO_CONTENT:
            res.json({ errorType: `${STATUS_CODES.NO_CONTENT} No Content`, title: "Request successful but no content returned", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.BAD_REQUEST:
            res.json({ errorType: `${STATUS_CODES.BAD_REQUEST} Bad Request`, title: "Missing or invalid input", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.UNAUTHORIZED:
            res.json({ errorType: `${STATUS_CODES.UNAUTHORIZED} Unauthorized`, title: "Authentication required", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.FORBIDDEN:
            res.json({ errorType: `${STATUS_CODES.FORBIDDEN} Forbidden`, title: "Access denied", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.NOT_FOUND:
            res.json({ errorType: `${STATUS_CODES.NOT_FOUND} Not Found`, title: "Resource not found", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.METHOD_NOT_ALLOWED:
            res.json({ errorType: `${STATUS_CODES.METHOD_NOT_ALLOWED} Method Not Allowed`, title: "HTTP method not supported", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.CONFLICT:
            res.json({ errorType: `${STATUS_CODES.CONFLICT} Conflict`, title: "Conflict in the request (e.g., duplicate resource)", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.TOO_MANY_REQUESTS:
            res.json({ errorType: `${STATUS_CODES.TOO_MANY_REQUESTS} Too Many Requests`, title: "Rate limit exceeded", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.INTERNAL_SERVER_ERROR:
            res.json({ errorType: `${STATUS_CODES.INTERNAL_SERVER_ERROR} Internal Server Error`, title: "Something went wrong on the server", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.BAD_GATEWAY:
            res.json({ errorType: `${STATUS_CODES.BAD_GATEWAY} Bad Gateway`, title: "Invalid response from upstream server", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.SERVICE_UNAVAILABLE:
            res.json({ errorType: `${STATUS_CODES.SERVICE_UNAVAILABLE} Service Unavailable`, title: "Server is currently unavailable", message: err.message, stackTrace: err.stack });
            break;
        case STATUS_CODES.GATEWAY_TIMEOUT:
            res.json({ errorType: `${STATUS_CODES.GATEWAY_TIMEOUT} Gateway Timeout`, title: "Server took too long to respond", message: err.message, stackTrace: err.stack });
            break;
        default:
            // console.log("No Error, all good!");
            res.json({ errorType: `${STATUS_CODES.INTERNAL_SERVER_ERROR} Unknown Error`, title: "An unexpected error occurred", message: err.message, stackTrace: err.stack });

            /**
            res.status(constants.INTERNAL_SERVER_ERROR).json({
                errorType: `${constants.INTERNAL_SERVER_ERROR} Unknown Error`,
                title: "An unexpected error occurred",
                message: err.message || "Unknown error",
                stackTrace: err.stack
            });
             */

    }



}


export default errorHandler;