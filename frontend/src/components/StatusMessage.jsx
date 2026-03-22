function StatusMessage({ tone, message }) {
  if (!message) {
    return null;
  }

  return <div className={`status-message ${tone}`}>{message}</div>;
}

export default StatusMessage;

