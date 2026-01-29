import React from "react";
import { GraduationCap, Briefcase, FileText, Download } from "lucide-react";

export default function Resume() {
  return (
    <section className="px-6 max-w-5xl mx-auto py-24 border-t border-white/5">
      <div className="flex flex-col md:flex-row gap-16">
        {/* Left Side: Education */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <GraduationCap className="text-emerald-500" /> Education
          </h2>

          <div className="relative border-l border-white/10 ml-3 pl-8 pb-12">
            <div className="absolute -left-[5px] top-0 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <h3 className="text-white font-bold">
              BSc in Software Engineering
            </h3>
            <p className="text-emerald-500 text-sm font-mono mt-1">
              Expected Graduation: 2027
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Focusing on Distributed Systems, Database Management, and Advanced
              Algorithms. Applying theoretical computer science to solve
              real-world backend challenges.
            </p>
          </div>
        </div>

        {/* Right Side: Quick Links & Resume */}
        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-3xl p-8 h-fit">
          <h2 className="text-xl font-bold text-white mb-4">
            Professional Dossier
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Looking for a Backend Engineering internship where I can contribute
            to API development, system optimization, and database architecture.
          </p>

          <div className="space-y-4">
            <a
              href="/Resume_Ekram_Asrar.pdf" // This matches the filename in your public folder
              download="Ekram_Asrar_Resume.pdf" // This is what the file will be named when they download it
              className="w-full flex items-center justify-between bg-emerald-600 hover:bg-emerald-500 text-black font-bold py-4 px-6 rounded-xl transition-all group cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FileText size={20} /> Download_CV.pdf
              </span>
              <Download
                size={18}
                className="group-hover:translate-y-1 transition-transform"
              />
            </a>

            <p className="text-[10px] text-center text-gray-600 font-mono tracking-tighter">
              PDF_SIZE: 1.2MB | LAST_UPDATED: JAN_2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
