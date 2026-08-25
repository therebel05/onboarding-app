import { useFormik } from "formik";
import * as Yup from "yup";

import { Box, Button, TextField, Typography } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import {
  completeOnboarding,
  nextStep,
  previousStep,
  updatePaymentInfo,
} from "../../features/onboarding/onboardingSlice";

const validationSchema = Yup.object({
  cardNumber: Yup.string()
    .required("Card number is required")
    .matches(/^\d{16}$/, "Card number must be 16 digits"),

  expiryDate: Yup.string()
    .required("Expiry date is required")
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format should be MM/YY"),

  cvv: Yup.string()
    .required("CVV is required")
    .matches(/^\d{3}$/, "CVV must be 3 digits"),
});

export default function PaymentForm() {
  const dispatch = useAppDispatch();

  const paymentInfo = useAppSelector((state) => state.onboarding.paymentInfo);

  const formik = useFormik({
    initialValues: paymentInfo,

    enableReinitialize: true,

    validationSchema,

    onSubmit: (values) => {
      dispatch(updatePaymentInfo(values));

      dispatch(completeOnboarding());

      dispatch(nextStep());
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Typography variant="h5" gutterBottom>
        Payment Information
      </Typography>

      <TextField
        fullWidth
        margin="normal"
        label="Card Number"
        name="cardNumber"
        value={formik.values.cardNumber}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.cardNumber && Boolean(formik.errors.cardNumber)}
        helperText={formik.touched.cardNumber && formik.errors.cardNumber}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Expiry Date (MM/YY)"
        name="expiryDate"
        value={formik.values.expiryDate}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.expiryDate && Boolean(formik.errors.expiryDate)}
        helperText={formik.touched.expiryDate && formik.errors.expiryDate}
      />

      <TextField
        fullWidth
        margin="normal"
        label="CVV"
        name="cvv"
        value={formik.values.cvv}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.cvv && Boolean(formik.errors.cvv)}
        helperText={formik.touched.cvv && formik.errors.cvv}
      />

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
        <Button
          type="button"
          variant="outlined"
          onClick={() => dispatch(previousStep())}
        >
          Previous
        </Button>

        <Button type="submit" variant="contained">
          Finish
        </Button>
      </Box>
    </form>
  );
}
