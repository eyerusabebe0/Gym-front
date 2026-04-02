// pages/Programs.js
import React, { useState } from "react";

export default function Programs() {
  const [activeTab, setActiveTab] = useState("programs");

  const programs = [
    { 
      name: "🏋️‍♂️ Strength Training", 
      tagline: "Become Unstoppable",
      description: "Sculpt the physique you've always dreamed of. Heavy weights, big gains, and that post-workout pump that makes you feel INVINCIBLE.", 
      features: ["🔥 Heavy lifting zone", "📈 Progressive overload system", "🎯 Form perfection coaching", "💪 All levels welcome"] 
    },
    { 
      name: "❤️‍🔥 Cardio & Conditioning", 
      tagline: "Outrun Your Limits",
      description: "Get that heart pumping and those endorphins flowing. Burn calories like never before while building endurance that lasts.", 
      features: ["🏃 HIIT workouts", "🚴 Spin sessions", "📊 Heart rate tracking", "⚡ Energy boost guaranteed"] 
    },
    { 
      name: "💥 HIIT & Bootcamp", 
      tagline: "Maximum Results, Minimum Time",
      description: "45 minutes of pure FIRE. Push your limits, torch calories, and get that afterburn effect that keeps working even after you leave.", 
      features: ["⏱️ 45-min power sessions", "🔥 Full-body blasts", "👥 Small group energy", "📈 Beginner to beast"] 
    },
    { 
      name: "🧘 Group Fitness", 
      tagline: "Sweat Together, Grow Together",
      description: "High-fives, good vibes, and workouts that don't feel like work. Find your tribe and crush goals as a team!", 
      features: ["🧘‍♀️ Yoga & Pilates", "💃 Zumba party", "🥊 Boxing sessions", "🎵 Music that moves you"] 
    },
    { 
      name: "👑 Personal Training", 
      tagline: "Your Journey, Your Way",
      description: "One-on-one coaching that's ALL about YOU. Custom plans, accountability, and a trainer who believes in you as much as you do.", 
      features: ["📋 Custom workout plans", "🍎 Nutrition guidance", "📈 Weekly progress checks", "🗓️ Flexible scheduling"] 
    },
    { 
      name: "🏃‍♂️ Functional Fitness", 
      tagline: "Train for Real Life",
      description: "Move better, feel stronger, and crush daily activities with ease. It's not just about looking good — it's about LIVING good.", 
      features: ["🔄 Real-world movements", "🤸 Mobility training", "💪 Core powerhouse", "🛡️ Injury prevention"] 
    }
  ];

  const schedule = [
    { day: "Monday", classes: ["🌅 6:00 AM - Rise & Shine Yoga", "☀️ 12:00 PM - Lunch Crunch HIIT", "🌙 6:00 PM - Evening Bootcamp"] },
    { day: "Tuesday", classes: ["🌅 6:00 AM - Morning Spin", "☀️ 12:00 PM - Power Strength", "🌙 7:00 PM - Fight Club Boxing"] },
    { day: "Wednesday", classes: ["🌅 6:00 AM - Sunrise Yoga", "☀️ 12:00 PM - Midday HIIT", "🌙 6:00 PM - Zumba Party"] },
    { day: "Thursday", classes: ["🌅 6:00 AM - Cycle Crush", "☀️ 12:00 PM - Strength Surge", "🌙 7:00 PM - Boxing Blast"] },
    { day: "Friday", classes: ["🌅 6:00 AM - HIIT & Chill (Not really 😅)", "☀️ 12:00 PM - Yoga Flow", "🌙 6:00 PM - Weekend Kickoff Bootcamp"] },
    { day: "Saturday", classes: ["🌞 8:00 AM - Saturday Sweat", "🌞 10:00 AM - HIIT Party", "🌞 12:00 PM - Noon Spin"] },
    { day: "Sunday", classes: ["😌 9:00 AM - Recovery Yoga", "😌 11:00 AM - Gentle Cardio"] }
  ];

  return (
    <section className="bg-black min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-yellow-400/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-semibold">FIND YOUR FIT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4">
            PROGRAMS THAT <span className="text-yellow-400">HIT DIFFERENT</span>
          </h2>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            From beginner to beast — we've got something that'll make you excited to show up 💪
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {programs.map((program, idx) => (
            <div key={idx} className="group relative bg-gradient-to-br from-gray-900 to-black border border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/20">
              <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-400/10 rounded-full flex items-center justify-center group-hover:bg-yellow-400/20 transition">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">{program.name}</h3>
              <p className="text-white/70 text-sm mb-3 italic">"{program.tagline}"</p>
              <p className="text-gray-300 mb-4 leading-relaxed">{program.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {program.features.map((feature, i) => (
                  <span key={i} className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded-full">{feature}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Schedule Section - More engaging */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <div className="inline-block mb-4">
              <span className="bg-yellow-400/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-semibold">🗓️ WEEKLY VIBES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">WHEN TO <span className="text-yellow-400">SWEAT</span></h2>
            <p className="text-gray-300 text-lg">Find your perfect time to crush it — we've got classes ALL week long!</p>
            <p className="text-yellow-400 text-sm mt-2">⭐ Premium members get 24-hour early booking ⭐</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {schedule.map((day, idx) => (
              <div key={idx} className="border border-yellow-400/30 rounded-xl p-5 bg-black/40 hover:border-yellow-400 transition-all hover:scale-105">
                <h3 className="text-xl font-black text-yellow-400 mb-3 flex items-center gap-2">
                  <span>{day.day === "Monday" ? "🔥" : day.day === "Sunday" ? "😌" : "⚡"}</span>
                  {day.day}
                </h3>
                <ul className="space-y-2">
                  {day.classes.map((cls, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-center gap-2">
                      <span className="text-yellow-400">▹</span> {cls}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
}