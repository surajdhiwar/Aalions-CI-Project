"use client";

import React, { useState } from "react";
import Footer from "../_components/Footer";
import Navigation from "../_components/Navigation";
import { User, BookOpen, Users } from "lucide-react";

const NeonInput = ({ label, name, type, value, onChange }: any) => (
  <div className="flex flex-col w-full">
    <label htmlFor={name} className="text-sm font-semibold text-white mb-2 tracking-wide">
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="bg-white/10 border border-cyan-400/30 rounded-xl p-3 text-white placeholder-gray-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
      placeholder={`Enter ${label}`}
    />
  </div>
);

const EnrollForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    gender: "",
    address: "",
    email: "",
    phone: "",
    qualification: "",
    course: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  // Simple form validation
  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.firstName) errors.firstName = "First name is required";
    if (!formData.lastName) errors.lastName = "Last name is required";
    if (!formData.birthDate) errors.birthDate = "Birth date is required";
    if (!formData.gender) errors.gender = "Gender is required";
    if (!formData.address) errors.address = "Address is required";
    if (!formData.email) errors.email = "Email is required";
    if (!formData.phone) errors.phone = "Phone is required";
    if (!formData.qualification) errors.qualification = "Qualification is required";
    if (!formData.course) errors.course = "Course is required";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Form Data Submitted:", formData);

    setMessage("");
    setError("");

    const isValid = validateForm();
    if (!isValid) return;

    try {

      const response = await fetch("http://localhost:5000/api/enroll", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setMessage("✅ Enrollment submitted successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          birthDate: "",
          gender: "",
          address: "",
          email: "",
          phone: "",
          qualification: "",
          course: "",
        });
        setFieldErrors({});
      } else {
        setError(result.message || "❌ Submission failed.");
      }
    } catch (err: any) {
      console.error("Error:", err);
      setError("❌ Server error: " + err.message);
    }

  };

  return (
    <section className="min-h-screen bg-gradient-to-tr from-black via-[#0f172a] to-black text-white font-futuristic">
      <div className="pb-4">
        <Navigation />
      </div>

      <div className="max-w-6xl mx-auto bg-white/10 border border-cyan-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        <h2 className="text-3xl sm:text-5xl font-bold mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 animate-pulse">
          🚀 Enroll Now
        </h2>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <NeonInput label="First Name" name="firstName" type="text" value={formData.firstName} onChange={handleChange} />
            <NeonInput label="Last Name" name="lastName" type="text" value={formData.lastName} onChange={handleChange} />
            <NeonInput label="Birth Date" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} />

            <div className="flex flex-col w-full">
              <label htmlFor="gender" className="text-sm font-semibold text-white mb-2 tracking-wide">
                Gender
              </label>
<select
  id="gender"
  name="gender"
  value={formData.gender}
  onChange={handleChange}
  className="bg-white/10 border border-cyan-400/30 rounded-xl p-3 text-black shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select>

            </div>

            <NeonInput label="Address" name="address" type="text" value={formData.address} onChange={handleChange} />
            <NeonInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
            <NeonInput label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
            <NeonInput label="Qualification" name="qualification" type="text" value={formData.qualification} onChange={handleChange} />
            <NeonInput label="Course Interested In" name="course" type="text" value={formData.course} onChange={handleChange} />
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="relative inline-flex items-center justify-center px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full hover:scale-105 hover:shadow-2xl shadow-lg"
            >
              🎯 Submit Enrollment
            </button>
          </div>
        </form>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </section>
  );
};

export default EnrollForm;
