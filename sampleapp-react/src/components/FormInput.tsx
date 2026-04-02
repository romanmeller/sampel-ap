import { useState } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { type UseFormRegister } from 'react-hook-form';

type FormInputProps = {
  label: string;
  name: string;
  type?: string;
  register: UseFormRegister<any>;
  validation?: (value: string) => string | undefined;
  error?: string;
  touched?: boolean;
  required?: boolean;
  disabled?: boolean;
};

export const FormInput = ({
  label,
  name,
  type = 'text',
  register,
  validation,
  error,
  touched,
  required,
  disabled,
}: FormInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const fieldType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const endAdornment = isPassword ? (
    <InputAdornment position="end">
      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={disabled}>
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </IconButton>
    </InputAdornment>
  ) : null;

  const registerOptions = validation ? { validate: validation } : {};

  return (
    <TextField
      fullWidth
      label={label}
      type={fieldType}
      error={touched && !!error}
      helperText={touched && error}
      required={required}
      disabled={disabled}
      InputProps={endAdornment ? { endAdornment } : undefined}
      {...register(name, registerOptions)}
    />
  );
};