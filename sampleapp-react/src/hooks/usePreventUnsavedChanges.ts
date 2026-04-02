import { useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type UsePreventUnsavedChangesProps = {
  isDirty: boolean;
  message?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

export const usePreventUnsavedChanges = ({
  isDirty,
  message = 'У вас есть несохраненные изменения. Вы действительно хотите покинуть страницу?',
  onConfirm,
  onCancel,
}: UsePreventUnsavedChangesProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const unblockRef = useRef<() => void | null>(null);

  // Блокируем навигацию внутри приложения
  useEffect(() => {
    if (!isDirty) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = message;
      return message;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isDirty, message]);

  // Функция для проверки перед навигацией
  const checkBeforeNavigate = useCallback(
    (to: string) => {
      if (!isDirty) return true;

      const confirmLeave = window.confirm(message);
      if (confirmLeave) {
        onConfirm?.();
        return true;
      } else {
        onCancel?.();
        return false;
      }
    },
    [isDirty, message, onConfirm, onCancel]
  );

  // Перехватываем клики по ссылкам
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && isDirty && link.href && link.href.startsWith(window.location.origin)) {
        e.preventDefault();
        const path = link.href.replace(window.location.origin, '');
        
        if (checkBeforeNavigate(path)) {
          navigate(path);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [isDirty, navigate, checkBeforeNavigate]);

  return {
    checkBeforeNavigate,
  };
};