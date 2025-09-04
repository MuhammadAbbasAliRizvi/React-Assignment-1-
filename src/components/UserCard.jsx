// src/components/UserCard.jsx
import React from 'react';

/**
 * UserCard - displays a user's avatar, name, email, phone and a badge.
 * Keyboard focusable and accessible.
 */
export default function UserCard({ user }) {
  const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || user.username || 'Unnamed';
  const badgeText = user.age ? `${user.age} yrs` : (user.company?.name ?? '');

  return (
    <article
      className="user-card"
      tabIndex="0"
      role="article"
      aria-label={`User card for ${fullName}`}
    >
      <img
        src={user.image ?? user.avatar ?? 'https://via.placeholder.com/64?text=User'}
        alt={`Avatar of ${fullName}`}
        className="user-avatar"
      />
      <div className="user-info">
        <h3 className="user-name">{fullName}</h3>
        <p className="user-meta">{user.email}</p>
        <p className="user-meta">{user.phone}</p>
      </div>
      <div className="user-badge" aria-hidden="true">{badgeText}</div>
    </article>
  );
}
