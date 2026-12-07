import * as yup from "yup";

export const MOODS = [
  { value: "great", emoji: "😄", label: "Great" },
  { value: "good", emoji: "🙂", label: "Good" },
  { value: "okay", emoji: "😐", label: "Okay" },
  { value: "bad", emoji: "🙁", label: "Bad" },
  { value: "awful", emoji: "😢", label: "Awful" },
];

export const journalSchema = yup.object({
  mood: yup
    .string()
    .oneOf(
      MOODS.map((m) => m.value),
      "Choose your mood",
    )
    .required("Choose your mood"),
  content: yup
    .string()
    .trim()
    .min(3, "Write at least a few words")
    .required("Write something"),
});
