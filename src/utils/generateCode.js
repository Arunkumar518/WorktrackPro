export const generateUniqueCode = (ownerName) => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substr(2, 5);
  const nameCode = ownerName.substr(0, 3).toUpperCase();
  return `${nameCode}-${timestamp}-${randomStr}`.toUpperCase();
};

export const validateOwnerCode = (code) => {
  return code && code.length >= 8 && code.includes('-');
};

export const generateEmployeeId = (ownerCode) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `EMP-${ownerCode}-${randomNum}`;
};