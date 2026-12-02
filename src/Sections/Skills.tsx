import React from "react";

const mobileSkills = [
  { name: "Flutter", icon: "💙" },
  { name: "Dart", icon: "🎯" },
  { name: "Provider", icon: "🔄" },
  { name: "Drift / SQLite", icon: "🗄️" },
  { name: "SharedPreferences", icon: "💾" },
];

const securitySkills = [
  { name: "AES-GCM (Pointy Castle)", icon: "🔐" },
  { name: "Biometric Auth", icon: "👆" },
  { name: "Passkeys", icon: "🔑" },
  { name: "Firebase Auth", icon: "🔥" },
];

const backendSkills = [
  { name: "REST APIs", icon: "🌐" },
  { name: "SAP OData (B1)", icon: "🏢" },
  { name: "Dio", icon: "📡" },
  { name: "Firebase / FCM", icon: "☁️" },
  { name: "Cloudinary", icon: "🖼️" },
];

const toolsSkills = [
  { name: "Git / GitHub", icon: "🐙" },
  { name: "Android Studio", icon: "🤖" },
  { name: "VS Code", icon: "💻" },
  { name: "Play Store / App Store", icon: "🏪" },
];

const SkillCard = ({
  title,
  skills,
}: {
  title: string;
  skills: { name: string; icon: string }[];
}) => {
  return (
    <div className="rounded-3xl border border-[#3b2a6b] bg-[#13111C]/80 p-8 shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-md">
      <h3 className="mb-8 text-center text-2xl font-semibold text-white/90">
        {title}
      </h3>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1b1727] px-4 py-3 text-sm font-medium text-white/80 transition-all hover:border-purple-500/50 hover:bg-[#231d35]"
          >
            <span className="text-xl">{skill.icon}</span>
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="w-full py-20 px-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Technical Skills
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            My expertise spans mobile development, enterprise security, and
            complex backend integrations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <SkillCard title="Mobile Development" skills={mobileSkills} />
          <SkillCard title="Security & Auth" skills={securitySkills} />
          <SkillCard title="Backend & APIs" skills={backendSkills} />
          <SkillCard title="Tools & Deployment" skills={toolsSkills} />
        </div>
      </div>
    </section>
  );
}
