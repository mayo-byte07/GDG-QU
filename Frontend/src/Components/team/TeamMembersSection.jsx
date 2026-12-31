import { useEffect, useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaCrown,
  FaUserTie,
  FaUserGraduate,
  FaUsers,
  FaTimes,
  FaStar,
  FaCode,
  FaGraduationCap,
} from "react-icons/fa";

import teamMembers from "../../data/teamMembers";

const colors = {
  blue: "#4285f4",
  green: "#34a853",
  yellow: "#f9ab00",
  red: "#ea4335",
};

const googlePalette = [colors.blue, colors.red, colors.yellow, colors.green];

const categoryStyles = {
  mentors: {
    color: colors.yellow,
    icon: <FaCrown />,
  },
  teamLead: {
    color: colors.red,
    icon: <FaUserTie />,
  },
  teamHeads: {
    color: colors.blue,
    icon: <FaUserGraduate />,
  },
  coreTeam: {
    color: colors.green,
    icon: <FaUsers />,
  },
  default: {
    color: colors.blue,
    icon: <FaUsers />,
  },
};

const socialIcons = {
  linkedin: <FaLinkedin />,
  github: <FaGithub />,
  twitter: <FaTwitter />,
  instagram: <FaInstagram />,
  email: <FaEnvelope />,
};

const ProfileModal = ({ member, category, onClose }) => {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [member, onClose]);

  if (!member) return null;
  const { color, icon } = categoryStyles[category] || categoryStyles.default;

  const degreeText = member.education;
  const bioText = member.fullBio || member.bio;
  const skills = member.skills || [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} profile`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Main Modal Container */}
      <div className="relative bg-white/95 backdrop-blur-2xl w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden transform transition-all animate-modalIn max-h-[90vh] flex flex-col">
        {/* Fixed Top 4-Color GDG Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 flex z-50">
          <div className="flex-1 bg-blue-500" />
          <div className="flex-1 bg-red-500" />
          <div className="flex-1 bg-yellow-500" />
          <div className="flex-1 bg-green-500" />
        </div>

        {/* Fixed Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute top-6 right-6 p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-all z-50 hover:rotate-90"
        >
          <FaTimes size={18} />
        </button>

        {/* Scrollable Content Wrapper */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col md:flex-row min-h-full">
            {/* Left Side: Photo & Contact (UNTOUCHED) */}
            <div className="md:w-[38%] bg-gray-50/70 p-10 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-100 shrink-0">
              <div className="relative mb-6">
                <div
                  className="absolute -inset-2 rounded-full blur-lg opacity-30 animate-pulse"
                  style={{ backgroundColor: color }}
                />
                <img
                  src={member.image}
                  alt={member.name}
                  className="relative h-44 w-44 rounded-full object-cover shadow-xl"
                />
              </div>

              <h2 className="text-3xl font-black text-gray-900 leading-tight">
                {member.name}
              </h2>
              <div className="mt-3 flex items-center justify-center space-x-2">
                <span className="text-lg" style={{ color }}>
                  {icon}
                </span>
                <p
                  className="font-bold text-sm tracking-widest uppercase opacity-75"
                  style={{ color }}
                >
                  {member.position}
                </p>
              </div>

              <div className="flex space-x-4 mt-8">
                {["github", "linkedin", "email"].map((platform) => {
                  const link = member.social?.[platform] || "";
                  const iconClassName = `p-3 bg-white rounded-2xl shadow-sm text-gray-400 transition-all ${
                    link
                      ? "hover:text-gray-900 hover:shadow-md hover:-translate-y-1"
                      : "cursor-default"
                  }`;

                  return link ? (
                    <a
                      key={platform}
                      href={link}
                      target={platform === "email" ? undefined : "_blank"}
                      rel={
                        platform === "email" ? undefined : "noopener noreferrer"
                      }
                      className={iconClassName}
                      title={platform}
                      aria-label={platform}
                    >
                      {socialIcons[platform]}
                    </a>
                  ) : (
                    <span
                      key={platform}
                      className={iconClassName}
                      title={platform}
                      aria-label={`${platform} link not set`}
                    >
                      {socialIcons[platform]}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Upgraded Info Layout */}
            <div className="md:w-[62%] p-8 sm:p-10 flex flex-col justify-between gap-7">
              <div className="space-y-7">
                {/* 1. Current Degree Block */}
                <section className="rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 p-4 flex items-center gap-4 shadow-sm">
                  <div
                    className="h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0"
                    style={{ backgroundColor: color }}
                  >
                    <FaGraduationCap size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                      Current Degree
                    </p>
                    <p className="text-base sm:text-lg font-extrabold text-slate-900">
                      {degreeText}
                    </p>
                    {member.university && (
                      <p className="text-xs font-medium text-slate-500">
                        {member.university}
                      </p>
                    )}
                  </div>
                </section>

                {/* 2. Bio Card */}
                {bioText && (
                  <section>
                    <div className="flex items-center space-x-2 mb-3">
                      <FaStar style={{ color }} />
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                        Bio
                      </h4>
                    </div>
                    <div
                      className="rounded-2xl bg-slate-50/90 border border-slate-200/70 p-5 border-l-4"
                      style={{ borderLeftColor: color }}
                    >
                      <p className="text-gray-700 text-[15.5px] sm:text-base leading-relaxed font-medium">
                        {bioText}
                      </p>
                    </div>
                  </section>
                )}

                {/* 3. Technical Expertise — Boxed Skill Blocks */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <FaCode style={{ color }} />
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                        Technical Expertise
                      </h4>
                    </div>
                    {skills.length > 0 && (
                      <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                        {skills.length}{" "}
                        {skills.length === 1 ? "Skill" : "Skills"}
                      </span>
                    )}
                  </div>

                  {skills.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {skills.map((skill, i) => {
                        const accent = googlePalette[i % googlePalette.length];
                        return (
                          <div
                            key={`${skill}-${i}`}
                            className="group flex items-center gap-2.5 px-3.5 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                            style={{
                              borderTopWidth: "3px",
                              borderTopColor: accent,
                            }}
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-125"
                              style={{ backgroundColor: accent }}
                            />
                            <span className="text-sm font-bold text-slate-800 leading-snug">
                              {skill}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400 italic">
                      No technical skills added yet.
                    </p>
                  )}
                </section>
              </div>

              {/* Footer Badge */}
              <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <div
                  className="px-5 py-2 rounded-full text-white text-xs font-black uppercase tracking-wider shadow-lg"
                  style={{ backgroundColor: color }}
                >
                  {member.badge}
                </div>
                <span className="text-xs font-semibold text-slate-400">
                  GDG on Campus • Quantum University
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamMemberCard = ({ member, setActiveMember }) => (
  <div className="flex flex-col items-center text-center group">
    <img
      src={member.image}
      alt={member.name}
      loading="lazy"
      className="h-40 w-40 rounded-full object-cover shadow-sm sm:h-44 sm:w-44"
    />
    <h3 className="mt-4 text-lg font-semibold text-gray-800">{member.name}</h3>
    <p className="text-sm font-medium text-gray-700">{member.position}</p>
    <p className="mt-0.5 text-xs text-gray-500">
      {member.degree || member.university}
    </p>
    <button
      type="button"
      className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 transition-all hover:bg-blue-600 hover:text-white hover:shadow-md"
      onClick={() => setActiveMember(member)}
    >
      View profile
    </button>
  </div>
);

const organizerMembers = teamMembers.filter(
  (member) => member.badge === "Organizer"
);
const coreTeamMembers = teamMembers.filter(
  (member) => member.badge !== "Organizer"
);

const TeamMembersSection = () => {
  const [activeMember, setActiveMember] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    if (!activeMember) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeMember]);

  const handleOpenModal = (member, category) => {
    setActiveMember(member);
    setActiveCategory(category);
  };

  const handleCloseModal = () => {
    setActiveMember(null);
    setActiveCategory(null);
  };

  const renderTeamSection = (title, icon, description, members, category) => {
    if (members.length === 0) return null;

    return (
      <div className="mb-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-white px-6 py-3 rounded-full border border-gray-200 shadow-lg mb-4">
            {icon}
            <span className="text-lg font-semibold text-gray-700">{title}</span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-12">
          {members.map((member) => (
            <div
              key={member.id}
              className="w-full max-w-[220px] sm:w-[calc(50%-1rem)] sm:max-w-none lg:w-[calc(25%-1.5rem)]"
            >
              <TeamMemberCard
                member={member}
                setActiveMember={(m) => handleOpenModal(m, category)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="team-members"
      className="scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white relative min-h-screen"
    >
      {activeMember && (
        <ProfileModal
          member={activeMember}
          category={activeCategory}
          onClose={handleCloseModal}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-6 py-3 rounded-full border border-blue-200 mb-6">
            <FaUsers className="text-blue-500" />
            <span className="text-lg font-semibold text-blue-600">
              Meet the Team
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Amazing{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
              Team
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the student organizers and core team members building our GDG
            on Campus community.
          </p>
        </div>

        {renderTeamSection(
          "Organizers",
          <FaCrown className="text-yellow-500" />,
          "Leading GDG on Campus at Quantum University.",
          organizerMembers,
          "teamLead"
        )}
        {renderTeamSection(
          "Core Team",
          <FaUsers className="text-green-500" />,
          "The team members who help our campus developer community thrive.",
          coreTeamMembers,
          "coreTeam"
        )}
      </div>

      <style>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(40px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .animate-modalIn {
          animation: modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
};

export default TeamMembersSection;