import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import {
  CitationSegment,
  GeneratedKarilDocument,
  SavedCitationEntry,
} from './karilCitationEngine';

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildCitationTextRuns(segments: readonly CitationSegment[]): TextRun[] {
  return segments.map(
    (seg) =>
      new TextRun({
        text: seg.text,
        italics: Boolean(seg.italic),
        font: 'Times New Roman',
        size: 24, // 12pt
        color: '111827',
      })
  );
}

export async function exportBibliographyDocx(
  entries: readonly SavedCitationEntry[],
  documentTitle = 'Daftar Pustaka APA 7'
): Promise<void> {
  const paragraphs: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 280, line: 360 },
      children: [
        new TextRun({
          text: documentTitle.toUpperCase(),
          bold: true,
          font: 'Times New Roman',
          size: 28,
          color: '002868',
        }),
      ],
    }),
  ];

  if (entries.length === 0) {
    paragraphs.push(
      new Paragraph({
        spacing: { line: 360 },
        children: [
          new TextRun({
            text: '(Belum ada entri sitasi yang disimpan.)',
            italics: true,
            font: 'Times New Roman',
            size: 24,
          }),
        ],
      })
    );
  } else {
    for (const entry of entries) {
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.BOTH,
          indent: { left: 720, hanging: 720 }, // Standard APA 7 0.5-inch hanging indent
          spacing: { after: 180, line: 360 }, // 1.5 line spacing
          children: buildCitationTextRuns(entry.segments),
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1700 },
          },
        },
        children: paragraphs,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, 'Daftar_Pustaka_APA7_UT.docx');
}

export async function exportKarilDocumentDocx(docData: GeneratedKarilDocument): Promise<void> {
  const children: Array<Paragraph | Table> = [];

  // Cover Page / Header Identity
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 200 },
      children: [
        new TextRun({
          text: docData.templateLabel.toUpperCase(),
          bold: true,
          font: 'Times New Roman',
          size: 26,
          color: '003B8E',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 360, line: 360 },
      children: [
        new TextRun({
          text: docData.titleText.toUpperCase(),
          bold: true,
          font: 'Times New Roman',
          size: 28,
          color: '0F172A',
        }),
      ],
    })
  );

  // Identity Table
  const identityTableRows = docData.identityRows.map(
    (row) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 34, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F1F5F9' },
            children: [
              new Paragraph({
                spacing: { before: 60, after: 60 },
                children: [
                  new TextRun({
                    text: row.label,
                    bold: true,
                    font: 'Times New Roman',
                    size: 22,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 66, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                spacing: { before: 60, after: 60 },
                children: [
                  new TextRun({
                    text: row.value,
                    font: 'Times New Roman',
                    size: 22,
                  }),
                ],
              }),
            ],
          }),
        ],
      })
  );

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
        insideVertical: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
      },
      rows: identityTableRows,
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 600, after: 120 },
      children: [
        new TextRun({
          text: docData.institutionHeader,
          bold: true,
          font: 'Times New Roman',
          size: 24,
          color: '002868',
        }),
      ],
    }),
    new Paragraph({
      children: [new PageBreak()],
    })
  );

  // Abstract
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 180 },
      children: [
        new TextRun({
          text: 'ABSTRAK',
          bold: true,
          font: 'Times New Roman',
          size: 24,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.BOTH,
      spacing: { after: 140, line: 300 },
      children: [
        new TextRun({
          text: docData.abstractText,
          font: 'Times New Roman',
          size: 22,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 280 },
      children: [
        new TextRun({
          text: docData.keywordsText,
          italics: true,
          font: 'Times New Roman',
          size: 22,
        }),
      ],
    })
  );

  // Main Chapters
  for (const section of docData.sections) {
    children.push(
      new Paragraph({
        spacing: { before: 280, after: 140 },
        children: [
          new TextRun({
            text: section.heading,
            bold: true,
            font: 'Times New Roman',
            size: 24,
            color: '002868',
          }),
        ],
      })
    );

    if (section.paragraphs) {
      for (const p of section.paragraphs) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.BOTH,
            spacing: { after: 140, line: 360 },
            children: [
              new TextRun({
                text: p,
                font: 'Times New Roman',
                size: 24,
              }),
            ],
          })
        );
      }
    }

    if (section.subsections) {
      for (const sub of section.subsections) {
        children.push(
          new Paragraph({
            spacing: { before: 160, after: 100 },
            children: [
              new TextRun({
                text: sub.title,
                bold: true,
                font: 'Times New Roman',
                size: 24,
              }),
            ],
          })
        );
        for (const p of sub.paragraphs) {
          children.push(
            new Paragraph({
              alignment: AlignmentType.BOTH,
              spacing: { after: 140, line: 360 },
              children: [
                new TextRun({
                  text: p,
                  font: 'Times New Roman',
                  size: 24,
                }),
              ],
            })
          );
        }
      }
    }

    if (section.table) {
      children.push(
        new Paragraph({
          spacing: { before: 140, after: 100 },
          children: [
            new TextRun({
              text: section.table.caption,
              bold: true,
              italics: true,
              font: 'Times New Roman',
              size: 22,
            }),
          ],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: '64748B' },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: '64748B' },
            left: { style: BorderStyle.SINGLE, size: 4, color: '64748B' },
            right: { style: BorderStyle.SINGLE, size: 4, color: '64748B' },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
            insideVertical: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
          },
          rows: [
            new TableRow({
              tableHeader: true,
              children: section.table.headers.map(
                (h) =>
                  new TableCell({
                    shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'E0F2FE' },
                    children: [
                      new Paragraph({
                        spacing: { before: 60, after: 60 },
                        children: [
                          new TextRun({
                            text: h,
                            bold: true,
                            font: 'Times New Roman',
                            size: 20,
                          }),
                        ],
                      }),
                    ],
                  })
              ),
            }),
            ...section.table.rows.map(
              (r) =>
                new TableRow({
                  children: r.map(
                    (cell) =>
                      new TableCell({
                        children: [
                          new Paragraph({
                            spacing: { before: 50, after: 50 },
                            children: [
                              new TextRun({
                                text: cell,
                                font: 'Times New Roman',
                                size: 20,
                              }),
                            ],
                          }),
                        ],
                      })
                  ),
                })
            ),
          ],
        })
      );
    }
  }

  // Daftar Pustaka (APA 7 Alphabetical Hanging Indent)
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 320, after: 200 },
      children: [
        new TextRun({
          text: 'DAFTAR PUSTAKA',
          bold: true,
          font: 'Times New Roman',
          size: 24,
          color: '002868',
        }),
      ],
    })
  );

  if (docData.sortedBibliography.length === 0) {
    children.push(
      new Paragraph({
        spacing: { line: 360 },
        children: [
          new TextRun({
            text: '(Tambahkan referensi pada Generator Sitasi APA 7 agar Daftar Pustaka terisi otomatis A–Z.)',
            italics: true,
            font: 'Times New Roman',
            size: 22,
          }),
        ],
      })
    );
  } else {
    for (const cit of docData.sortedBibliography) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.BOTH,
          indent: { left: 720, hanging: 720 },
          spacing: { after: 180, line: 360 },
          children: buildCitationTextRuns(cit.segments),
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1700 }, // 2.54cm top/right/bottom, 3cm left
          },
        },
        children,
      },
    ],
  });

  const slug = docData.templateId.toUpperCase();
  const safeName = docData.titleText
    .slice(0, 32)
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${slug}_${safeName || 'Karya_UT'}.docx`);
}
