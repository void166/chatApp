import jwt from 'jsonwebtoken';
import { config } from '../config/config';


const {JWT_SECRET}= config;


export const generateUserToken = (userId: string)=>{
    return jwt.sign({userId}, JWT_SECRET, { expiresIn: "1d"});
}