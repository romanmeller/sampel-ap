import { Container, Typography, Box, Paper, Avatar, Button } from '@mui/material';
import { Home, Users, Sparkles, LogIn, UserPlus, Loader2, Table2, Server, Bug } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Palette } from 'lucide-react';


export const HomePage = () => {
  useTheme();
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
          <Box
            sx={{
              mt: 3,
              display: 'flex',
              flexWrap: 'wrap',      // кнопки переносятся на новую строку
              gap: 2,                // отступы между кнопками
              justifyContent: 'center',
            }}
          >
            <Button
              variant="contained"
              startIcon={<LogIn size={20} />}
              onClick={() => navigate('/login')}
              sx={{ minWidth: '160px' }}   // минимальная ширина
            >
              Войти
            </Button>
            <Button
              variant="outlined"
              startIcon={<UserPlus size={20} />}
              onClick={() => navigate('/register')}
              sx={{ minWidth: '160px' }}
            >
              Регистрация
            </Button>
            <Button
              variant="outlined"
              startIcon={<Loader2 size={20} />}
              onClick={() => navigate('/loading-demo')}
              sx={{ minWidth: '160px' }}
            >
              Демо лоадера
            </Button>
            <Button
              variant="outlined"
              startIcon={<Table2 size={20} />}
              onClick={() => navigate('/table-demo')}
              sx={{ minWidth: '160px' }}
            >
              Демо таблицы
            </Button>
            <Button
              variant="outlined"
              startIcon={<Server size={20} />}
              onClick={() => navigate('/users-server')}
              sx={{ minWidth: '180px' }}
            >
              Серверная пагинация
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<Bug size={20} />}
              onClick={() => navigate('/error-demo')}
              sx={{ minWidth: '160px' }}
            >
              Демо ошибок
            </Button>
            <Button
              variant="outlined"
              startIcon={<Palette size={20} />}
              onClick={() => navigate('/theme-settings')}
              sx={{ minWidth: '180px' }}
            >
              Настройки темы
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