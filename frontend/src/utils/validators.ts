/**
 * Validation Utility Functions
 * Provides reusable validation logic for forms
 */

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

/**
 * Validate login form
 */
export const validateLoginForm = (email: string, password: string): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email format';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate registration form
 */
export const validateRegisterForm = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string
): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = 'Name is required';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email format';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.password = 'Password must contain uppercase, lowercase, and number';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate course form
 */
export const validateCourseForm = (data: any): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!data.title) {
    errors.title = 'Course title is required';
  } else if (data.title.length < 5) {
    errors.title = 'Title must be at least 5 characters';
  }

  if (!data.description) {
    errors.description = 'Description is required';
  } else if (data.description.length < 20) {
    errors.description = 'Description must be at least 20 characters';
  }

  if (!data.category) {
    errors.category = 'Category is required';
  }

  if (!data.level) {
    errors.level = 'Level is required';
  }

  if (!data.class) {
    errors.class = 'Class is required';
  }

  if (data.price === undefined || data.price === null) {
    errors.price = 'Price is required';
  } else if (data.price < 0) {
    errors.price = 'Price must be a positive number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate resource form
 */
export const validateResourceForm = (data: any): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!data.title) {
    errors.title = 'Title is required';
  } else if (data.title.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  }

  if (!data.description) {
    errors.description = 'Description is required';
  }

  if (!data.class) {
    errors.class = 'Class is required';
  }

  if (!data.subject) {
    errors.subject = 'Subject is required';
  }

  if (!data.topic) {
    errors.topic = 'Topic is required';
  }

  if (!data.resourceType) {
    errors.resourceType = 'Resource type is required';
  }

  if (!data.fileUrl) {
    errors.fileUrl = 'File URL is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate URL format
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate phone number (Indian format)
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate price range
 */
export const isValidPriceRange = (min: number, max: number): boolean => {
  return min >= 0 && max >= min;
};
