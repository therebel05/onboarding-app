import { useFormik } from "formik";
import * as Yup from "yup";

import { Box, Button, TextField, Typography } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import {
  updatePersonalProfile,
  nextStep,
} from "../../features/onboarding/onboardingSlice";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),

  age: Yup.number().required("Age is required").positive().integer(),

  email: Yup.string().email("Invalid email").required("Email is required"),
});

export default function PersonalProfileForm() {
  const dispatch = useAppDispatch();

  const profile = useAppSelector((state) => state.onboarding.personalProfile);

  const formik = useFormik({
    initialValues: profile,

    enableReinitialize: true,

    validationSchema,

    onSubmit: (values) => {
      dispatch(updatePersonalProfile(values));

      dispatch(nextStep());
    },
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      formik.setFieldValue("profilePicture", reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Typography variant="h5" gutterBottom>
        Personal Profile
      </Typography>

      <TextField
        fullWidth
        margin="normal"
        label="Name"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.name && Boolean(formik.errors.name)}
        helperText={formik.touched.name && formik.errors.name}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Age"
        name="age"
        type="number"
        value={formik.values.age}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.age && Boolean(formik.errors.age)}
        helperText={formik.touched.age && formik.errors.age}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Email"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />

      <Box sx={{ mt: 2 }}>
        <input type="file" accept="image/*" onChange={handleFileUpload} />
      </Box>

      {formik.values.profilePicture && (
        <Box sx={{ mt: 2 }}>
          <img
            src={formik.values.profilePicture}
            alt="Profile Preview"
            width={120}
          />
        </Box>
      )}

      <Button sx={{ mt: 3 }} variant="contained" type="submit">
        Next
      </Button>
    </form>
  );
}
