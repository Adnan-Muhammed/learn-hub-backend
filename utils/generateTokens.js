// backend/utils/generateTokens.js
import jwt from "jsonwebtoken";

export const generateAccessToken = (userId, role) => {
  return jwt.sign(
    { 
      userId, 
      role,
      type: "access"
    }, 
    process.env.ACCESS_TOKEN_SECRET, 
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "30s",
    }
  );
};

export const generateRefreshToken = (userId, role) => {

  console.log('refresh invoked');
  console.log('refresh invoked');
  console.log('refresh invoked');
  
  return jwt.sign(
    { 
      userId, 
      role,
      type: "refresh"
    }, 
    process.env.REFRESH_TOKEN_SECRET, 
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "1m",
    }
  );
};