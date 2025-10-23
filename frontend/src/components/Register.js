import React, { useState } from "react";
import { addUser } from "../api";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password_hash:"", bio:"", city:"" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await addUser(form);
    setMessage(res.message || "User added!");
    setForm({ name:"", email:"", password_hash:"", bio:"", city:"" });
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">Register User</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input className="w-full border p-2 rounded" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <input className="w-full border p-2 rounded" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input className="w-full border p-2 rounded" name="password_hash" placeholder="Password" type="password" value={form.password_hash} onChange={handleChange} />
          <input className="w-full border p-2 rounded" name="bio" placeholder="Bio" value={form.bio} onChange={handleChange} />
          <input className="w-full border p-2 rounded" name="city" placeholder="City" value={form.city} onChange={handleChange} />
          <button className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-500 transition">Register</button>
        </form>
        {message && <p className="mt-4 text-center text-green-600">{message}</p>}
      </div>
    </div>
  );
}
