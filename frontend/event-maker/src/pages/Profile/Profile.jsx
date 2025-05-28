import React from "react";

import "./Profile.css";
import "../../assets/global.css"
import Profile from "../../components/Profile/Profile";

function ProfilePage() {
  return (
    <main className="profile-main">
      {/* poner Slider, AboutUs, etc */}
      <Profile />
    </main>
  );
}

export default ProfilePage;