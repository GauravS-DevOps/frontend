import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

import type { MessageModalProps, MessageType } from '../../taskDetail.types';

// ============================================================================
// COMPONENT
// ============================================================================

export function MessageModal({
  showMessage,
  messageType,
  messageConfig,
  onBack,
  onRetry,
  onHome,
}: MessageModalProps) {
  return (
    <AnimatePresence>
      {showMessage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/50 dark:bg-black/20 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300, duration: 0.3 }}
            className="bg-white dark:bg-gray-900 rounded-md shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Icon */}
            <div className={`${messageConfig.bgColor} px-6 py-8 flex justify-center`}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                className={messageConfig.color}
              >
                {messageConfig.icon}
              </motion.div>
            </div>

            {/* Content */}
            <div className="px-6 py-6 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-xl font-bold text-gray-900 dark:text-white mb-2"
              >
                {messageConfig.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-600 dark:text-gray-400 mb-6"
              >
                {messageConfig.description}
              </motion.p>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3"
              >
                {onBack && messageType !== 'loading' && (
                  <Button variant="outline" onClick={onBack} className="w-full sm:w-auto">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Go Back
                  </Button>
                )}

                {onRetry && (messageType === 'error' || messageType === 'network_error') && (
                  <Button onClick={onRetry} className="w-full sm:w-auto">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                )}

                {onHome && messageType !== 'loading' && (
                  <Button variant="outline" onClick={onHome} className="w-full sm:w-auto">
                    <Home className="h-4 w-4 mr-2" />
                    Go Home
                  </Button>
                )}

                {messageType === 'loading' && (
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <span>This may take a moment</span>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MessageModal;