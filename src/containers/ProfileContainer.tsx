import { useEffect, useState } from "react";
import ProfileCard from "../components/Profile/ProfileCard";
import type { rawData, UserProfile } from "../model/User";
import Error from "../components/Error/Error";

export default function ProfileContainer() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchUser = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://randomuser.me/api/?results=1");
      const data: rawData = await res.json();
      if (data.results.length > 0) {
        setUser(data.results[0]);
        setLoading(false);
      } else {
        alert("Data kosong dari server");
        setLoading(false);
        setError(true);
      }
    } catch (error) {
      alert(error + " Silahkan refresh browser");
      setLoading(false);
      setError(true);
    }
  };

  const handleSendEmail = () => {
    if (user?.email) {
      window.open(`mailto:${user.email}`, "_blank");
    } else {
      alert("Email tidak tersedia");
    }
  };

  const handleMakeACall = () => {
    if (user?.phone) {
      window.open(`tel:${user.phone}`, "_blank");
    } else {
      alert("Phone number tidak tersedia");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      {error ? (
        <Error fetchUser={fetchUser} />
      ) : (
        <ProfileCard
          user={user}
          loading={loading}
          fetchUser={fetchUser}
          sendEmail={handleSendEmail}
          makeACall={handleMakeACall}
        />
      )}
    </>
  );
}
