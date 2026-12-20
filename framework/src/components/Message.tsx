interface MessageProps {
  text: string;
  type: 'error' | 'success' | 'info';
}

export function Message({ text, type }: MessageProps) {
  const className = text ? `form-message form-message-${type}` : 'form-message';
  return <p className={className}>{text}</p>;
}