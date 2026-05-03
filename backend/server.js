import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import cors from "cors";
import XLSX from "xlsx";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});


// ✅ GENERATE TEST CASES (ADVANCED)
app.post("/generate-tests", async (req, res) => {
  try {
    const userInput = req.body.input;

    if (!userInput) {
      return res.status(400).json({ error: "Input is required" });
    }

    const prompt = `
Generate comprehensive software test cases for "${userInput}".

STRICT RULES:
- Generate MINIMUM 30 test cases
- Cover:
  Positive, Negative, Edge, Security, API, Database, UI
- Each test case MUST include:
  id, type, priority, severity, description, steps, expected_result
- Steps must be minimum 3

Return ONLY JSON:

{
  "test_cases": [
    {
      "id": "TC001",
      "type": "Positive",
      "priority": "High",
      "severity": "Critical",
      "description": "clear description",
      "steps": ["step1", "step2", "step3"],
      "expected_result": "expected outcome"
    }
  ]
}
`;

    let allTestCases = [];

    // 🔥 MULTIPLE CALLS FOR MORE DATA
    for (let i = 0; i < 2; i++) {
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",

        messages: [
          {
            role: "system",
            content:
              "You are a senior QA engineer generating detailed structured test cases in strict JSON."
          },
          {
            role: "user",
            content: prompt + ` Batch ${i + 1}`
          }
        ],

        response_format: { type: "json_object" },

        max_tokens: 4000
      });

      const result = JSON.parse(response.choices[0].message.content);

      if (result.test_cases) {
        allTestCases = allTestCases.concat(result.test_cases);
      }
    }

    res.json({
      success: true,
      data: { test_cases: allTestCases }
    });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: "AI request failed" });
  }
});


// ✅ DOWNLOAD EXCEL
app.post("/download-excel", (req, res) => {
  try {
    const testCases = req.body.test_cases;

    if (!testCases || testCases.length === 0) {
      return res.status(400).json({ error: "No test cases provided" });
    }

    const worksheetData = testCases.map(tc => ({
      ID: tc.id,
      Type: tc.type,
      Priority: tc.priority,
      Severity: tc.severity,
      Description: tc.description,
      Steps: tc.steps.join(" | "),
      Expected: tc.expected_result
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TestCases");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx"
    });

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=test-cases.xlsx"
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.send(buffer);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Excel generation failed" });
  }
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});