import dotenv from "dotenv"
dotenv.config({
    path:"./.env",
    quiet:true
});

export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES = process.env.JWT_EXPIRES;