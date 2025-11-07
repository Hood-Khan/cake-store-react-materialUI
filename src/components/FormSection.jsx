import { Box, Button, TextField, Typography } from "@mui/material";
import React from "react";
import { useFormik } from "formik"
import * as yup from "yup"

function FormSection() {
    const formik = useFormik({
        initialValues:{
            firstName: "",
            lastName: "",
            phoneNumber: "",
            message: ""
        },

        validationSchema:yup.object({
            firstName:yup.string().required('FirstName is Required'),
            lastName:yup.string().required('LastName is Required'),
            phoneNumber:yup.string().required('Phone Number is Required'),
            message:yup.string().required('Required'),
        }),
        onSubmit: (values)=>{
            console.log('form submitted', values)
        }
    })
  return (
    <div>
      <Typography variant="h5" mt={6} mb={6}>
        Contact Us -
      </Typography>
      <Box component="form" onSubmit={formik.handleSubmit}>
  
  {/* Row for first 3 fields */}
  <Box
  sx={{
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    justifyContent: "space-between",
  }}
>
  <TextField
    label="First Name"
    variant="outlined"
    name="firstName"
    onChange={formik.handleChange}
    error={Boolean(formik.errors.firstName)}
    helperText={formik.errors.firstName}
    sx={{ flex: "1 1 calc(33% - 16px)" }}
  />

  <TextField
    label="Last Name"
    variant="outlined"
    name="lastName"
    onChange={formik.handleChange}
    error={Boolean(formik.errors.lastName)}
    helperText={formik.errors.lastName}
    sx={{ flex: "1 1 calc(33% - 16px)" }}
  />

  <TextField
    label="Phone Number"
    type="number"
    variant="outlined"
    name="phoneNumber"
    onChange={formik.handleChange}
    error={Boolean(formik.errors.phoneNumber)}
    helperText={formik.errors.phoneNumber}
    sx={{ flex: "1 1 calc(33% - 16px)" }}
  />
</Box>


  {/* Message field full width */}
  <TextField
    label="Message"
    type="text"
    variant="outlined"
    sx={{ mt: 2 }}
    multiline
    rows={4}
    fullWidth
    name="message"
    onChange={formik.handleChange}
    error={Boolean(formik.errors.message)}
    helperText={formik.errors.message}
  />

  <Button size="large" variant="contained" type="submit" sx={{ mt: 2 }}>
    Send
  </Button>
  
</Box>

    </div>
  );
}

export default FormSection;
