import { FieldArray, Form, Formik } from "formik";
import * as Yup from "yup";

import { Box, Button, IconButton, TextField, Typography } from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import {
  nextStep,
  previousStep,
  updateFavoriteSongs,
} from "../../features/onboarding/onboardingSlice";

const validationSchema = Yup.object({
  songs: Yup.array()
    .of(Yup.string().required("Song name is required"))
    .min(1, "Add at least one song"),
});

export default function FavoriteSongsForm() {
  const dispatch = useAppDispatch();

  const songs = useAppSelector((state) => state.onboarding.favoriteSongs);

  return (
    <Formik
      initialValues={{
        songs: songs.length > 0 ? songs : [""],
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        dispatch(updateFavoriteSongs(values.songs));
        dispatch(nextStep());
      }}
    >
      {({ values, handleChange, errors, touched }) => (
        <Form>
          <Typography variant="h5" gutterBottom>
            Favorite Songs
          </Typography>

          <FieldArray name="songs">
            {({ push, remove }) => (
              <>
                {values.songs.map((song, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      gap: 2,
                      mt: 2,
                      alignItems: "flex-start",
                    }}
                  >
                    <TextField
                      fullWidth
                      label={`Song ${index + 1}`}
                      name={`songs.${index}`}
                      value={song}
                      onChange={handleChange}
                      error={
                        touched.songs?.[index] &&
                        Boolean(
                          typeof errors.songs !== "string" &&
                          errors.songs?.[index],
                        )
                      }
                      helperText={
                        touched.songs?.[index] &&
                        typeof errors.songs !== "string"
                          ? errors.songs?.[index]
                          : ""
                      }
                    />

                    <IconButton
                      onClick={() => remove(index)}
                      disabled={values.songs.length === 1}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))}

                <Button
                  sx={{ mt: 2 }}
                  variant="outlined"
                  onClick={() => push("")}
                >
                  Add Song
                </Button>
              </>
            )}
          </FieldArray>

          {typeof errors.songs === "string" && (
            <Typography sx={{ mt: 1, color: "error.main" }}>
              {errors.songs}
            </Typography>
          )}

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
            <Button variant="outlined" onClick={() => dispatch(previousStep())}>
              Previous
            </Button>

            <Button type="submit" variant="contained">
              Next
            </Button>
          </Box>
        </Form>
      )}
    </Formik>
  );
}
