"use client";

import React, { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  personalInfo,
  education,
  organizations,
  skillGroups,
  portfolioProjects,
} from "@/lib/data";
import {
  GraduationCap,
  Calendar,
  User,
  Target,
  PenTool,
  Brain,
  HeartHandshake,
  MessageCircle,
  Wrench,
  Building2,
} from "lucide-react";

export default function About() {
  const [activeEduTab, setActiveEduTab] = useState(0);
  const totalSkills = skillGroups.reduce((acc, g) => acc + g.items.length, 0);
  const webProjectCount = portfolioProjects.filter(
    (p) => p.category === "website"
  ).length;

  return (
    <section id="about" className="py-14 sm:py-20 relative bg-[#faf8ff] border-y-3.5 border-black">
      {/* Marquee Banner */}
      <div className="w-full bg-[#ffdb58] border-b-3 border-black py-2.5 sm:py-3 overflow-hidden whitespace-nowrap mb-8 sm:mb-12 select-none shadow-[inset_0_-2px_0_rgba(0,0,0,1)]">
        <div className="inline-flex gap-8 items-center font-black text-xs sm:text-sm md:text-base tracking-wider uppercase animate-marquee">
          <span>Front-End Development</span>
          <span aria-hidden="true">•</span>
          <span>Social Media Design</span>
          <span aria-hidden="true">•</span>
          <span>Typography Specialist</span>
          <span aria-hidden="true">•</span>
          <span>Traveler &amp; Explorer</span>
          <span aria-hidden="true">•</span>
          <span>Dicoding Certified</span>
          <span aria-hidden="true">•</span>
          <span>Front-End Development</span>
          <span aria-hidden="true">•</span>
          <span>Social Media Design</span>
          <span aria-hidden="true">•</span>
          <span>Typography Specialist</span>
          <span aria-hidden="true">•</span>
          <span>Traveler &amp; Explorer</span>
          <span aria-hidden="true">•</span>
          <span>Dicoding Certified</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-block px-3.5 py-1 bg-[#88aaee] text-black border-2.5 border-black rounded-xl font-black text-xs md:text-sm uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-2.5 sm:mb-3 rotate-[-1deg]">
            Kenali Saya Lebih Dekat
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight">
            Tentang <span className="bg-[#bc95d4] px-3 py-0.5 border-2.5 border-black rounded-xl inline-block rotate-1">Saya</span>
          </h1>
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base font-medium text-neutral-700">
            Perjalanan pendidikan, pengalaman organisasi, dan dedikasi saya dalam dunia teknologi & kreatif.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Bio & Skills */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Bio Card - Neobrutalism Sticky Note Style */}
            <ScrollReveal>
              <div className="relative bg-white border-3 border-black rounded-2xl p-4 sm:p-6 md:p-8 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                {/* Tape sticker on top */}
                <div className="absolute -top-3 right-4 sm:right-8 px-3 py-0.5 tape-badge font-mono text-[10px] font-black uppercase text-black border border-black rotate-2">
                  PROFILE STORY
                </div>

                <div className="flex items-center gap-2 mb-3.5 sm:mb-4 pb-2.5 sm:pb-3 border-b-2.5 border-black">
                  <span className="p-1.5 sm:p-2 bg-[#ffdb58] border-2 border-black rounded-lg font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <User size={18} className="stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-black">
                      Bio &amp; Cerita Saya
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-neutral-600">{personalInfo.title}</p>
                  </div>
                </div>

                {/* Story Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
                  <div className="p-3 bg-[#e0d1ff] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <span className="font-black text-xs uppercase text-black inline-flex items-center gap-1.5 mb-1">
                      <Target size={14} className="stroke-[2.5]" aria-hidden="true" />
                      <span>Fokus Utama</span>
                    </span>
                    <p className="text-xs font-semibold text-neutral-800">Antarmuka Pengguna (UI) yang responsif, taktil, dan estetis.</p>
                  </div>
                  <div className="p-3 bg-[#fef08a] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <span className="font-black text-xs uppercase text-black inline-flex items-center gap-1.5 mb-1">
                      <PenTool size={14} className="stroke-[2.5]" aria-hidden="true" />
                      <span>Minat Kreatif</span>
                    </span>
                    <p className="text-xs font-semibold text-neutral-800">Social Media Design, Typography, dan eksplorasi visual branding.</p>
                  </div>
                </div>

                {/* Personality & Persona Badges (Authentic Instagram & LinkedIn Data) */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3.5 sm:mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#ffdb58] border-2 border-black rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Brain size={14} className="stroke-[2.5]" aria-hidden="true" />
                    <span>{personalInfo.mbti}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#a3e635] border-2 border-black rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {personalInfo.socialBattery}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#ff90e8] border-2 border-black rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {personalInfo.vibe}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#88aaee] border-2 border-black rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <HeartHandshake size={14} className="stroke-[2.5]" aria-hidden="true" />
                    <span>Info Positif</span>
                  </span>
                </div>

                <p className="text-xs md:text-sm font-medium text-neutral-800 leading-relaxed mb-4">
                  {personalInfo.bio}
                </p>

                {/* 4 Real Metric Cards (Authentic Data) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4">
                  <div className="p-2.5 sm:p-3 bg-[#ffdb58] border-2.5 border-black rounded-xl text-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-102 transition-transform">
                    <span className="font-black text-2xl sm:text-3xl text-black block leading-none">{webProjectCount}+</span>
                    <span className="font-extrabold text-[10px] sm:text-xs uppercase tracking-wider text-black block mt-1">Proyek Web</span>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#a3e635] border-2.5 border-black rounded-xl text-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-102 transition-transform">
                    <span className="font-black text-2xl sm:text-3xl text-black block leading-none">20+</span>
                    <span className="font-extrabold text-[10px] sm:text-xs uppercase tracking-wider text-black block mt-1">Tipografi</span>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#ff90e8] border-2.5 border-black rounded-xl text-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-102 transition-transform">
                    <span className="font-black text-2xl sm:text-3xl text-black block leading-none">{personalInfo.instagramFollowers}</span>
                    <span className="font-extrabold text-[10px] sm:text-xs uppercase tracking-wider text-black block mt-1">IG Followers</span>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#88aaee] border-2.5 border-black rounded-xl text-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-102 transition-transform">
                    <span className="font-black text-lg sm:text-2xl text-black block leading-none pt-0.5">Smile Train</span>
                    <span className="font-extrabold text-[10px] sm:text-xs uppercase tracking-wider text-black block mt-1">Partner</span>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 bg-[#bbf7d0] border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-start gap-2.5">
                  <MessageCircle size={16} className="stroke-[2.5] text-black shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs md:text-sm font-extrabold text-black">
                    {personalInfo.friendMessage}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Skills & Expertise (Bento Grid Style) */}
            <ScrollReveal delay={60}>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-[#ffdb58] border-2 border-black rounded-lg font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Wrench size={16} className="stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg md:text-xl font-black text-black">
                      Keahlian & Toolkit (Bento)
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-black bg-white px-2.5 py-1 border-2 border-black rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    {totalSkills} Tools
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skillGroups.map((group) => (
                    <div
                      key={group.title}
                      className={`p-5 ${group.color} border-3 border-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-black">
                          <span className="p-1.5 bg-white border-2 border-black rounded-lg font-mono text-xs font-black">
                            {group.tag}
                          </span>
                          <h4 className="font-black text-sm uppercase tracking-wide text-black">
                            {group.title}
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="px-2.5 py-1 bg-white text-black font-extrabold text-xs border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Education Tabs & Organizations */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Education Card */}
            <ScrollReveal delay={40}>
              <div className="bg-white border-3 border-black rounded-2xl p-4 sm:p-6 md:p-8 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4 pb-2.5 sm:pb-3 border-b-2.5 border-black">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 sm:p-2 bg-[#88aaee] border-2 border-black rounded-lg font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <GraduationCap size={20} className="stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-black">
                      Pendidikan &amp; MBKM
                    </h3>
                  </div>
                </div>

                {/* Education Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                  {education.map((category, idx) => (
                    <button
                      type="button"
                      key={category.category}
                      onClick={() => setActiveEduTab(idx)}
                      className={`px-3.5 py-2 sm:px-4 sm:py-2 min-h-[44px] flex items-center justify-center font-black text-xs md:text-sm rounded-xl border-2.5 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all cursor-pointer ${activeEduTab === idx
                          ? "bg-[#bc95d4] text-black -translate-y-0.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                        }`}
                    >
                      {category.category}
                    </button>
                  ))}
                </div>

                {/* Education Items */}
                <div className="space-y-3 sm:space-y-4">
                  {education[activeEduTab].items.map((item, i) => (
                    <div
                      key={i}
                      className="p-3.5 sm:p-4 bg-[#faf8ff] border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#e0d1ff]/50 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-1">
                        <h4 className="font-extrabold text-sm md:text-base text-black">
                          {item.title}
                        </h4>
                        <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-black px-2 sm:px-2.5 py-0.5 bg-[#ffdb58] border-2 border-black rounded-md shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                          <Calendar size={12} /> {item.period}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm font-medium text-neutral-700 leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Organizations Card */}
            <ScrollReveal delay={80}>
              <div className="bg-white border-3 border-black rounded-2xl p-4 sm:p-6 md:p-8 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-2 mb-3.5 sm:mb-4 pb-2.5 sm:pb-3 border-b-2.5 border-black">
                  <span className="p-1.5 sm:p-2 bg-[#ff90e8] border-2 border-black rounded-lg font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Building2 size={20} className="stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-black">
                      Organisasi & Pengabdian Sosial
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-neutral-600">Komunitas, Relawan & Seni Kreatif</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {organizations.map((org, i) => (
                    <div
                      key={i}
                      className="p-3.5 sm:p-4 bg-[#faf8ff] border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ff90e8]/20 transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-1.5 sm:gap-2 mb-1.5">
                        <div>
                          <h4 className="font-extrabold text-sm md:text-base text-black">
                            {org.title}
                          </h4>
                          <span className="text-xs font-bold text-[#6344d4] block">
                            {org.role}
                          </span>
                        </div>
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-[#ffdb58] border-1.5 border-black rounded-md shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                          {org.badge}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm font-medium text-neutral-700 leading-relaxed">
                        {org.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
