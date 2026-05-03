import dotenv from 'dotenv';
import OpenAI from 'openai';
import ApiError from '../utils/apiError.js';

dotenv.config();

const getOpenAiClient = () => {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new ApiError(500, 'OpenAI API key is not configured. Set OPENAI_API_KEY in backend/.env or your environment.');
  }
  return new OpenAI({ apiKey });
};

const parseJsonResponse = (raw) => {
  if (!raw || typeof raw !== 'string') {
    throw new ApiError(502, 'Invalid AI response format');
  }

  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  const payload = start >= 0 && end >= 0 ? raw.slice(start, end + 1) : raw;

  try {
    return JSON.parse(payload);
  } catch (error) {
    throw new ApiError(502, 'Unable to parse AI JSON response', error.message);
  }
};

const buildTestPrompt = (input) => `Generate comprehensive software test cases for "${input}".

STRICT RULES:
- Generate MINIMUM 30 test cases
- Cover: Positive, Negative, Edge, Security, API, Database, UI
- Each test case MUST include: id, type, priority, severity, description, steps, expected_result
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

const buildSeleniumPrompt = (feature, url) => `Generate advanced Selenium automation framework code for the following feature and URL.

Tech Stack:
- Java
- Selenium WebDriver
- TestNG
- Page Object Model

STRICT REQUIREMENTS:
- Use WebDriverManager
- Use WebDriverWait (no Thread.sleep)
- Add Assertions (TestNG)
- Include @BeforeMethod and @AfterMethod
- Include both positive and negative test cases
- Follow clean coding standards

Feature: ${feature}
URL: ${url}

Return ONLY JSON:
{
  "page_object": "complete Java class",
  "test_class": "complete Java test class",
  "notes": "how to run"
}
`;

export const generateTestCases = async (input) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new ApiError(500, 'OpenAI API key is not configured');
  }

  const allTestCases = [];

  const client = getOpenAiClient();

  for (let batch = 0; batch < 2; batch += 1) {
    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a senior QA engineer generating detailed structured test cases in strict JSON.',
        },
        {
          role: 'user',
          content: `${buildTestPrompt(input)} Batch ${batch + 1}`,
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 4000,
    });

    const parsed = parseJsonResponse(response.choices?.[0]?.message?.content);

    if (!parsed?.test_cases?.length) {
      throw new ApiError(502, 'AI returned invalid test case data');
    }

    allTestCases.push(...parsed.test_cases);
  }

  return allTestCases;
};

export const generateSeleniumCode = async (feature, url) => {
  const client = getOpenAiClient();

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are a senior automation engineer generating Selenium framework code with Java, TestNG and Page Object Model.',
      },
      {
        role: 'user',
        content: buildSeleniumPrompt(feature, url),
      },
    ],
    response_format: { type: 'json_object' },
    max_tokens: 4000,
  });

  const parsed = parseJsonResponse(response.choices?.[0]?.message?.content);

  if (!parsed?.page_object || !parsed?.test_class) {
    throw new ApiError(502, 'AI returned invalid Selenium code payload');
  }

  return parsed;
};
