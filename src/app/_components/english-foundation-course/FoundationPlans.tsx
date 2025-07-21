"use client";

import { useState } from "react";

type Plan = {
  title: string;
  duration: string;
  schedule: string;
  sessions: string;
};

const plans: Plan[] = [
  { title: "Foundation 30", duration: "30 Min Sessions", schedule: "Monday -Friday", sessions: "20 Sessions (1 Month)" },
  { title: "Foundation 30", duration: "30 Min Sessions", schedule: "Monday -Friday", sessions: "60 Sessions (3 Month)" },
  { title: "Foundation 40", duration: "40 Min Sessions", schedule: "Monday -Friday", sessions: "20 Sessions (1 Month)" },
  { title: "Foundation 40", duration: "40 Min Sessions", schedule: "Monday -Friday", sessions: "60 Sessions (3 Month)" },
  { title: "Foundation 60", duration: "60 Min Sessions", schedule: "Monday -Friday", sessions: "20 Sessions (1 Month)" },
  { title: "Foundation 60", duration: "60 Min Sessions", schedule: "Monday -Friday", sessions: "60 Sessions (3 Month)" },
];

export default function FoundationPlans() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const openModal = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
    setSuccess(null);
    setError(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPlan(null);
    setForm({
      fullName: "",
      email: "",
      phone: "",
      message: "",
    });
    setSuccess(null);
    setError(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const res = await fetch("http://localhost:5000/api/englishfoundation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan: selectedPlan }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Enrollment successful!");
        setForm({ fullName: "", email: "", phone: "", message: "" });
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enrollment" className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
          Choose Your Foundation Plan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-lg flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {plan.title}
                </h3>
                <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                  <li>{plan.duration}</li>
                  <li>{plan.schedule}</li>
                  <li>{plan.sessions}</li>
                </ul>
              </div>
              <button
                onClick={() => openModal(plan)}
                className="bg-[#1a3e7d] hover:bg-[#143065] text-white font-semibold py-2 px-4 rounded shadow-lg transition-all"
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {showModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-full relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              ×
            </button>

            <h3 className="text-xl font-semibold mb-4 text-center text-blue-800">
              Enroll for {selectedPlan.title}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="fullName"
                placeholder="Your Full Name"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full border rounded-md p-2 border-gray-300"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded-md p-2 border-gray-300"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full border rounded-md p-2 border-gray-300"
              />
              <textarea
                name="message"
                placeholder="Any message (optional)"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full border rounded-md p-2 border-gray-300"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a3e7d] hover:bg-[#143065] text-white font-semibold py-2 px-4 rounded transition-all"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>

              {success && <p className="text-green-600 text-sm mt-2">{success}</p>}
              {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
