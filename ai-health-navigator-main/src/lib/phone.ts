export const INDIAN_PHONE_PREFIX = "+91";

export const sanitizeIndianPhoneInput = (input: string): string => {
  return input.replace(/[^\d]/g, "").slice(0, 10);
};

export const isValidIndianPhoneInput = (input: string): boolean => {
  const sanitized = sanitizeIndianPhoneInput(input);
  return sanitized.length === 10;
};

export const toIndianPhoneNumber = (input: string): string => {
  const sanitized = sanitizeIndianPhoneInput(input);
  return `${INDIAN_PHONE_PREFIX}${sanitized}`;
};
