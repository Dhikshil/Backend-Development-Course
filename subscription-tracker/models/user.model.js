import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User Name is requred'], 
        trim: true, 
        minLength: 2, 
        maxLength: 50, 
    },
    email: {
        type: String,
        required: [true, 'User Email is required'],
        unique: true,
        trim: true,
        lowerCase: true,
        match: [/\S+@\S+\.\S+/, 'Please fill in a valid email address'],
    },
    password: {
        type: String,
        required: [true, 'User Pame is requred'], 
        minLength: 6, 
    }
}, {timerstamps: true});

const User = mongoose.model('User', userSchema);

export default User;

