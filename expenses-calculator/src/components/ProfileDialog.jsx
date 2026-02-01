import React from 'react';
import { X } from 'lucide-react';
import './ProfileDialog.css';

const ProfileDialog = ({ user, onClose }) => {
  return (
    <div className="profile-dialog-overlay">
      <div className="profile-dialog">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        <p className="heading">PROFILE</p>
        <div className="user-details">
          <div className="detail-group">
            <span className="label">Username:</span><br/>
            <span className="value">{user?.username || 'Not signed in'}</span>
          </div>
          <div className="detail-group">
            <span className="label">Email:</span><br/>
            <span className="value">{user?.email || 'Not provided'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDialog;