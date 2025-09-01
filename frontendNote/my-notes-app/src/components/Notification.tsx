// File: src/components/Notification.tsx

import React from 'react';

interface NotificationProps {
  message: string;
  type: 'error' | 'success';
}

const Notification: React.FC<NotificationProps> = ({ message, type }) => {
  if (!message) return null;

  const style = {
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    color: 'white',
    backgroundColor: type === 'error' ? '#d9534f' : '#5cb85c',
  };

  return <div style={style}>{message}</div>;
};

export default Notification;