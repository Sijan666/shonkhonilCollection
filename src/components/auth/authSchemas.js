import { z } from "zod";

const bangladeshiPhonePattern = /^(?:\+8801|01)[3-9]\d{8}$/;

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

const identifierSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address or phone number.")
  .refine(
    (value) =>
      z.string().email().safeParse(value).success ||
      bangladeshiPhonePattern.test(value),
    "Enter a valid email address or Bangladeshi phone number.",
  );

export const loginSchema = z.object({
  identifier: identifierSchema,
  password: z.string().min(8, "Password must be at least 8 characters."),
  remember: z.boolean().optional(),
});

export const recoverySchema = z.object({
  identifier: identifierSchema,
});

export const passwordResetSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters)."),
    email: z
      .string()
      .trim()
      .min(1, "Enter your email address.")
      .email("Enter a valid email address."),
    phone: z
      .string()
      .trim()
      .regex(
        bangladeshiPhonePattern,
        "Enter a valid Bangladeshi phone number.",
      ),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
    acceptTerms: z.literal(true, {
      error: () => "Please accept the Terms & Privacy Policy.",
      errorMap: () => ({
        message: "Please accept the Terms & Privacy Policy.",
      }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      bangladeshiPhonePattern,
      "Enter a valid Bangladeshi phone number.",
    ),
  dateOfBirth: z
    .string()
    .optional()
    .refine(
      (value) => !value || isValidIsoDate(value),
      "Enter a valid date.",
    ),
  preferredSize: z.union([
    z.enum(["XS", "S", "M", "L", "XL"]),
    z.literal(""),
  ]),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z
      .string()
      .min(8, "Use at least 8 characters.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmNewPassword: z
      .string()
      .min(1, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match.",
    path: ["confirmNewPassword"],
  });

export const addressSchema = z.object({
  label: z.enum(["Home", "Office"]),
  recipientName: z
    .string()
    .trim()
    .min(2, "Enter the recipient’s name."),
  phone: z
    .string()
    .trim()
    .regex(
      bangladeshiPhonePattern,
      "Enter a valid Bangladeshi phone number.",
    ),
  district: z.string().trim().min(2, "Enter a district or city."),
  streetAddress: z
    .string()
    .trim()
    .min(8, "Enter a complete street address."),
  isDefault: z.boolean(),
});
