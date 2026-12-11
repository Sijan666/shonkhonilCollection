import { z } from "zod";

const bangladeshiPhonePattern = /^(?:\+8801|01)[3-9]\d{8}$/;
const walletNumberPattern = /^01[3-9]\d{8}$/;

function isValidCardNumber(value) {
  const digits = String(value || "").replace(/\s/g, "");
  if (!/^\d{16}$/.test(digits)) return false;

  let sum = 0;
  let doubleDigit = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }

  return sum % 10 === 0;
}

export const checkoutSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name (at least 2 characters)."),
    email: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || z.string().email().safeParse(value).success,
        "Enter a valid email address.",
      ),
    phone: z
      .string()
      .trim()
      .regex(
        bangladeshiPhonePattern,
        "Enter a valid Bangladeshi phone number.",
      ),
    district: z.string().trim().min(1, "Choose a district or city."),
    area: z.string().trim().min(1, "Enter an area or thana."),
    streetAddress: z
      .string()
      .trim()
      .min(5, "Enter a complete street address."),
    deliveryNote: z.string().optional(),
    paymentMethod: z.enum(["cod", "bkash", "nagad", "card"]),
    walletNumber: z.string().optional(),
    transactionId: z.string().optional(),
    cardholderName: z.string().optional(),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
  })
  .superRefine((data, context) => {
    if (data.paymentMethod === "bkash" || data.paymentMethod === "nagad") {
      if (!walletNumberPattern.test(data.walletNumber || "")) {
        context.addIssue({
          code: "custom",
          path: ["walletNumber"],
          message: "Enter a valid 11-digit Bangladeshi wallet number.",
        });
      }

      if (!String(data.transactionId || "").trim()) {
        context.addIssue({
          code: "custom",
          path: ["transactionId"],
          message: "Enter the transaction ID for your payment.",
        });
      }
    }

    if (data.paymentMethod === "card") {
      if (String(data.cardholderName || "").trim().length < 2) {
        context.addIssue({
          code: "custom",
          path: ["cardholderName"],
          message: "Enter the name shown on the card.",
        });
      }

      if (!isValidCardNumber(data.cardNumber)) {
        context.addIssue({
          code: "custom",
          path: ["cardNumber"],
          message: "Enter a valid 16-digit card number.",
        });
      }

      const expiry = String(data.cardExpiry || "");
      const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
      const currentDate = new Date();
      const expiryMonth = expiryMatch ? Number(expiryMatch[1]) : 0;
      const expiryYear = expiryMatch ? 2000 + Number(expiryMatch[2]) : 0;
      const hasExpired = expiryMatch && (
        expiryYear < currentDate.getFullYear() ||
        (expiryYear === currentDate.getFullYear() &&
          expiryMonth < currentDate.getMonth() + 1)
      );
      if (!expiryMatch || hasExpired) {
        context.addIssue({
          code: "custom",
          path: ["cardExpiry"],
          message: hasExpired
            ? "This card has expired."
            : "Enter the expiry date in MM/YY format.",
        });
      }

      if (!/^\d{3}$/.test(String(data.cardCvv || ""))) {
        context.addIssue({
          code: "custom",
          path: ["cardCvv"],
          message: "Enter the 3-digit security code.",
        });
      }
    }
  });
