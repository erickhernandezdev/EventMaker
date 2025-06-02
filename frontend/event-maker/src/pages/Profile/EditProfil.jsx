import React from "react";

import "./Profile.css";
import "../../assets/global.css"
import EditProfile from "../../components/Profile/EditProfile";

function EditProfilePage() {
  return (
    <main className="edit-profile-main">
      {/* poner Slider, AboutUs, etc */}
      <EditProfile />
    </main>
  );
}

export default EditProfilePage;