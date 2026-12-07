import * as yup from "yup";

export const todoSchema = yup.object({
  text: yup
    .string()
    .trim()
    .min(2, "At least 2 characters")
    .max(120, "Maximum 120 characters")
    .required("Task text is required"),
});
