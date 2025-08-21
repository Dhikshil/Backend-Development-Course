import mongoose from "mongoose";

import { DB_URI, NODE_ENV } from '../config/env.js';

if (!DB_URI) {
    throw new Error('Please define the MANGODB_URI environment variable inside .env<development/production>.local');
}

const connecToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to databse in ${NODE_ENV} mdoe`);
    } catch(error) {
        console.log('ERROR connecting to database: ', error)
        process.exit(1);
    }
}

export default connecToDatabase