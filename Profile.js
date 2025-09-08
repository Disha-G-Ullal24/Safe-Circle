import React, { useEffect, useState } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/user/profile");
        setUser(res.data);
        setForm(res.data);
      } catch (err) {
        alert("Please login again.");
        window.location.href = "/login";
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await API.put("/user/profile", form);
      alert("Profile updated!");
      setUser(res.data);
      setEdit(false);
    } catch (err) {
      alert("Update failed.");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Profile</h2>
      {edit ? (
        <>
          <input name="name" value={form.name} onChange={handleChange} />
          <input name="email" value={form.email} onChange={handleChange} />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEdit(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <button onClick={() => setEdit(true)}>Edit Profile</button>
        </>
      )}
    </div>
  );
}

export default Profile;
