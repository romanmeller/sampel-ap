import { Container, Paper, Typography, Box, Button, Alert } from '@mui/material';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const ServerErrorPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const error = location.state?.error;

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <Box display="flex" justifyContent="center" mb={3}>
          <AlertTriangle size={80} color="#f44336" />
        </Box>

        <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: '#f44336' }}>
          500
        </Typography>

        <Typography variant="h4" gutterBottom>
          Ошибка сервера
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
          Произошла внутренняя ошибка сервера. Пожалуйста, попробуйте позже.
          Наша команда уже уведомлена об этой проблеме.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 4, textAlign: 'left' }}>
            <Typography variant="body2" component="pre" sx={{ fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
              {JSON.stringify(error, null, 2)}
            </Typography>
          </Alert>
        )}

        <Box display="flex" gap={2} justifyContent="center">
          <Button
            variant="contained"
            startIcon={<Home size={20} />}
            onClick={() => navigate('/')}
          >
            На главную
          </Button>
          <Button
            variant="outlined"
            startIcon={<RefreshCw size={20} />}
            onClick={() => window.location.reload()}
          >
            Обновить
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};