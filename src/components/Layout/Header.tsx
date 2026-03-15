import React from 'react';
import { getToken } from '../../utils/auth';
import { getUsers } from '../../utils/storage';

const Header: React.FC = () => {
  const userId = getToken();
  const users = getUsers();
  const currentUser = users.find((u) => u.id === userId);

  return (
    <header className="header">
      <div className="header-logo">Event Manager</div>
      {currentUser && (
        <span className="header-user">Welcome, {currentUser.name}</span>
      )}
    </header>
  );
};

export default Header;
