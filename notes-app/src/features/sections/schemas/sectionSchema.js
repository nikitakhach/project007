import * as yup from "yup";

export const sectionSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "At least 2 characters")
    .max(30, "Maximum 30 characters")
    .required("Name is required"),
});
