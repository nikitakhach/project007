import * as yup from "yup";

export const noteSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(2, "At least 2 characters")
    .max(100, "Maximum 100 characters")
    .required("Title is required"),
  content: yup.string().trim().required("Content is required"),
  visibility: yup
    .string()
    .oneOf(["public", "private"])
    .required("Choose visibility"),
  sectionId: yup.string().nullable(),
});
