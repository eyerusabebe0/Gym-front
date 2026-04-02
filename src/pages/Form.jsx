// pages/Form.js
import { useSearchParams, useNavigate } from "react-router-dom";
import React, { useState } from "react";

function Form() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const plan = searchParams.get("plan") || "basic";
const [statusMsg, setStatusMsg] = useState("");
const [statusType, setStatusType] = useState(""); // "success" | "error"

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    plan: plan,
    preferredDays: [], // Array for multiple day selection
    preferredTime: "",
    startDate: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle checkbox for days (allow multiple selection)
  const handleDayChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({
        ...formData,
        preferredDays: [...formData.preferredDays, value]
      });
    } else {
      setFormData({
        ...formData,
        preferredDays: formData.preferredDays.filter(day => day !== value)
      });
    }
  };

  async function handleSubmit(e) {
  e.preventDefault();

  const errors = [];

  // Regex
  const nameRegex = /^[A-Za-z\s]{2,}$/;
  const phoneRegex = /^\d{10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Name
  if (!nameRegex.test(formData.name.trim())) {
    errors.push("❌ Name must be at least 2 letters and contain only alphabets.");
  }

  // Email
  if (!emailRegex.test(formData.email.trim())) {
    errors.push("❌ Please enter a valid email address.");
  }

  // Phone
  if (!phoneRegex.test(formData.phone.trim())) {
    errors.push("❌ Phone number must be exactly 10 digits.");
  }

  // Preferred days
  if (formData.preferredDays.length === 0) {
    errors.push("❌ Please select at least one preferred day.");
  }

  // Preferred time
  if (!formData.preferredTime) {
    errors.push("❌ Please select a preferred time slot.");
  }

  // Start date
  if (!formData.startDate) {
    errors.push("❌ Please select a start date.");
  }

  // Message length (optional)
  if (formData.message && formData.message.length > 200) {
    errors.push("❌ Message should not exceed 200 characters.");
  }

  // Show all errors
  if (errors.length > 0) {
    alert(errors.join("\n"));
    return;
  }

  try {
  const response = await fetch("http://localhost:5000/api/forms", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  });

  const data = await response.json();

  if (!response.ok) {
    setStatusMsg(data.message || "Something went wrong");
    setStatusType("error");
    return;
  }

  setStatusMsg(data.message);
  setStatusType("success");

  // reset form
  setFormData({
    name: "",
    email: "",
    phone: "",
    message: "",
    plan: plan,
    preferredDays: [],
    preferredTime: "",
    startDate: ""
  });
setTimeout(( )=>{ navigate("/")},3000)
 

} catch (error) {
  setStatusMsg("Server error. Try again later.");
  setStatusType("error");
}
}

  const getPlanDetails = () => {
    return plan === "premium" 
      ? { name: "Premium Plan", price: "2500 birr/month", features: "✨ 24/7 access • ✨ All group classes • ✨ 2 PT sessions" }
      : { name: "Basic Plan", price: "1200 birr/month", features: "🏋️ Off-peak access • 🔒 Locker room • 📋 Free assessment" };
  };

  const selectedPlan = getPlanDetails();

  const daysOfWeek = [
    { value: "monday", label: "Monday", emoji: "🔥" },
    { value: "tuesday", label: "Tuesday", emoji: "⚡" },
    { value: "wednesday", label: "Wednesday", emoji: "💪" },
    { value: "thursday", label: "Thursday", emoji: "🎯" },
    { value: "friday", label: "Friday", emoji: "🎉" },
    { value: "saturday", label: "Saturday", emoji: "🌟" },
    { value: "sunday", label: "Sunday", emoji: "😌" }
  ];

  const timeSlots = [
    { value: "5am-7am", label: "🌅 Early Bird (5:00 AM - 7:00 AM)", description: "Start your day with energy" },
    { value: "7am-9am", label: "☀️ Morning Boost (7:00 AM - 9:00 AM)", description: "Perfect before work" },
    { value: "9am-11am", label: "📅 Late Morning (9:00 AM - 11:00 AM)", description: "Avoid the rush" },
    { value: "11am-1pm", label: "🍽️ Lunch Crunch (11:00 AM - 1:00 PM)", description: "Midday workout" },
    { value: "1pm-3pm", label: "💼 Afternoon (1:00 PM - 3:00 PM)", description: "Beat the afternoon slump" },
    { value: "3pm-5pm", label: "🌤️ Late Afternoon (3:00 PM - 5:00 PM)", description: "Pre-evening session" },
    { value: "5pm-7pm", label: "🌙 Prime Time (5:00 PM - 7:00 PM)", description: "Most popular slot" },
    { value: "7pm-9pm", label: "⭐ Evening (7:00 PM - 9:00 PM)", description: "Wind down with a workout" },
    { value: "9pm-11pm", label: "🌃 Night Owl (9:00 PM - 11:00 PM)", description: "Late night gains" }
  ];

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="min-h-screen bg-black py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <span className="bg-yellow-400/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-semibold">✨ JOIN THE TRIBE ✨</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            LET'S DO <span className="text-yellow-400">THIS!</span>
          </h2>
          <p className="text-gray-300">You're one step away from becoming the best version of yourself 💪</p>
        </div>

        {/* Selected Plan Display - Enhanced */}
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-400/5 border border-yellow-400 rounded-lg p-5 mb-8 text-center transform hover:scale-105 transition duration-300">
          <p className="text-yellow-400 font-bold text-sm uppercase tracking-wide">🎯 Your Selected Plan</p>
          <p className="text-white text-2xl font-bold mt-1">{selectedPlan.name}</p>
          <p className="text-yellow-400 text-xl font-black mt-1">{selectedPlan.price}</p>
          <p className="text-gray-400 text-sm mt-2">{selectedPlan.features}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-black/50 border border-yellow-400/30 rounded-xl p-6 md:p-8 space-y-6 shadow-2xl">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="text-yellow-400 font-bold text-lg border-b border-yellow-400/30 pb-2">👤 YOUR INFO</h3>
            
            <div>
              <label className="text-gray-200 font-semibold block mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-yellow-400 bg-black text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              />
            </div>

            <div>
              <label className="text-gray-200 font-semibold block mb-2">Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-yellow-400 bg-black text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              />
            </div>

            <div>
              <label className="text-gray-200 font-semibold block mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="10 digit phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-yellow-400 bg-black text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Schedule Preferences */}
          <div className="space-y-4">
            <h3 className="text-yellow-400 font-bold text-lg border-b border-yellow-400/30 pb-2">📅 YOUR SCHEDULE</h3>
            
            {/* Preferred Days - Checkboxes for multiple selection */}
            <div>
              <label className="text-gray-200 font-semibold block mb-3">Preferred Days * <span className="text-yellow-400 text-sm">(Select all that apply)</span></label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {daysOfWeek.map((day) => (
                  <label key={day.value} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      value={day.value}
                      checked={formData.preferredDays.includes(day.value)}
                      onChange={handleDayChange}
                      className="w-4 h-4 accent-yellow-400"
                    />
                    <span className="text-gray-300 group-hover:text-yellow-400 transition">
                      {day.emoji} {day.label}
                    </span>
                  </label>
                ))}
              </div>
              {formData.preferredDays.length > 0 && (
                <p className="text-yellow-400 text-xs mt-2">
                  ✅ You selected: {formData.preferredDays.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(", ")}
                </p>
              )}
            </div>

            {/* Preferred Time Slot - Radio buttons */}
            <div>
              <label className="text-gray-200 font-semibold block mb-3">Preferred Time Slot *</label>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scroll">
                {timeSlots.map((slot) => (
                  <label key={slot.value} className="flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-yellow-400/5 transition group">
                    <input
                      type="radio"
                      name="preferredTime"
                      value={slot.value}
                      checked={formData.preferredTime === slot.value}
                      onChange={handleChange}
                      className="mt-1 accent-yellow-400"
                      required
                    />
                    <div className="flex-1">
                      <span className="text-gray-200 font-medium group-hover:text-yellow-400 transition">
                        {slot.label}
                      </span>
                      <p className="text-gray-500 text-xs">{slot.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Start Date */}
            <div>
              <label className="text-gray-200 font-semibold block mb-2">Preferred Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                min={today}
                required
                className="w-full p-3 rounded-lg border border-yellow-400 bg-black text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              />
              <p className="text-gray-500 text-xs mt-1">📅 Choose when you want to begin your fitness journey</p>
            </div>
          </div>

          {/* Additional Message */}
          <div>
            <label className="text-gray-200 font-semibold block mb-2">💬 Anything else? (Optional)</label>
            <textarea
              name="message"
              rows="3"
              placeholder="Questions? Special requests? Let us know!"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-yellow-400 bg-black text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
            ></textarea>
          </div>

          {statusMsg && (
  <div
    className={`p-3  text-center font-semibold ${
      statusType === "success"
        ? " text-green-400 "
        : " text-red-400  "
    }`}
  >
    {statusMsg}
  </div>
)}

          {/* Submit Button */}
          <button type="submit" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition transform hover:scale-[1.02] text-lg shadow-lg">
            🚀 JOIN NOW - CLAIM YOUR SPOT 🚀
          </button>

          <p className="text-gray-500 text-xs text-center mt-4">
            By submitting, you agree to our terms. We'll contact you within 24 hours to confirm your membership!
          </p>
        </form>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: #1a1a1a;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #eab308;
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
}

export default Form;