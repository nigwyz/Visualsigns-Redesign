
import { SCHOOL } from "@/lib/placement/school";
import { BRAND } from "@/lib/placement/brand";
import type { PlacementEngine } from "@/lib/placement/engine";
import type { Skill } from "@/types/placement";

function downloadBlob(filename: string, data: Blob | string): void {
  const blob = data instanceof Blob ? data : new Blob([data]);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function downloadXlsx(engine: PlacementEngine): Promise<void> {
  // ExcelJS is loaded on demand so it never enters the initial bundle.
  const ExcelJS = (await import("exceljs")).default;
  const t = engine.t.bind(engine);
  const result = engine.result;
  const form = engine.form;
  const record = engine.doneRecord();

  const workbook = new ExcelJS.Workbook();
  workbook.creator = BRAND.name;
  workbook.created = new Date();

  const resultRows: (string | number)[][] = [
    [t("app.title") + (SCHOOL.name ? " — " + SCHOOL.name : ""), ""],
    [],
    [t("sum.id"), engine.state.id || ""],
    [t("sum.name"), engine.state.name],
    [t("sum.phone"), engine.state.phone],
    [t("sum.branch"), engine.branchLabel(engine.state.branch)],
    [t("sum.lang"), engine.languageName],
    [t("sum.date"), record.date as string],
    [t("x.time"), record.time as string],
    [t("x.minutes"), engine.minutes],
    [],
    [t("x.achieved"), result.achieved],
    [t("sum.group"), result.course],
    [t("sum.total"), result.total],
    [t("x.outOf"), result.n],
    [t("x.ratio"), Math.round((result.total / result.n) * 100) / 100],
    [t("x.flags"), result.flags.map((flag) => engine.flagShort(flag)).join(t("sep")) || "—"],
    [],
    [t("x.meaning"), engine.canText(result.achieved)],
    [t("x.group"), engine.courseFor(result.course)],
  ];
  const resultSheet = workbook.addWorksheet(t("x.sheetResult"));
  resultSheet.addRows(resultRows);
  resultSheet.getColumn(1).width = 26;
  resultSheet.getColumn(2).width = 70;
  resultSheet.mergeCells("A1:B1");
  resultSheet.getRow(1).font = { bold: true };
  resultSheet.getCell("B16").numFmt = "0%";

  const levelRows: (string | number)[][] = [
    [t("x.level"), t("x.questions"), t("x.correct"), t("x.ratio"), t("x.status")],
  ];
  result.per.forEach((stage) => {
    levelRows.push([
      stage.lv,
      stage.n,
      stage.reached ? stage.c : "",
      stage.reached ? Math.round(stage.pct * 100) / 100 : "",
      !stage.reached ? t("x.notReached") : stage.ok ? t("x.passed") : t("x.notPassed"),
    ]);
  });
  const levelSheet = workbook.addWorksheet(t("x.sheetLevels"));
  levelSheet.addRows(levelRows);
  [10, 10, 10, 10, 14].forEach((width, index) => {
    levelSheet.getColumn(index + 1).width = width;
  });
  levelSheet.getRow(1).font = { bold: true };
  for (let row = 2; row <= levelRows.length; row += 1) {
    levelSheet.getCell(`D${row}`).numFmt = "0%";
  }

  if (form.skills) {
    const skillRows: (string | number)[][] = [
      [t("x.skill"), t("x.shown"), t("x.correct"), t("x.ratio")],
    ];
    (Object.keys(result.skills) as Skill[]).forEach((skill) => {
      const stats = result.skills[skill];
      if (!stats) return;
      skillRows.push([
        t("sk." + skill),
        stats.n,
        stats.c,
        stats.n ? Math.round((stats.c / stats.n) * 100) / 100 : "",
      ]);
    });
    const skillSheet = workbook.addWorksheet(t("x.sheetSkills"));
    skillSheet.addRows(skillRows);
    [20, 16, 10, 10].forEach((width, index) => {
      skillSheet.getColumn(index + 1).width = width;
    });
    skillSheet.getRow(1).font = { bold: true };
    for (let row = 2; row <= skillRows.length; row += 1) {
      skillSheet.getCell(`D${row}`).numFmt = "0%";
    }
  }

  const answerRows: (string | number)[][] = [
    [t("x.qno"), t("x.level"), t("x.skill"), t("x.chosen"), t("x.result")],
  ];
  form.items.forEach((item, index) => {
    const answer = engine.state.ans[index];
    const shown = index <= engine.lastShown;
    answerRows.push([
      index + 1,
      item.lv,
      item.sk ? t("sk." + item.sk) : "",
      !shown ? "" : answer === undefined || answer === null || answer === -1 ? "—" : "ABCD"[answer],
      !shown
        ? t("x.notShown")
        : engine.isAnswerRight(index)
          ? t("x.right")
          : answer === -1 || answer === undefined || answer === null
            ? t("x.dontKnow")
            : t("x.wrong"),
    ]);
  });
  const answerSheet = workbook.addWorksheet(t("x.sheetAnswers"));
  answerSheet.addRows(answerRows);
  [11, 9, 18, 16, 12].forEach((width, index) => {
    answerSheet.getColumn(index + 1).width = width;
  });
  answerSheet.getRow(1).font = { bold: true };

  const output = await workbook.xlsx.writeBuffer();
  downloadBlob(
    engine.fileBase + ".xlsx",
    new Blob([output], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  );
}
