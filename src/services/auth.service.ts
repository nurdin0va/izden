import { pool } from "../plugins/pg";
import bcrypt from "bcryptjs";
import { apiErrors } from "../utils/apiError";
import { generateToken } from "../utils/generateToken";
import jwt from "jsonwebtoken";

const refresh_key = process.env.JWT_REFRESH_SECRET || "refresh-14";

export const registerService = async (
  email: string,
  password: string,
  name: string,
  surname: string,
  avatar: string,
  extra: any = {}
) => {
  if (
    !email ||
    !password ||
    !name ||
    !surname ||
    !extra.orcid ||
    !extra.academicTitle ||
    !extra.university ||
    !extra.faculty ||
    !extra.division ||
    !extra.department ||
    !extra.fieldOfScience
  ) {
    throw apiErrors.badRequest("Бардык талааларды толтуруңуз");
  }

  if (!email.toLowerCase().endsWith("@gmail.com")) {
    throw apiErrors.badRequest("Электрондук почта @gmail.com менен бүтүшү керек");
  }

  if (password.length < 6) {
    throw apiErrors.badRequest("Купуя сөз 6 символдон аз болбошу керек");
  }

  const existingUser = await pool.query(
    `SELECT id FROM users WHERE email=$1`,
    [email]
  );

  if (existingUser.rows.length > 0) {
    throw apiErrors.badRequest("Бул email мурунтан бар");
  }

  const hashedPassword = await bcrypt.hash(password, 8);

  const response = await pool.query(
    `
    INSERT INTO users
    (email, password, name, surname, avatar, orcid, academic_title, university, faculty, division, department, field_of_science)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    RETURNING email, name, avatar, id
    `,
    [
      email, 
      hashedPassword, 
      name, 
      surname, 
      avatar || '', 
      extra.orcid || '',
      extra.academicTitle || '',
      extra.university || '',
      extra.faculty || '',
      extra.division || '',
      extra.department || '',
      extra.fieldOfScience || ''
    ],
  );
  return response.rows[0];
};

export const loginService = async (
  email: string,
  password: string,
) => {
  const response = await pool.query(
    `
    SELECT * FROM users
    WHERE email=$1
    `,
    [email],
  );

  const user = response.rows[0];
  if (!user) throw apiErrors.unAuthorized("Email катталган эмес");

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw apiErrors.badRequest("Купуя сөз туура эмес");

  const tokens = generateToken({
    email,
    id: user.id,
    avatar: user.avatar,
    role: user.role || 'user',
    name: user.name,
  });

  await pool.query(
    `
    UPDATE users
    SET refresh_token = $1
    WHERE id = $2
    `,
    [tokens.refreshToken, user.id],
  );

  return {
    user: {
      email,
      role: user.role || 'user',
      name: user.name,
      avatar: user.avatar,
      id: user.id,
    },
    ...tokens,
  };
};

export const refreshService = async (refreshToken: string) => {
  if (!refreshToken) throw apiErrors.unAuthorized("Токен мөөнөтү бүткөн");

  let decoded: any;
  try {
    decoded = jwt.verify(refreshToken, refresh_key);
  } catch (error) {
    throw apiErrors.unAuthorized("Жараксыз токен");
  }

  const response = await pool.query(
    `
    SELECT * FROM users
    WHERE id = $1
    `,
    [decoded.id],
  );

  const user = response.rows[0];
  if (!user || user.refresh_token !== refreshToken)
    throw apiErrors.unAuthorized("Уруксат берилген жок");

  const tokens = generateToken({
    email: user.email,
    id: user.id,
    avatar: user.avatar,
    role: user.role || 'user',
    name: user.name,
  });

  await pool.query(
    `
    UPDATE users
    SET refresh_token = $1
    WHERE id = $2
    `,
    [tokens.refreshToken, user.id],
  );
  return tokens;
};

export const logOutService = async (refreshToken: string) => {
  const response = await pool.query(
    `
    UPDATE users
    SET refresh_token = NULL
    WHERE refresh_token = $1
    RETURNING email
    `,
    [refreshToken],
  );
  return response.rows[0]?.email;
};
