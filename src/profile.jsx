// ProfilePage.jsx
import React, { useState, useRef, useEffect } from 'react';
import './ProfilePage.css';

const ProfilePage = ({ isOwnProfile = true }) => {
  
  // ============================================================
  // USER DATA STATE - Replace with your API data
  // ============================================================
  const [profileData, setProfileData] = useState({
    userId: 'user-123-guid',
    username: 'aria_echo',
    displayName: 'Aria Echo',
    bio: 'Digital nomad, dreamer, and storyteller. Exploring the world one line of code at a time. Fuelled by coffee and curiosity. #FreedomOfSpeech',
    location: 'The Internet',
    website: 'ariaecho.dev',
    avatarUrl: 'https://i.pravatar.cc/300?img=12',
    coverPhoto: '', // Leave empty for gradient
    joinedAt: 'April 2023',
    followingCount: 320,
    followersCount: 1284
  });

  // ============================================================
  // STATE MANAGEMENT
  // ============================================================
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState({...profileData});
  const [isFollowing, setIsFollowing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [currentTab, setCurrentTab] = useState('posts');
  const [isSaving, setIsSaving] = useState(false);

  // Refs for file inputs
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const menuRef = useRef(null);

  // ============================================================
  // CLOSE MENU WHEN CLICKING OUTSIDE
  // ============================================================
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ============================================================
  // EDIT MODE FUNCTIONS
  // ============================================================
  const startEditing = () => {
    setTempData({...profileData});
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setTempData({...profileData});
    setIsEditing(false);
  };

  const saveChanges = async () => {
    setIsSaving(true);
    
    try {
      // YOUR API CALL HERE
      // const response = await fetch('/api/profile/update', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(tempData)
      // });
      // if (response.ok) {
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setProfileData({...tempData});
      setIsEditing(false);
      alert('Profile updated successfully!');
      
      // }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to save changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // ============================================================
  // INPUT CHANGE HANDLER
  // ============================================================
  const handleInputChange = (field, value) => {
    setTempData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // ============================================================
  // IMAGE UPLOAD HANDLERS
  // ============================================================
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setTempData(prev => ({
          ...prev,
          avatarUrl: reader.result
        }));
      };
      reader.readAsDataURL(file);

      // UPLOAD TO SERVER HERE
      // const formData = new FormData();
      // formData.append('avatar', file);
      // fetch('/api/upload/avatar', { method: 'POST', body: formData });
    }
  };

  const handleCoverUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setTempData(prev => ({
          ...prev,
          coverPhoto: reader.result
        }));
      };
      reader.readAsDataURL(file);

      // UPLOAD TO SERVER HERE
      // const formData = new FormData();
      // formData.append('cover', file);
      // fetch('/api/upload/cover', { method: 'POST', body: formData });
    }
  };

  const removeCoverPhoto = () => {
    setTempData(prev => ({
      ...prev,
      coverPhoto: ''
    }));
  };

  // ============================================================
  // BUTTON ACTIONS
  // ============================================================
  const handleFollowToggle = async () => {
    try {
      // YOUR API CALL HERE
      // await fetch(`/api/users/${profileData.userId}/follow`, {
      //   method: isFollowing ? 'DELETE' : 'POST'
      // });
      
      setIsFollowing(!isFollowing);
      setProfileData(prev => ({
        ...prev,
        followersCount: isFollowing ? prev.followersCount - 1 : prev.followersCount + 1
      }));
    } catch (error) {
      console.error('Follow error:', error);
    }
  };

  const handleMessage = () => {
    // Navigate to messages
    window.location.href = `/messages/${profileData.userId}`;
  };

  const handleReport = () => {
    if (window.confirm('Are you sure you want to report this user?')) {
      // YOUR API CALL HERE
      // fetch('/api/report', { method: 'POST', body: JSON.stringify({ userId: profileData.userId }) });
      alert('User reported. Thank you for helping keep our community safe.');
      setShowMenu(false);
    }
  };

  const handleBlock = () => {
    if (window.confirm('Are you sure you want to block this user? You will no longer see their content.')) {
      // YOUR API CALL HERE
      // fetch('/api/block', { method: 'POST', body: JSON.stringify({ userId: profileData.userId }) });
      alert('User blocked successfully.');
      setShowMenu(false);
    }
  };

  const handleShare = async () => {
    const profileUrl = `${window.location.origin}/profile/${profileData.username}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profileData.displayName} (@${profileData.username})`,
          text: profileData.bio,
          url: profileUrl
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: Copy to clipboard
      await navigator.clipboard.writeText(profileUrl);
      alert('Profile link copied to clipboard!');
    }
    setShowMenu(false);
  };

  // ============================================================
  // DATA TO DISPLAY (editing or normal mode)
  // ============================================================
  const displayData = isEditing ? tempData : profileData;

  // ============================================================
  // RENDER COMPONENT
  // ============================================================
  return (
    <div className="profile-page">
      
      {/* ========================================
          COVER PHOTO SECTION
          ======================================== */}
      <div className="cover-section">
        <div 
          className="cover-photo"
          style={displayData.coverPhoto 
            ? { backgroundImage: `url(${displayData.coverPhoto})` }
            : {}
          }
        >
          {isEditing && (
            <div className="cover-edit-controls">
              <label className="cover-upload-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                </svg>
                <span>Change Cover</span>
                <input 
                  ref={coverInputRef}
                  type="file" 
                  accept="image/*"
                  onChange={handleCoverUpload}
                />
              </label>
              
              {displayData.coverPhoto && (
                <button 
                  className="cover-remove-btn"
                  onClick={removeCoverPhoto}
                  type="button"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                  <span>Remove</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ========================================
          PROFILE CONTAINER
          ======================================== */}
      <div className="profile-container">
        
        {/* Avatar and Buttons Row */}
        <div className="profile-top">
          
          {/* Avatar Section */}
          <div className="avatar-container">
            <img 
              src={displayData.avatarUrl} 
              alt={displayData.displayName}
              className="avatar"
            />
            {isEditing && (
              <label className="avatar-edit-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
                <input 
                  ref={avatarInputRef}
                  type="file" 
                  accept="image/*"
                  onChange={handleAvatarUpload}
                />
              </label>
            )}
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            
            {/* Three Dots Menu */}
            <div className="menu-wrapper" ref={menuRef}>
              <button 
                className="btn-icon"
                onClick={() => setShowMenu(!showMenu)}
                aria-label="More options"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="5" r="2"/>
                  <circle cx="12" cy="12" r="2"/>
                  <circle cx="12" cy="19" r="2"/>
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showMenu && (
                <div className="dropdown-menu">
                  {isOwnProfile ? (
                    <>
                      <button onClick={handleShare} className="menu-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                        </svg>
                        Share Profile
                      </button>
                      <button onClick={() => window.location.href = '/settings'} className="menu-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
                        </svg>
                        Settings
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={handleShare} className="menu-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                        </svg>
                        Share Profile
                      </button>
                      <div className="menu-divider"></div>
                      <button onClick={handleReport} className="menu-item danger">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M15.73 3H8.27L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3zM12 17.3c-.72 0-1.3-.58-1.3-1.3 0-.72.58-1.3 1.3-1.3.72 0 1.3.58 1.3 1.3 0 .72-.58 1.3-1.3 1.3zm1-4.3h-2V7h2v6z"/>
                        </svg>
                        Report User
                      </button>
                      <button onClick={handleBlock} className="menu-item danger">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1C19.37 8.45 20 10.15 20 12c0 4.42-3.58 8-8 8z"/>
                        </svg>
                        Block User
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Message Button (for other profiles) */}
            {!isOwnProfile && (
              <button className="btn-message" onClick={handleMessage}>
                Message
              </button>
            )}

            {/* Edit/Follow Buttons */}
            {isEditing ? (
              <>
                <button className="btn-cancel" onClick={cancelEditing} disabled={isSaving}>
                  Cancel
                </button>
                <button className="btn-save" onClick={saveChanges} disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </>
            ) : (
              <>
                {isOwnProfile ? (
                  <button className="btn-edit" onClick={startEditing}>
                    Edit Profile
                  </button>
                ) : (
                  <button 
                    className={isFollowing ? 'btn-following' : 'btn-follow'}
                    onClick={handleFollowToggle}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* ========================================
            PROFILE INFORMATION
            ======================================== */}
        <div className="profile-info">
          
          {/* Display Name */}
          {isEditing ? (
            <div className="form-group">
              <label>Display Name</label>
              <input 
                type="text"
                className="input-field"
                value={tempData.displayName}
                onChange={(e) => handleInputChange('displayName', e.target.value)}
                placeholder="Your display name"
                maxLength="100"
              />
              <span className="char-count">{tempData.displayName.length}/100</span>
            </div>
          ) : (
            <h1 className="name">{displayData.displayName}</h1>
          )}

          {/* Username */}
          {isEditing ? (
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text"
                className="input-field"
                value={tempData.username}
                onChange={(e) => handleInputChange('username', e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                placeholder="username"
                maxLength="50"
              />
              <span className="char-count">{tempData.username.length}/50</span>
            </div>
          ) : (
            <p className="username">@{displayData.username}</p>
          )}

          {/* Bio */}
          {isEditing ? (
            <div className="form-group">
              <label>Bio</label>
              <textarea 
                className="textarea-field"
                value={tempData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Tell us about yourself..."
                maxLength="500"
                rows="4"
              />
              <span className="char-count">{tempData.bio.length}/500</span>
            </div>
          ) : (
            <p className="bio">{displayData.bio}</p>
          )}

          {/* Meta Info */}
          <div className="meta-info">
            
            {/* Location */}
            {isEditing ? (
              <div className="form-group">
                <label>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  Location
                </label>
                <input 
                  type="text"
                  className="input-field small"
                  value={tempData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Your location"
                  maxLength="100"
                />
              </div>
            ) : (
              displayData.location && (
                <div className="meta-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>{displayData.location}</span>
                </div>
              )
            )}

            {/* Website */}
            {isEditing ? (
              <div className="form-group">
                <label>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
                  </svg>
                  Website
                </label>
                <input 
                  type="text"
                  className="input-field small"
                  value={tempData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  placeholder="yourwebsite.com"
                  maxLength="200"
                />
              </div>
            ) : (
              displayData.website && (
                <div className="meta-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
                  </svg>
                  <a href={`https://${displayData.website}`} target="_blank" rel="noopener noreferrer">
                    {displayData.website}
                  </a>
                </div>
              )
            )}

            {/* Join Date */}
            {!isEditing && (
              <div className="meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/>
                </svg>
                <span>Joined {displayData.joinedAt}</span>
              </div>
            )}
          </div>

          {/* Follow Stats */}
          {!isEditing && (
            <div className="stats">
              <button 
                className="stat-item"
                onClick={() => setCurrentTab('following')}
              >
                <strong>{displayData.followingCount}</strong>
                <span>Following</span>
              </button>
              <button 
                className="stat-item"
                onClick={() => setCurrentTab('followers')}
              >
                <strong>{displayData.followersCount}</strong>
                <span>Followers</span>
              </button>
            </div>
          )}
        </div>

        {/* ========================================
            TABS (Only show when not editing)
            ======================================== */}
        {!isEditing && (
          <>
            <div className="tabs">
              <button 
                className={`tab ${currentTab === 'posts' ? 'active' : ''}`}
                onClick={() => setCurrentTab('posts')}
              >
                Posts
              </button>
              <button 
                className={`tab ${currentTab === 'followers' ? 'active' : ''}`}
                onClick={() => setCurrentTab('followers')}
              >
                Followers
              </button>
              <button 
                className={`tab ${currentTab === 'following' ? 'active' : ''}`}
                onClick={() => setCurrentTab('following')}
              >
                Following
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {currentTab === 'posts' && (
                <div className="empty-state">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                  </svg>
                  <p>No posts yet</p>
                </div>
              )}
              
              {currentTab === 'followers' && (
                <div className="empty-state">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                  <p>No followers yet</p>
                </div>
              )}
              
              {currentTab === 'following' && (
                <div className="empty-state">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                  <p>Not following anyone yet</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
