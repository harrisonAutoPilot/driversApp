import * as yup from "yup";

const phoneRegExp = /^[0-9]*$/;

const loginSchema = yup.object({
    phone: yup.string().required("Phone Number is required").matches(phoneRegExp, "Phone Number is Invalid").min(13, "Phone Number should be exactly 13 digits and start with 234").max(13, "Phone Number should be exactly 13 digits and start with 234"),
    password: yup.string().required("Pin is required").matches(phoneRegExp, "Pin is Invalid").min(4, "Four(4) digit PIN is required")

});

const forgotPinSchema = yup.object({
    phone: yup.string().required("Phone Number is required").matches(phoneRegExp, "Phone Number is Invalid").min(13, "Phone Number should be exactly 13 digits and start with 234").max(13, "Phone Number should be exactly 13 digits and start with 234"),

});
const changePinSchema = yup.object({
    current_password: yup.string().required("Current Pin is required").matches(phoneRegExp, "Pin Digit is Invalid").test('current_password', 'Pin should be exactly 4 digits', val => val?.length === 4),
    new_password: yup.string().required("Pin is required").matches(phoneRegExp, "Pin Digit is Invalid").test('new_password', 'Pin should be exactly 4 digits', val => val?.length === 4),
    retype_password: yup.string().required("Pin is required").matches(phoneRegExp, "Pin Digit is Invalid").oneOf([yup.ref('new_password'), null], 'Pins must match'),
});

export { loginSchema, forgotPinSchema, changePinSchema}
