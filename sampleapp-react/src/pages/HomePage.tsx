import { Container, Typography, Box, Paper, Avatar, Button } from '@mui/material';
import { Home, Users, Sparkles, LogIn, UserPlus, Loader2, Table2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';


export const HomePage = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        {user ? (
          <>
            <Typography variant="h2" gutterBottom>
              Добро пожаловать, {user.login}!
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              ID: {user.id} • {user.name || 'Без имени'}
            </Typography>
          </>
        ) : (
          <Typography variant="h2" gutterBottom>
            Добро пожаловать!
          </Typography>
        )}

        {!user && (
          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" startIcon={<LogIn size={20} />} onClick={() => navigate('/login')}>
              Войти
            </Button>
            <Button variant="outlined" startIcon={<UserPlus size={20} />} onClick={() => navigate('/register')}>
              Регистрация
            </Button>

            <Button variant="outlined" startIcon={<Loader2 size={20} />} onClick={() => navigate('/loading-demo')} sx={{ mt: 2 }}>
                Демо лоадера
            </Button>

            <Button
              variant="outlined"
              startIcon={<Table2 size={20} />}
              onClick={() => navigate('/table-demo')}
            >
              Демо таблицы
            </Button>
          </Box>
        )}

        {user && token && (
          <Box mt={3} p={2} bgcolor="#f5f5f5" borderRadius={1}>
            <Typography variant="caption" display="block" color="text.secondary">
              JWT токен активен
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};