import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { RegisterForm } from '../components/RegisterForm';
import { PreventUnsavedChanges } from '../components/guards/PreventUnsavedChanges';

export const RegisterPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/login', { state: { registered: true } });
  };

  return (
    <PreventUnsavedChanges isDirty={false}>
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
            <UserPlus size={48} color="#3f51b5" />
            <Typography variant="h4" sx={{ mt: 2 }}>Регистрация</Typography>
          </Box>

          <RegisterForm onSuccess={handleSuccess} />

          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Уже есть аккаунт?{' '}
              <Button color="primary" onClick={() => navigate('/login')}>
                Войти
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </PreventUnsavedChanges>
  );
};