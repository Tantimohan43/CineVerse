import {body} from 'express-validator'

export const  RegistorValidation=[
    body('username')
    .notEmpty().withMessage('Name is Required')
    .isLength({min:3}).withMessage('Name must be at least 3 characters'),

    body('email')
    .isEmail().withMessage('Enter a valid email'),

    body('password')
    .isLength({min:6}).withMessage('Password must be at least 6 characters')
];
