import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';

export default function SettingsPage() {
  const { user, setUser, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { name };
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }
      const { data } = await api.put('/users/profile', payload);
      setUser(data.user);
      setCurrentPassword('');
      setNewPassword('');
      addToast('Profile updated.');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await api.delete('/users/account');
      await logout();
      addToast('Account permanently deleted.');
      navigate('/');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="Account Settings"
      subtitle="Manage your profile, password, and account data."
    >
      <div className="max-w-2xl space-y-6">
        <form
          onSubmit={handleUpdateProfile}
          className="bg-white border border-[#E9E8E4] rounded-lg p-6 space-y-4"
        >
          <h2 className="font-editorial text-lg font-semibold text-[#242424]">Profile Information</h2>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Email</label>
            <input
              type="email"
              disabled
              value={user?.email || ''}
              className="w-full px-3.5 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm text-[#858585] cursor-not-allowed"
            />
          </div>

          <div className="pt-4 border-t border-[#E9E8E4]">
            <h3 className="text-sm font-medium text-[#242424] mb-3">Change Password (Optional)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#242424] mb-1">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#242424] mb-1">New Password</label>
                <input
                  type="password"
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>

        <div className="bg-white border border-red-200 rounded-lg p-6">
          <h2 className="text-base font-medium text-red-700 mb-1">Danger Zone</h2>
          <p className="text-xs text-[#858585] mb-4">
            Permanently delete your account, all uploaded clothing items, saved outfits, and calendar entries.
          </p>
          <button
            type="button"
            onClick={() => setDeleteModal(true)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md"
          >
            Delete Account
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModal}
        title="Delete Account"
        message="This action is permanent and will delete your entire digital wardrobe and saved outfits. Are you sure?"
        confirmLabel="Yes, Delete My Account"
        danger
        loading={deleting}
        onConfirm={handleDeleteAccount}
        onCancel={() => setDeleteModal(false)}
      />
    </DashboardLayout>
  );
}
