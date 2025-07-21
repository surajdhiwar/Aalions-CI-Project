"use client";
import Footer from "../_components/Footer";
import Navigation from "../_components/Navigation";
import { X } from "lucide-react";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  gender: string;
  summary: string;
  resume: File | null;
  education_degree: string;
  education_institute: string;
  education_year: string;
  skills: string[];
  newCertification: string;
  certifications: string[];
  linkedin: string;
  github: string;
}

export default function JocFormPage() {
  const router = useRouter();

  const [form, setForm] = useState<FormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    gender: "",
    summary: "",
    resume: null,
    education_degree: "",
    education_institute: "",
    education_year: "",
    skills: [],
    newCertification: "",
    certifications: [],
    linkedin: "",
    github: "",
  });

  const [newSkill, setNewSkill] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (name === "resume") {
      setForm({ ...form, resume: files?.[0] ?? null });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const {
      firstName,
      lastName,
      email,
      phone,
      location,
      gender,
      summary,
      resume,
      education_degree,
      education_institute,
      education_year,
      linkedin,
    } = form;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !location ||
      !gender ||
      !summary ||
      !resume ||
      !education_degree ||
      !education_institute ||
      !education_year ||
      !linkedin
    ) {
      alert("Please fill all required fields.");
      return;
    }

    console.log(form);
    alert("Profile Submitted Successfully!");
    router.push("/joc-page");
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !form.skills.includes(trimmed)) {
      setForm({ ...form, skills: [...form.skills, trimmed] });
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    const updated = [...form.skills];
    updated.splice(index, 1);
    setForm({ ...form, skills: updated });
  };

  const removeResume = () => {
    setForm({ ...form, resume: null });
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6 relative overflow-hidden">
        <img
          src="/step2.jpg"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-80 z-0"
        />
        <div className="relative max-w-3xl w-full shadow-2xl rounded-2xl bg-white/70 backdrop-blur-md z-90">
          <div className="p-8 rounded-2xl">
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
              JOC Profile Form
            </h1>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField name="firstName" label="First Name *" value={form.firstName} onChange={handleChange} required />
                <InputField name="middleName" label="Middle Name" value={form.middleName} onChange={handleChange} />
                <InputField name="lastName" label="Last Name *" value={form.lastName} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField type="email" name="email" label="Email *" value={form.email} onChange={handleChange} required />
                <InputField name="phone" label="Phone *" value={form.phone} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField name="location" label="Location *" value={form.location} onChange={handleChange} required />
                <div>
                  <label className="block font-medium mb-1">Gender *</label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                    className="w-full p-2 bg-white border rounded-xl focus:outline-none focus:border-blue-500 hover:border-blue-500 transition"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-medium mb-1">Professional Summary *</label>
                <textarea
                  name="summary"
                  value={form.summary}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full p-2 bg-white border rounded-xl focus:outline-none focus:border-blue-500 hover:border-blue-500 transition"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField name="education_degree" label="Degree *" value={form.education_degree} onChange={handleChange} required />
                <InputField name="education_institute" label="Institute *" value={form.education_institute} onChange={handleChange} required />
                <InputField type="date" name="education_year" label="Year *" value={form.education_year} onChange={handleChange} required />
              </div>
              <div>
                <label className="block font-medium mb-1">Skill Set *</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill"
                    className="flex-1 p-2 bg-white border rounded-xl focus:outline-none focus:border-blue-500 hover:border-blue-500 transition"
                  />
                  <button type="button" onClick={addSkill} className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.skills.map((skill, index) => (
                    <span key={index} className="bg-gray-200 px-3 py-1 rounded-full flex items-center">
                      {skill}
                      <X size={14} className="ml-2 cursor-pointer" onClick={() => removeSkill(index)} />
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField name="linkedin" label="LinkedIn *" value={form.linkedin} onChange={handleChange} required />
                <InputField name="github" label="GitHub" value={form.github} onChange={handleChange} />
              </div>
              <div>
                <label className="block font-medium mb-1">Upload Resume (PDF/DOC) *</label>
                {form.resume ? (
                  <div className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-xl">
                    <span>{form.resume.name}</span>
                    <button type="button" onClick={removeResume} className="text-red-500 font-bold text-lg">×</button>
                  </div>
                ) : (
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleChange}
                    required
                    className="w-full p-2 bg-white border rounded-xl focus:outline-none focus:border-blue-500 hover:border-blue-500 transition"
                  />
                )}
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl mt-6 hover:bg-blue-700">
                Submit Profile
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

const InputField = ({
  name,
  label,
  type = "text",
  value,
  onChange,
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<any>) => void;
  required?: boolean;
}) => (
  <div>
    <label className="block font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full p-2 bg-white border rounded-xl focus:outline-none focus:border-blue-500 hover:border-blue-500 transition"
    />
  </div>
);
