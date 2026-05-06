import { z } from "zod";

export const registerSchema = z.object({
  email: z.string()
    .trim()
    .toLowerCase()
    .email("Некорректный email")
    .endsWith("@gmail.com", "Электронная почта должна заканчиваться на @gmail.com")
    .min(1, "Email обязателен"),

  password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),

  name: z.string().min(1, "Введите имя"),

  surname: z.string().min(1, "Введите фамилию"),

  academicTitle: z.string().min(1, "Введите учёную степень"),

  university: z.string().min(1, "Введите университет"),

  faculty: z.string().min(1, "Введите факультет"),

  division: z.string().min(1, "Введите отделение"),

  department: z.string().min(1, "Введите кафедру"),

  fieldOfScience: z.string().min(1, "Введите научную область"),

  orcid: z.string()
    .regex(/^\d{4}-\d{4}-\d{4}-\d{4}$/, "Формат ORCID: 0000-0000-0000-0000")
    .min(1, "ORCID обязателен"),
});

export const loginSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(1, "Пароль обязателен"),
});