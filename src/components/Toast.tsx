interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export default function Toast({ message, visible, onClose }: ToastProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in">
      <div className="flex items-center gap-3 border border-wsj-border bg-wsj-card px-4 py-3 shadow-none rounded-sm">
        <p className="font-sans text-sm text-wsj-text">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="font-sans text-xs text-wsj-muted hover:text-wsj-text transition-colors duration-200"
        >
          닫기
        </button>
      </div>
    </div>
  );
}
