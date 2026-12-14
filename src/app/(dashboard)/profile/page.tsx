import { redirect } from "next/navigation";

import BlockedAccount from "@/components/auth/blocked-account";
import ProfileSettings from "@/components/profile/profile-settings";
import { getSessionUser } from "@/lib/session";

const ProfilePage = async () => {
  // /profile is a private page, so a visitor must sign in first.
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  // Blocked users cannot use protected features like profile settings.
  if (user.isBlocked) {
    return <BlockedAccount />;
  }

  return <ProfileSettings />;
};

export default ProfilePage;
