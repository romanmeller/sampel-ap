import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Alert } from '@mui/material';
import { LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { FormInput } from './FormInput';

type FormData = {
  login: string;
  password: string;
};

export const LoginForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors, touchedFields, isValid } } = useForm<FormData>({
    mode: 'onChange',
  });

  const validateLogin = (value: string) => {
    if (!value) return 'Логин обязателен';
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return 'Пароль обязателен';
    if (value.length < 3) return 'Минимум 3 символа';
    return undefined;
  };

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setError('');
      await login(data.login, data.password);
      onSuccess?.();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {error && <Alert severity="error">{error}</Alert>}

        <FormInput
          label="Логин"
          name="login"
          value={watch('login')}
          onChange={register('login', { validate: validateLogin }).onChange}
          onBlur={register('login').onBlur}
          error={errors.login?.message}
          touched={touchedFields.login}
          required
          disabled={loading}
        />

        <FormInput
          label="Пароль"
          name="password"
          type="password"
          value={watch('password')}
          onChange={register('password', { validate: validatePassword }).onChange}
          onBlur={register('password').onBlur}
          error={errors.password?.message}
          touched={touchedFields.password}
          required
          disabled={loading}
        />

        <Button
          type="submit"
          variant="contained"
          startIcon={loading ? <ButtonLoader /> : <LogIn size={20} />}
          disabled={!isValid || loading}
          fullWidth
        >
          {loading ? 'Вход...' : 'Войти'}
        </Button>
      </Box>
    </form>
  );
};

// Нужно добавить watch из react-hook-form
import { useWatch } from 'react-hook-form';
import { ButtonLoader } from './ButtonLoader';

const watch = (name: string) => {
  return useWatch({ name });
};