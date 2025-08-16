import {body} from 'express-validator'

export const LoginValidation=[
    body('email')
    .isEmail().withMessage('Enter a valid email'),

    body('password')
    .isLength({min:6}).withMessage('Password must be at least 6 characters')
];
