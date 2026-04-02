import { Paper, Typography, Box, Chip } from '@mui/material';

type FormDebugProps = {
  values: any;
  errors: any;
  touched: any;
  isValid: boolean;
  isDirty: boolean;
};

const safeStringify = (obj: any) => {
  const seen = new WeakSet();
  return JSON.stringify(
    obj,
    (key, value) => {
      if (typeof value === 'object' && value !== null) {
        if (seen.has(value)) return '[Circular]';
        seen.add(value);
      }
      // Исключаем специфичные поля react-hook-form
      if (key === 'ref' || key === '_f' || key === '$$typeof') return undefined;
      return value;
    },
    2
  );
};

export const FormDebug = ({ values, errors, touched, isValid, isDirty }: FormDebugProps) => {
  if (import.meta.env.PROD) return null;

  // Извлекаем только простые значения
  const plainValues = values && typeof values === 'object' && !values.$$typeof
    ? Object.fromEntries(
        Object.entries(values).filter(([key]) => !['ref', '_f', '$$typeof'].includes(key))
      )
    : values;

  return (
    <Paper variant="outlined" sx={{ p: 2, mt: 3, bgcolor: '#f5f5f5' }}>
      <Typography variant="subtitle2" gutterBottom>
        Отладка формы
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <Chip
          label={`Статус: ${isValid ? '✅ Валидна' : '❌ Невалидна'}`}
          size="small"
          color={isValid ? 'success' : 'error'}
        />
        <Chip label={`Изменена: ${isDirty ? '✅ Да' : '❌ Нет'}`} size="small" />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Значения:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0 }}>{safeStringify(plainValues)}</pre>
        </Box>

        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Ошибки:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0, color: '#d32f2f' }}>{safeStringify(errors)}</pre>
        </Box>

        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Touched:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0 }}>{safeStringify(touched)}</pre>
        </Box>
      </Box>
    </Paper>
  );
};