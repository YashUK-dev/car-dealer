import bcrypt from "bcryptjs";

// Convert a plain-text password into a secure hash
export const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};

// Compare entered password with the stored hash
export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};
