"use client";
import { TextField, TextFieldProps } from "@mui/material";

type InputProps = TextFieldProps & {
  errorText?: string;
};

export default function Input({ errorText, ...props }: InputProps) {
  return (
    <TextField
      variant="outlined"
      fullWidth
      margin="normal"
      error={!!errorText}
      helperText={errorText}
      {...props}
    />
  );
}