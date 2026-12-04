"use client";

import {
  certifications,
  experiences,
  extraSections,
  Locale,
  profile,
  projects,
  skillGroups,
  uiCopy,
} from "@/data/cv";

interface AtsResumeDocumentProps {
  locale: Locale;
}

/**
 * Exact 1:1 ATS print layout matching JAKFAR SHODIQ_CV ATS_PKU.pdf.
 * Hidden on screen, rendered exclusively for @media print (window.print()).
 * Automatically reflects any updates in src/data/cv.ts including extraSections.
 */
export default function AtsResumeDocument({ locale }: AtsResumeDocumentProps) {
  return (
    <div className="ats-print-sheet hidden print:block">
      {/* Header */}
      <header className="mb-3">
        <h1 className="text-[14pt] font-bold tracking-normal text-black uppercase">
          {profile.name}
        </h1>
        <p className="text-[11pt] text-black uppercase">{profile.role[locale]}</p>
        <p className="mt-0.5 text-[10pt] text-black">
          {profile.location} | {profile.phone} | {profile.email}
        </p>
        <p className="text-[10pt] text-black">
          GitHub: {profile.githubDisplay} | LinkedIn: {profile.linkedinDisplay}
        </p>
      </header>

      {/* PROFIL PERSONAL */}
      <section className="ats-section">
        <h2 className="ats-heading">{uiCopy.atsHeadings.profile[locale]}</h2>
        <p className="text-justify text-[10.5pt] leading-[1.4] text-black">
          {profile.summary[locale]}
        </p>
      </section>

      {/* KEAHLIHAN TEKNIS */}
      <section className="ats-section">
        <h2 className="ats-heading">{uiCopy.atsHeadings.skills[locale]}</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[10.5pt] leading-[1.38] text-black">
          {skillGroups.map((group) => (
            <li key={group.id}>
              <div className="font-bold">{group.title[locale]}</div>
              {group.subGroups && group.subGroups.length > 0 ? (
                <ul className="mt-0.5 list-[circle] space-y-0.5 pl-5">
                  {group.subGroups.map((sub) => (
                    <li key={sub.label.en}>
                      <span className="font-bold">{sub.label[locale]}:</span>{" "}
                      {sub.items.join(", ")}.
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{group.items?.join(", ")}.</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* PENGALAMAN KERJA */}
      <section className="ats-section">
        <h2 className="ats-heading">{uiCopy.atsHeadings.experience[locale]}</h2>
        <ul className="list-disc space-y-3 pl-5 text-[10.5pt] leading-[1.38] text-black">
          {experiences.map((exp) => (
            <li key={exp.id} className="ats-avoid-break">
              <div className="font-bold">{exp.role[locale]}</div>
              <div className="flex items-baseline justify-between gap-4">
                <span>{exp.organization}</span>
                <span className="shrink-0">{exp.period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-justify">
                {exp.highlights.map((h) => (
                  <li key={h.title.en}>
                    <span className="font-bold">{h.title[locale]}:</span>{" "}
                    {h.description[locale]}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* PROYEK MANDIRI */}
      <section className="ats-section">
        <h2 className="ats-heading">{uiCopy.atsHeadings.projects[locale]}</h2>
        <ul className="list-disc space-y-2.5 pl-5 text-[10.5pt] leading-[1.38] text-black">
          {projects.map((proj) => (
            <li key={proj.id} className="ats-avoid-break">
              <div className="font-bold">{proj.title[locale]}</div>
              <p className="text-justify">{proj.summary[locale]}</p>
              <p>
                <span className="font-bold">Tech:</span> {proj.tech.join(", ")}.
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* SERTIFIKAT & PELATIHAN */}
      <section className="ats-section">
        <h2 className="ats-heading">
          {uiCopy.atsHeadings.certifications[locale]}
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-[10.5pt] leading-[1.38] text-black">
          {certifications.map((cert) => (
            <li key={cert.id}>{cert.title}</li>
          ))}
        </ul>
      </section>

      {/* EXTRA DYNAMIC SECTIONS */}
      {extraSections.map((sec) => (
        <section key={sec.id} className="ats-section">
          <h2 className="ats-heading">{sec.title[locale]}</h2>

          {sec.format === "paragraph" && (
            <p className="text-justify text-[10.5pt] leading-[1.4] text-black">
              {sec.content[locale]}
            </p>
          )}

          {sec.format === "bullets" && (
            <ul className="list-disc space-y-1 pl-5 text-[10.5pt] leading-[1.38] text-black">
              {sec.items.map((item, idx) => (
                <li key={idx}>{item[locale]}</li>
              ))}
            </ul>
          )}

          {sec.format === "keyValue" && (
            <ul className="list-disc space-y-1 pl-5 text-[10.5pt] leading-[1.38] text-black">
              {sec.items.map((kv, idx) => (
                <li key={idx}>
                  <span className="font-bold">{kv.label[locale]}:</span>{" "}
                  {kv.value[locale]}
                </li>
              ))}
            </ul>
          )}

          {sec.format === "entries" && (
            <ul className="list-disc space-y-2.5 pl-5 text-[10.5pt] leading-[1.38] text-black">
              {sec.entries.map((entry, idx) => (
                <li key={idx} className="ats-avoid-break">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-bold">{entry.heading[locale]}</span>
                    {entry.period && !entry.subheading && (
                      <span className="shrink-0">{entry.period}</span>
                    )}
                  </div>
                  {entry.subheading && (
                    <div className="flex items-baseline justify-between gap-4">
                      <span>{entry.subheading[locale]}</span>
                      {entry.period && (
                        <span className="shrink-0">{entry.period}</span>
                      )}
                    </div>
                  )}
                  {entry.description && (
                    <p className="mt-0.5 text-justify">
                      {entry.description[locale]}
                    </p>
                  )}
                  {entry.bullets && entry.bullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-justify">
                      {entry.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b[locale]}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
