import { headers } from "next/headers";
import { redirect } from "next/navigation";

import ProfileSettings from "@/components/profile/profile-settings";
import { auth } from "@/lib/auth";

const ProfilePage = async () => {
  // /profile is a private page, so a visitor must sign in first.
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    redirect("/sign-in");
  }

  return <ProfileSettings />;
};

export default ProfilePage;
