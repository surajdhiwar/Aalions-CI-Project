'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    destination: '',
    course: '',
    studyPlan: '',
    year: '',
    consent: true,
  });

  const [status, setStatus] = useState('');

  const destinations = [
    'UK', 'USA', 'Canada', 'Australia', 'New Zealand',
    'Singapore', 'Ireland', 'Germany', 'Switzerland', 'Dubai',
    'France', 'Spain', 'Malaysia', 'Italy'
  ];

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const years = ['2024', '2025', '2026'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { name, value, type } = target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');

    try {
const res = await fetch('http://localhost:5000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});


      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      setStatus('✅ Submitted successfully!');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        destination: '',
        course: '',
        studyPlan: '',
        year: '',
        consent: true,
      });
    } catch (err: any) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <section className="mx-auto py-12 px-4 sm:px-8">
      <div className="text-sm text-blue-800 mb-2">
        <Link href="/study-abroad" className="hover:underline text-blue-800">
          Home
        </Link>{" "}
        &gt; <span className="font-semibold">Contact us</span>
      </div>

      <h1 className="text-3xl md:text-4xl font-medium text-center mb-10">
        Contact Edwise –{" "}
        <span className="font-bold underline decoration-red-500">Unlock</span> Overseas Education Opportunities
      </h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-xl shadow-xl max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 border border-gray-100">
        <input
          name="firstName"
          type="text"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className="border rounded-md px-4 py-2"
          required
        />
        <input
          name="lastName"
          type="text"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className="border rounded-md px-4 py-2"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email ID"
          value={formData.email}
          onChange={handleChange}
          className="border rounded-md px-4 py-2"
          required
        />
        <input
          name="mobile"
          type="text"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          className="border rounded-md px-4 py-2"
          required
        />
        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          className="border rounded-md px-4 py-2 text-gray-700"
          required
        >
          <option value="">Select Destination</option>
          {destinations.map(dest => (
            <option key={dest} value={dest}>{dest}</option>
          ))}
        </select>
        <input
          name="course"
          type="text"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
          className="border rounded-md px-4 py-2"
          required
        />
        <select
          name="studyPlan"
          value={formData.studyPlan}
          onChange={handleChange}
          className="border rounded-md px-4 py-2 text-gray-700"
          required
        >
          <option value="">When do you plan to study?</option>
          {months.map(month => (
            <option key={month} value={month}>{month}</option>
          ))}
        </select>
        <select
          name="year"
          value={formData.year}
          onChange={handleChange}
          className="border rounded-md px-4 py-2 text-gray-700"
          required
        >
          <option value="">Select Year</option>
          {years.map(yr => (
            <option key={yr} value={yr}>{yr}</option>
          ))}
        </select>

        <div className="md:col-span-2 flex items-start gap-2">
          <input
            name="consent"
            type="checkbox"
            checked={formData.consent}
            onChange={handleChange}
            className="mt-1"
          />
          <p className="text-sm">
            I consent to receiving Calls, WhatsApp, Email and Google RCS from Edwise to assist with this enquiry.
          </p>
        </div>

        <div className="md:col-span-2 text-center">
          <button
            type="submit"
            className="bg-white text-blue-700 border border-blue-700 px-6 py-2 rounded-md hover:bg-blue-50 transition"
          >
            Submit
          </button>
          {status && <p className="mt-3 text-sm text-gray-700">{status}</p>}
        </div>
      </form>
    </section>
  );
}