export type AfcatTest = {
  source: string;
  title: string;
  pdf: string;
  kind: "PYQ" | "Practice";
};

export const AFCAT_TESTS: AfcatTest[] = [
  { source: "2017 I", title: "AFCAT 2017 I", pdf: "AFCAT_2017_I_Question_Paper.pdf", kind: "PYQ" },
  { source: "2017 II", title: "AFCAT 2017 II", pdf: "AFCAT_2017_II_Question_Paper.pdf", kind: "PYQ" },
  { source: "2018 I", title: "AFCAT 2018 I", pdf: "AFCAT_2018_I_Question_Paper.pdf", kind: "PYQ" },
  { source: "2018 II", title: "AFCAT 2018 II", pdf: "AFCAT_2018_II_Question_Paper.pdf", kind: "PYQ" },
  { source: "2019 I", title: "AFCAT 2019 I", pdf: "AFCAT_2019_I_Question_Paper.pdf", kind: "PYQ" },
  { source: "2019 II", title: "AFCAT 2019 II", pdf: "AFCAT_2019_II_Question_Paper.pdf", kind: "PYQ" },
  { source: "2020 I", title: "AFCAT 2020 I", pdf: "AFCAT_2020_I_Question_Paper.pdf", kind: "PYQ" },
  { source: "2021", title: "AFCAT 2021", pdf: "AFCAT_2021_Question_Paper.pdf", kind: "PYQ" },
  { source: "2022 II", title: "AFCAT 2022 II", pdf: "AFCAT_2022_II_Solved_Paper.pdf", kind: "PYQ" },
  { source: "2023 II", title: "AFCAT 2023 II", pdf: "AFCAT_2023_II_Solved_Paper.pdf", kind: "PYQ" },
  { source: "2024 II", title: "AFCAT 2024 II", pdf: "AFCAT_2024_II_Solved_Paper.pdf", kind: "PYQ" },
  { source: "2025 II Shift 1", title: "AFCAT 2025 II · Shift 1", pdf: "AFCAT_2025_II_Solved_Paper_Shift_1.pdf", kind: "PYQ" },
  { source: "2026 Candidate Response", title: "AFCAT 01 2026 · Candidate Response", pdf: "AFCAT_2026_01_31_Candidate_Response.pdf", kind: "PYQ" },
  { source: "Practice Set 1", title: "Practice Set 1", pdf: "AFCAT_Practice_Set_1.pdf", kind: "Practice" },
  { source: "Practice Set 2", title: "Practice Set 2", pdf: "AFCAT_Practice_Set_2.pdf", kind: "Practice" },
  { source: "Practice Set 3", title: "Practice Set 3", pdf: "AFCAT_Practice_Set_3.pdf", kind: "Practice" },
  { source: "Practice Set 4", title: "Practice Set 4", pdf: "AFCAT_Practice_Set_4.pdf", kind: "Practice" },
  { source: "Practice Set 5", title: "Practice Set 5", pdf: "AFCAT_Practice_Set_5.pdf", kind: "Practice" },
];
