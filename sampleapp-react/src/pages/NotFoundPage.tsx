import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { Home, ArrowLeft, FileQuestion } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <Box display="flex" justifyContent="center" mb={3}>
          <FileQuestion size={80} color="#f44336" />
        </Box>

        <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: '#f44336' }}>
          404
        </Typography>

        <Typography variant="h4" gutterBottom>
          Страница не найдена
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
          Запрашиваемая страница не существует или была перемещена.
          Проверьте правильность введенного адреса.
        </Typography>

        <Box display="flex" gap={2} justifyContent="center">
          <Button
            variant="contained"
            size="large"
            startIcon={<Home size={20} />}
            onClick={() => navigate('/')}
          >
            На главную
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<ArrowLeft size={20} />}
            onClick={() => navigate(-1)}
          >
            Назад
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};