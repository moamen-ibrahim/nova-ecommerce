import Button from './Button';

export default function EmptyState({ title, text, action }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      {action && <Button {...action.props}>{action.label}</Button>}
    </div>
  );
}
