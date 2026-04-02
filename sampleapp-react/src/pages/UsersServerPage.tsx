import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Paper,
  Chip,
  Alert,
  LinearProgress,
} from '@mui/material';
import { RefreshCw, Server, Plus } from 'lucide-react';
import { useServerPagination } from '../hooks/useServerPagination';
import { useAuth } from '../contexts/AuthContext';
import { UsersTable } from '../components/UsersTable';
import { SearchBar } from '../components/SearchBar';
import { ServerPaginationControls } from '../components/ServerPaginationControls';
import { StatsCards } from '../components/StatsCards';
import { AddUserModal } from '../components/AddUserModal';
import { ConfirmDialog } from '../components/guards/ConfirmDialog';
import { ErrorMessage } from '../components/ErrorMessage';
import { deleteUser, createUser } from '../api/users';
import type { User } from '../types';

export const UsersServerPage = () => {
  const { token } = useAuth();
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState<User[]>([]);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const {
    data,
    totalCount,
    totalPages,
    loading,
    error,
    pageNumber,
    pageSize,
    goToPage,
    changePageSize,
    refresh,
    hasNextPage,
    hasPrevPage,
    from,
    to,
  } = useServerPagination({
    initialPageSize: 5,
    initialPageNumber: 1,
    autoLoad: true,
  });

  // Локальный поиск по текущей странице
  useEffect(() => {
    if (!searchText.trim()) {
      setFilteredData(data);
    } else {
      const searchLower = searchText.toLowerCase();
      const filtered = data.filter(
        (user) =>
          user.login.toLowerCase().includes(searchLower) ||
          user.name?.toLowerCase().includes(searchLower) ||
          user.id.toString().includes(searchLower)
      );
      setFilteredData(filtered);
    }
  }, [data, searchText]);

  const handleAddUser = async (userData: {
    login: string;
    password: string;
    name?: string;
  }) => {
    await createUser(userData);
    await refresh();
  };

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;

    try {
      await deleteUser(userToDelete.id);
      await refresh();
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setUserToDelete(null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Заголовок */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Server size={32} color="#3f51b5" />
          <Typography variant="h4">Серверная пагинация</Typography>
          <Chip
            label={`Страница ${pageNumber} из ${totalPages}`}
            color="primary"
            size="small"
          />
        </Box>

        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            color="success"
            startIcon={<Plus size={18} />}
            onClick={() => setAddModalOpen(true)}
            disabled={loading}
          >
            Создать
          </Button>
          <Button
            variant="contained"
            startIcon={<RefreshCw size={18} />}
            onClick={refresh}
            disabled={loading}
          >
            Обновить
          </Button>
        </Box>
      </Box>

      {/* Статистика */}
      <StatsCards
        totalCount={totalCount}
        totalPages={totalPages}
        currentPage={pageNumber}
        pageSize={pageSize}
      />

      {/* Индикатор загрузки */}
      {loading && <LinearProgress sx={{ mb: 2 }} />}

      {/* Поиск */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <SearchBar
          value={searchText}
          onChange={setSearchText}
          placeholder="Поиск по текущей странице (ID, логин, имя)..."
          disabled={loading}
        />
        {searchText && (
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
            <Typography variant="caption" color="text.secondary">
              Найдено на странице: {filteredData.length} из {data.length}
            </Typography>
            <Button size="small" onClick={() => setSearchText('')}>
              Очистить
            </Button>
          </Box>
        )}
      </Paper>

      {/* Ошибка */}
      {error && <ErrorMessage message={error} onRetry={refresh} />}

      {/* Таблица */}
      <Paper sx={{ p: 2 }}>
        <UsersTable
          users={filteredData}
          sortConfig={{ key: null, direction: 'asc' }}
          onSort={() => {}}
          onDelete={handleDeleteClick}
        />

        {filteredData.length === 0 && !loading && !error && (
          <Alert severity="info" sx={{ mt: 2 }}>
            {searchText
              ? 'Ничего не найдено на текущей странице'
              : 'Нет данных для отображения'}
          </Alert>
        )}
      </Paper>

      {/* Пагинация */}
      {totalCount > 0 && (
        <ServerPaginationControls
          pageNumber={pageNumber}
          totalPages={totalPages}
          pageSize={pageSize}
          pageSizeOptions={[5, 10, 25, 50]}
          totalCount={totalCount}
          from={from}
          to={to}
          loading={loading}
          onPageChange={goToPage}
          onPageSizeChange={changePageSize}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
        />
      )}

      {/* Модальное окно добавления */}
      <AddUserModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddUser}
      />

      {/* Диалог подтверждения удаления */}
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Подтверждение удаления"
        message={`Вы действительно хотите удалить пользователя ${userToDelete?.login}?`}
        confirmText="Удалить"
        cancelText="Отмена"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        severity="error"
      />
    </Container>
  );
};