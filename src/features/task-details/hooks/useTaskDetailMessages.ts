import { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import type {
  MessageType,
  MessageConfig,
  AnimationSpeed,
  UseTaskDetailMessagesReturn,
} from '../taskDetail.types';

import { resolveMessageConfig, mapErrorToMessageType } from '../taskDetail.utils';

// ============================================================================
// HOOK
// ============================================================================

interface UseTaskDetailMessagesOptions {
  isLoading: boolean;
  isError: boolean;
  error: { message: string; code?: number } | null;
  hasData: boolean;
  refetch: () => void;
}

export function useTaskDetailMessages({
  isLoading,
  isError,
  error,
  hasData,
  refetch,
}: UseTaskDetailMessagesOptions): UseTaskDetailMessagesReturn {
  const navigate = useNavigate();

  // ── Derive message type ───────────────────────────────────────────────────
  const messageType = useMemo<MessageType>(() => {
    if (isLoading) return 'loading';
    if (isError) return mapErrorToMessageType(error);
    if (!hasData) return 'not_found';
    return 'loading'; // Fallback (should not be reached if showMessage is false)
  }, [isLoading, isError, error, hasData]);

  // ── Derive whether to show message ────────────────────────────────────────
  const showMessage = isLoading || isError || !hasData;

  // ── Build message config ──────────────────────────────────────────────────
  const messageConfig = useMemo<MessageConfig>(() => {
    return resolveMessageConfig(messageType);
  }, [messageType]);

  // ── Animation settings ────────────────────────────────────────────────────
  const enableAnimation = isLoading;
  const animationSpeed: AnimationSpeed = 'normal';
  const showSkeletonBehind = isLoading;

  // ── Navigation callbacks ──────────────────────────────────────────────────
  const onBack = useCallback(() => {
    navigate('/tasks');
  }, [navigate]);

  const onHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const onRetry = useMemo(() => {
    if (isError) return refetch;
    return undefined;
  }, [isError, refetch]);

  return {
    showMessage,
    messageType,
    messageConfig,
    enableAnimation,
    animationSpeed,
    showSkeletonBehind,
    onBack,
    onRetry,
    onHome,
  };
}

export default useTaskDetailMessages;