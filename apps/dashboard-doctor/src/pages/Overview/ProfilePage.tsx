import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDoctorProfileQuery, useUpdateDoctorProfileMutation } from "./api/useDoctorProfile";
import ProfileHeader from "./ui/ProfileHeader";
import ProfileDetailsCard from "./ui/ProfileDetailsCard";
import ProfileSkeleton from "./ui/ProfileSkeleton";
import type { DoctorProfileUpdatePayload } from "./model/doctorProfile.types";

const ProfilePage: React.FC = () => {
  const { data: profile, isLoading, isError, refetch } = useDoctorProfileQuery();
  const { mutateAsync, isPending } = useUpdateDoctorProfileMutation();
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) return <ProfileSkeleton />;

  if (isError || !profile) {
    return (
      <div className="mx-auto w-full max-w-4xl p-6">
        <div className="rounded-3xl border border-red-100 bg-red-50 p-6 text-red-800">
          <div className="text-lg font-extrabold">Couldn’t load profile</div>
          <div className="mt-1 text-sm opacity-90">Try again, or check your session.</div>
          <button
            onClick={() => refetch()}
            className="mt-4 rounded-2xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const save = async (payload: DoctorProfileUpdatePayload) => {
    await mutateAsync(payload);
    toast.success("Profile updated.");
    setIsEditing(false);
  };

  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <ProfileHeader
        profile={profile}
        isEditing={isEditing}
        onEdit={() => setIsEditing((v) => !v)}
      />

      <ProfileDetailsCard
        profile={profile}
        isEditing={isEditing}
        isSaving={isPending}
        onSave={save}
        onCancel={() => setIsEditing(false)}
      />
    </div>
  );
};

export default ProfilePage;
