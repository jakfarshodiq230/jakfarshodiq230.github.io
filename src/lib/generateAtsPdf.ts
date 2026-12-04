import {
  certifications,
  CustomSection,
  experiences,
  extraSections,
  Locale,
  profile,
  projects,
  skillGroups,
  uiCopy,
} from "@/data/cv";

/**
 * Generates an ATS-compliant vector-text PDF (A4, Times font, exact layout of
 * JAKFAR SHODIQ_CV ATS_PKU.pdf) directly from src/data/cv.ts.
 * Any updates to experiences, skills, projects, certifications, or extraSections
 * are automatically included in the downloaded PDF.
 */
export async function downloadAtsCvPdf(locale: Locale): Promise<void> {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 22;
  const marginTop = 20;
  const marginBottom = 18;
  const contentWidth = pageWidth - marginX * 2;
  const lineHeight = 4.9;

  let y = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(12);
    y += 3.5;
    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.5;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.45);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.8;
  };

  const drawJustifiedLine = (
    line: string,
    x: number,
    maxWidth: number,
    isLastLine: boolean
  ) => {
    const trimmed = line.trim();
    if (isLastLine || !trimmed.includes(" ")) {
      doc.text(trimmed, x, y);
      return;
    }
    const words = trimmed.split(/\s+/);
    if (words.length <= 1) {
      doc.text(trimmed, x, y);
      return;
    }
    const wordsWidth = words.reduce((sum, w) => sum + doc.getTextWidth(w), 0);
    const gap = (maxWidth - wordsWidth) / (words.length - 1);
    // Avoid unnatural stretched gaps on very short lines
    if (gap <= 0 || gap > 6) {
      doc.text(trimmed, x, y);
      return;
    }
    let cursorX = x;
    for (const word of words) {
      doc.text(word, cursorX, y);
      cursorX += doc.getTextWidth(word) + gap;
    }
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    style: "normal" | "bold" | "italic" = "normal",
    size = 10.5,
    extraGap = 1.2,
    justify = true
  ) => {
    doc.setFont("times", style);
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    lines.forEach((line, i) => {
      ensureSpace(lineHeight);
      if (justify) {
        drawJustifiedLine(line, x, maxWidth, i === lines.length - 1);
      } else {
        doc.text(line, x, y);
      }
      y += lineHeight;
    });
    y += extraGap;
  };

  const drawLabeledBullet = (
    label: string,
    body: string,
    bulletX: number,
    textX: number,
    bulletChar = "•"
  ) => {
    const maxWidth = pageWidth - marginX - textX;
    const prefix = label ? `${label}: ` : "";
    const fullText = `${prefix}${body}`;

    doc.setFont("times", "normal");
    doc.setFontSize(10.5);
    const lines = doc.splitTextToSize(fullText, maxWidth) as string[];

    ensureSpace(lineHeight * Math.min(lines.length, 3));
    doc.setFont("times", "normal");
    doc.text(bulletChar, bulletX, y);

    if (!label) {
      lines.forEach((line, i) => {
        ensureSpace(lineHeight);
        drawJustifiedLine(line, textX, maxWidth, i === lines.length - 1);
        y += lineHeight;
      });
      y += 0.8;
      return;
    }

    // Render first line(s) with bold label cleanly
    const labelLines = doc.splitTextToSize(prefix, maxWidth) as string[];
    if (labelLines.length === 1) {
      doc.setFont("times", "bold");
      const labelWidth = doc.getTextWidth(prefix);
      const firstLineRemaining = maxWidth - labelWidth;
      const words = body.split(" ");
      let firstLineBody = "";
      let idx = 0;

      doc.setFont("times", "normal");
      while (idx < words.length) {
        const candidate = firstLineBody ? `${firstLineBody} ${words[idx]}` : words[idx];
        if (doc.getTextWidth(candidate) <= firstLineRemaining) {
          firstLineBody = candidate;
          idx++;
        } else {
          break;
        }
      }

      const restText = words.slice(idx).join(" ");
      const hasMoreLines = restText.length > 0;

      ensureSpace(lineHeight);
      doc.setFont("times", "bold");
      doc.text(prefix, textX, y);
      if (firstLineBody) {
        doc.setFont("times", "normal");
        drawJustifiedLine(
          firstLineBody,
          textX + labelWidth,
          firstLineRemaining,
          !hasMoreLines
        );
      }
      y += lineHeight;

      if (hasMoreLines) {
        const restLines = doc.splitTextToSize(restText, maxWidth) as string[];
        doc.setFont("times", "normal");
        restLines.forEach((line, i) => {
          ensureSpace(lineHeight);
          drawJustifiedLine(line, textX, maxWidth, i === restLines.length - 1);
          y += lineHeight;
        });
      }
    } else {
      // Multi-line bold label followed by normal justified description
      doc.setFont("times", "bold");
      labelLines.forEach((lLine, i) => {
        ensureSpace(lineHeight);
        drawJustifiedLine(lLine, textX, maxWidth, i === labelLines.length - 1);
        y += lineHeight;
      });
      doc.setFont("times", "normal");
      const bodyLines = doc.splitTextToSize(body, maxWidth) as string[];
      bodyLines.forEach((bLine, i) => {
        ensureSpace(lineHeight);
        drawJustifiedLine(bLine, textX, maxWidth, i === bodyLines.length - 1);
        y += lineHeight;
      });
    }
    y += 0.8;
  };

  // ================= HEADER =================
  doc.setFont("times", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(profile.name.toUpperCase(), marginX, y);
  y += 5.5;

  doc.setFont("times", "normal");
  doc.setFontSize(11);
  doc.text(profile.role[locale].toUpperCase(), marginX, y);
  y += 5;

  doc.setFontSize(10);
  doc.text(
    `${profile.location} | ${profile.phone} | ${profile.email}`,
    marginX,
    y
  );
  y += 4.6;
  doc.text(
    `GitHub: ${profile.githubDisplay} | LinkedIn: ${profile.linkedinDisplay}`,
    marginX,
    y
  );
  y += 3;

  // ================= 1. PROFIL PERSONAL =================
  drawSectionHeader(uiCopy.atsHeadings.profile[locale]);
  drawWrappedText(profile.summary[locale], marginX, contentWidth, "normal", 10.5, 1.5);

  // ================= 2. KEAHLIHAN TEKNIS =================
  drawSectionHeader(uiCopy.atsHeadings.skills[locale]);
  for (const group of skillGroups) {
    ensureSpace(10);
    doc.setFont("times", "bold");
    doc.setFontSize(10.5);
    doc.text("•", marginX + 3, y);
    doc.text(group.title[locale], marginX + 8, y);
    y += lineHeight;

    if (group.subGroups && group.subGroups.length > 0) {
      for (const sub of group.subGroups) {
        drawLabeledBullet(
          sub.label[locale],
          `${sub.items.join(", ")}.`,
          marginX + 10,
          marginX + 15,
          "o"
        );
      }
    } else if (group.items && group.items.length > 0) {
      drawWrappedText(
        `${group.items.join(", ")}.`,
        marginX + 8,
        contentWidth - 8,
        "normal",
        10.5,
        0.8
      );
    }
  }

  // ================= 3. PENGALAMAN KERJA =================
  drawSectionHeader(uiCopy.atsHeadings.experience[locale]);
  for (const exp of experiences) {
    ensureSpace(16);
    doc.setFont("times", "bold");
    doc.setFontSize(10.5);
    doc.text("•", marginX + 3, y);
    doc.text(exp.role[locale], marginX + 8, y);
    y += lineHeight;

    // Organization (left) & Period (right) on the same line
    doc.setFont("times", "normal");
    doc.setFontSize(10.5);
    doc.text(exp.organization, marginX + 8, y);
    doc.text(exp.period, pageWidth - marginX, y, { align: "right" });
    y += lineHeight + 0.6;

    for (const h of exp.highlights) {
      drawLabeledBullet(
        h.title[locale],
        h.description[locale],
        marginX + 10,
        marginX + 15,
        "•"
      );
    }
    y += 1;
  }

  // ================= 4. PROYEK MANDIRI =================
  drawSectionHeader(uiCopy.atsHeadings.projects[locale]);
  for (const proj of projects) {
    ensureSpace(18);
    doc.setFont("times", "bold");
    doc.setFontSize(10.5);
    doc.text("•", marginX + 3, y);
    doc.text(proj.title[locale], marginX + 8, y);
    y += lineHeight;

    drawWrappedText(proj.summary[locale], marginX + 8, contentWidth - 8, "normal", 10.5, 0.3);

    // Bold "Tech:" + normal tech stack
    const techLabel = "Tech: ";
    const techText = `${proj.tech.join(", ")}.`;
    doc.setFont("times", "bold");
    const techLabelW = doc.getTextWidth(techLabel);
    doc.setFont("times", "normal");
    const techLines = doc.splitTextToSize(
      techText,
      contentWidth - 8 - techLabelW
    ) as string[];

    ensureSpace(lineHeight);
    doc.setFont("times", "bold");
    doc.text(techLabel, marginX + 8, y);
    doc.setFont("times", "normal");
    if (techLines.length > 0) {
      doc.text(techLines[0], marginX + 8 + techLabelW, y);
      y += lineHeight;
      for (let i = 1; i < techLines.length; i++) {
        ensureSpace(lineHeight);
        doc.text(techLines[i], marginX + 8, y);
        y += lineHeight;
      }
    }
    y += 1.5;
  }

  // ================= 5. SERTIFIKAT & PELATIHAN =================
  drawSectionHeader(uiCopy.atsHeadings.certifications[locale]);
  for (const cert of certifications) {
    drawLabeledBullet("", cert.title, marginX + 3, marginX + 8, "•");
  }

  // ================= 6. DYNAMIC EXTRA SECTIONS =================
  const renderCustomSection = (sec: CustomSection) => {
    drawSectionHeader(sec.title[locale]);
    if (sec.format === "paragraph") {
      drawWrappedText(sec.content[locale], marginX, contentWidth, "normal", 10.5, 1.5);
    } else if (sec.format === "bullets") {
      for (const item of sec.items) {
        drawLabeledBullet("", item[locale], marginX + 3, marginX + 8, "•");
      }
    } else if (sec.format === "keyValue") {
      for (const kv of sec.items) {
        drawLabeledBullet(kv.label[locale], kv.value[locale], marginX + 3, marginX + 8, "•");
      }
    } else if (sec.format === "entries") {
      for (const entry of sec.entries) {
        ensureSpace(14);
        doc.setFont("times", "bold");
        doc.setFontSize(10.5);
        doc.text("•", marginX + 3, y);
        doc.text(entry.heading[locale], marginX + 8, y);
        if (entry.period && !entry.subheading) {
          doc.setFont("times", "normal");
          doc.text(entry.period, pageWidth - marginX, y, { align: "right" });
        }
        y += lineHeight;

        if (entry.subheading) {
          doc.setFont("times", "normal");
          doc.text(entry.subheading[locale], marginX + 8, y);
          if (entry.period) {
            doc.text(entry.period, pageWidth - marginX, y, { align: "right" });
          }
          y += lineHeight;
        }
        if (entry.description) {
          drawWrappedText(entry.description[locale], marginX + 8, contentWidth - 8, "normal", 10.5, 0.5);
        }
        if (entry.bullets) {
          for (const b of entry.bullets) {
            drawLabeledBullet("", b[locale], marginX + 10, marginX + 15, "•");
          }
        }
        y += 1;
      }
    }
  };

  for (const sec of extraSections) {
    renderCustomSection(sec);
  }

  const fileSuffix = locale === "id" ? "ID" : "EN";
  doc.save(`JAKFAR_SHODIQ_CV_ATS_${fileSuffix}.pdf`);
}
