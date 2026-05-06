import jwt from "jsonwebtoken";

interface IPayload {
  email: string;
  id: number | string;
  role: string;
  name: string;
  avatar: string;
}

const access_key = process.env.JWT_ACCESS_SECRET || "access-14";
const refresh_key = process.env.JWT_REFRESH_SECRET || "refresh-14";

export const generateToken = (payload: IPayload) => {
  const accessToken = jwt.sign(payload, access_key, { expiresIn: "15m" });
  const refreshToken = jwt.sign(payload, refresh_key, { expiresIn: "7d" });

  return {
    accessToken,
    refreshToken,
  };
};
