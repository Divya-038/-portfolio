import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import { DEFAULT_PROFILE } from "../data/portfolioData";

const PublicLayout = () => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => {
        if (res.data?.data) setProfile(res.data.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer profile={profile} />
    </div>
  );
};

export default PublicLayout;
