export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email) {
    return 'El email es requerido';
  }
  
  if (!emailRegex.test(email)) {
    return 'Por favor ingresa un email válido';
  }
  
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'La contraseña es requerida';
  }
  
  if (password.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres';
  }
  
  if (password.length > 50) {
    return 'La contraseña no puede tener más de 50 caracteres';
  }
  
  return '';
};

export const validateRequired = (value, fieldName) => {
  if (!value || value.trim() === '') {
    return `${fieldName} es requerido`;
  }
  return '';
};

export const validateForm = (formData, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const rule = rules[field];
    const value = formData[field];
    
    if (rule.required) {
      const error = validateRequired(value, rule.label || field);
      if (error) {
        errors[field] = error;
        return;
      }
    }
    
    if (rule.type === 'email') {
      const error = validateEmail(value);
      if (error) {
        errors[field] = error;
      }
    }
    
    if (rule.type === 'password') {
      const error = validatePassword(value);
      if (error) {
        errors[field] = error;
      }
    }
    
    if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = `${rule.label || field} debe tener al menos ${rule.minLength} caracteres`;
    }
    
    if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = `${rule.label || field} no puede tener más de ${rule.maxLength} caracteres`;
    }
  });
  
  return errors;
};