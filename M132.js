class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateEmail(email) {
    if (!email.includes("@")) {
        throw new ValidationError("Invalid email address");
    }

    return "Valid email";
}

try {
    console.log(validateEmail("nisha@gmail.com"));
    console.log(validateEmail("nishagmail.com"));
}
catch (error) {
    console.log(`${error.name}: ${error.message}`);
}