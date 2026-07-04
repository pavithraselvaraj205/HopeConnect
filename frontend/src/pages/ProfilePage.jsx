import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getProfile, updateProfile, uploadPhoto } from '../services/profile.service';
import { useForm } from 'react-hook-form';
import { User, Camera, CheckCircle } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateProfileState } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const { register, handleSubmit, reset } = useForm();

  const fetchProfileData = async () => {
    try {
      const response = await getProfile();
      if (response.success) {
        setProfile(response.data);
        reset(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, [reset]);

  const onSubmit = async (data) => {
    setSuccessMsg('');
    try {
      const response = await updateProfile(data);
      if (response.success) {
        setProfile(response.data);
        updateProfileState(response.data.name);
        setSuccessMsg('Profile updated successfully!');
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      alert(err.message || 'Failed to update profile');
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhotoUploading(true);
    try {
      const response = await uploadPhoto(file);
      if (response.success) {
        setProfile(response.data);
        setSuccessMsg('Profile photo updated successfully!');
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      alert(err.message || 'Failed to upload photo');
    } finally {
      setPhotoUploading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 animate-pulse">Loading profile...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
        <User className="h-6 w-6 text-primary-600" />
        <h2 className="text-xl font-bold text-slate-900">Profile Management</h2>
      </div>

      {successMsg && (
        <div className="rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-800 flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center shadow-sm">
          <div className="relative mx-auto h-32 w-32 rounded-full border bg-slate-50 flex items-center justify-center font-bold text-slate-400 overflow-hidden">
            {profile?.photoUrl ? (
              <img src={profile.photoUrl.startsWith('/') ? `http://localhost:8080${profile.photoUrl}` : profile.photoUrl} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              <span className="text-4xl">{profile?.name ? profile.name[0].toUpperCase() : 'U'}</span>
            )}
            
            {photoUploading && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-semibold">
                Uploading...
              </div>
            )}
          </div>

          <label className="mt-4 inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shadow-sm">
            <Camera className="h-4 w-4" />
            <span>Upload Photo</span>
            <input type="file" onChange={handlePhotoUpload} className="hidden" accept="image/*" />
          </label>

          <h3 className="mt-6 text-lg font-bold text-slate-900">{profile?.name}</h3>
          <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">{user?.roles[0].replace('ROLE_', '')}</p>

          <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-center space-x-2 text-xs">
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${
              profile?.verified ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              {profile?.verified ? 'Verified Profile' : 'Verification Pending'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Personal Details</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  {...register('name', { required: true })}
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">Phone Number</label>
                <input
                  {...register('phone')}
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Occupation</label>
              <input
                {...register('occupation')}
                type="text"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1"
                placeholder="Student, Engineer, Doctor..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700">City</label>
                <input
                  {...register('city')}
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">State / Province</label>
                <input
                  {...register('state')}
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">Country</label>
                <input
                  {...register('country')}
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Full Address</label>
              <input
                {...register('address')}
                type="text"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Bio / About Me</label>
              <textarea
                {...register('bio')}
                rows={4}
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                placeholder="Write a brief intro..."
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
