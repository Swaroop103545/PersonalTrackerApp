import * as Yup from "yup";

const AboutYouSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters")
    .required("Name is required"),
  age: Yup.number()
    .typeError("Age must be a number")
    .min(1, "Too young!")
    .max(120, "Too old!")
    .required("Age is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit phone number")
    .max(10)
    .required("Phone is required"),
  height: Yup.number()
    .typeError("Height must be a number")
    .min(30, "Too short!")
    .max(300, "Too tall!")
    .nullable(),
  weight: Yup.number()
    .typeError("Weight must be a number")
    .min(10, "Too light!")
    .max(500, "Too heavy!")
    .nullable(),
});

const TemplateValidation = Yup.object().shape({
  goalName: Yup.string().required("Goal Name is required"),
  goalDesc: Yup.string().required("Description is required"),
  metric: Yup.string().required("Metric is required"),
  targetValue: Yup.number().required("Target Value is required").positive("Must be positive"),
  deadline: Yup.date().required("Deadline is required"),
});

export { AboutYouSchema, TemplateValidation };
