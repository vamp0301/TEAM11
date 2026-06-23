const validateUser = (data) => {
  const errors = [];

  // Name Validation
  if (!data.name || data.name.trim().length < 2) {
    errors.push("Name must contain at least 2 characters");
  }

  // Age Validation
  if (
    data.age === undefined ||
    data.age < 0 ||
    data.age > 120
  ) {
    errors.push("Age must be between 0 and 120");
  }

  // DOB Validation
  if (!data.dob || data.dob.trim() === "") {
    errors.push("Date of birth is required");
  }

  // Address Validation
  if (!data.address || data.address.trim() === "") {
    errors.push("Address is required");
  }

  // Phone Number Validation
  if (data.phoneNumber) {
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(data.phoneNumber)) {
      errors.push("Phone number must contain exactly 10 digits");
    }
  }

  // Email Validation
  if (data.email) {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(data.email)) {
      errors.push("Invalid email format");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = validateUser;