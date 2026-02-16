import React, {useState} from 'react';
import SignupForm from './SignupForm'; // Import ang UI

function SignupContainer() {
    // States
    const [showPassword, setShowPassword] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});

    // Toggle password visibility
    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    // Handle input changes
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Clear error for this field
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }

        // Hide success message when typing
        if (showSuccess) {
            setShowSuccess(false);
        }
    };

    const validationRules = {
        required: (fieldName) => (value) => {
            return !value?.trim() ? `${fieldName} is required` : null;
        },
        email: (value) => {
            if (!value) return null;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return !emailRegex.test(value) ? 'Enter a valid email address' : null;
        },
        minLength: (min) => (value) => {
            return value?.length < min ? `Minimum ${min} characters required` : null;
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // First Name
        const firstNameError = validationRules.required('First Name')(formData.firstName);
        if (firstNameError) newErrors.firstName = firstNameError;

        // Last Name
        const lastNameError = validationRules.required('Last Name')(formData.lastName);
        if (lastNameError) newErrors.lastName = lastNameError;

        // Email
        const emailRequiredError = validationRules.required('Email')(formData.email);
        if (emailRequiredError) {
            newErrors.email = emailRequiredError;
        } else {
            const emailFormatError = validationRules.email(formData.email);
            if (emailFormatError) newErrors.email = emailFormatError;
        }

        // Password
        const passwordRequiredError = validationRules.required('Password')(formData.password);
        if (passwordRequiredError) {
            newErrors.password = passwordRequiredError;
        } else {
            const passwordMinError = validationRules.minLength(6)(formData.password);
            if (passwordMinError) newErrors.password = passwordMinError;
        }


        return newErrors;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            // Success
            setShowSuccess(true);
            console.log('SUCCESS! Form data:', formData);

            // Clear form
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                password: ''
            });
            setErrors({});

            // Auto-hide success message
            setTimeout(() => {
                setShowSuccess(false);
            }, 3000);
        } else {
            // May error
            setErrors(newErrors);
            setShowSuccess(false);
        }
    };


    // I-pass ang lahat ng props sa UI component
    return (
        <SignupForm
            formData={formData}
            errors={errors}
            showPassword={showPassword}
            showSuccess={showSuccess}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            togglePassword={togglePassword}
        />
    );
}

export default SignupContainer;