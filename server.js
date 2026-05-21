import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase limit for image uploads via base64
  app.use(express.json({ limit: "50mb" }));

  // API schema constraints
  const resumeRewriteSchema = {
    type: Type.OBJECT,
    properties: {
      extractedJdKeywords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "All critical keywords and skills extracted from the JD",
      },
      missingKeywords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Important keywords from the JD missing from the resume",
      },
      rewrittenExperience: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING, description: "ID of the experience item" },
            optimizedBullets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
      optimizedSummary: {
        type: Type.STRING,
        description: "A newly rewritten professional summary tailored to the job description.",
      },
    }
  };

  const extractedResumeSchema = {
    type: Type.OBJECT,
    properties: {
      personalInfo: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          links: { type: Type.STRING },
        }
      },
      summary: { type: Type.STRING },
      experience: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            company: { type: Type.STRING },
            role: { type: Type.STRING },
            startDate: { type: Type.STRING },
            endDate: { type: Type.STRING },
            bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      },
      education: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            institution: { type: Type.STRING },
            degree: { type: Type.STRING },
            year: { type: Type.STRING }
          }
        }
      },
      skills: { type: Type.STRING }
    }
  };

  app.post("/api/parse-resume", async (req, res) => {
    try {
      const { fileBase64, mimeType } = req.body;
      if (!fileBase64) {
        return res.status(400).json({ error: "Missing file data" });
      }

      console.log("Extracting structured resume data from uploaded file...");

      const prompt = "Extract the candidate's resume information from this document or image. Convert it into the structured JSON schema provided. Capture their name, contact info, summary, work experience with bullet points, education, and skills. Generate sequential IDs like exp-1, exp-2 for experiences and edu-1 for education. Try to capture as much detail as possible.";

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          prompt,
          { inlineData: { data: fileBase64, mimeType } }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: extractedResumeSchema,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response from Gemini");

      res.json(JSON.parse(text));
    } catch (error) {
      console.error("Parse error:", error);
      res.status(500).json({ error: "Failed to parse resume." });
    }
  });

  app.post("/api/optimize-resume", async (req, res) => {
    try {
      const { resumeData, jobDescription } = req.body;
      if (!resumeData || !jobDescription) {
        return res.status(400).json({ error: "Missing resumeData or jobDescription" });
      }

      console.log("Analyzing JD and rewriting resume...");

      const prompt = `
        You are an expert ATS (Applicant Tracking System) optimizer and professional resume writer.
        I will provide a Job Description (JD) and a User's Resume Data (JSON).
        
        Tasks:
        1. Analyze the JD to extract an array of ALL critical skills, tools, and keywords ('extractedJdKeywords').
        2. Identify which of those keywords are missing from the provided User Resume ('missingKeywords').
        3. Rewrite the bullet points for EACH experience entry in the resume. 
           The rewrites must explicitly incorporate the missing keywords where it makes logical sense, 
           and sound authoritative (e.g., using strong action verbs). Keep facts true, just improve phrasing.
           Return a list of rewritten bullets mapped to the experience ID.
        4. Provide a rewritten professional summary ('optimizedSummary') that perfectly positions the candidate for this specific role, incorporating relevant keywords and tone.

        Job Description:
        ${jobDescription}

        User Resume (JSON):
        ${JSON.stringify(resumeData, null, 2)}
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: resumeRewriteSchema,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response from Gemini");

      const result = JSON.parse(text);

      const totalKeywords = result.extractedJdKeywords?.length || 0;
      const missingCount = result.missingKeywords?.length || 0;
      
      let atsScore = 0;
      if (totalKeywords > 0) {
        const matched = Math.max(0, totalKeywords - missingCount);
        atsScore = Math.max(0, Math.round((matched / totalKeywords) * 100));
      }

      result.atsScore = atsScore;

      res.json(result);
    } catch (error) {
      console.error("Gemini optimization error:", error);
      res.status(500).json({ error: "Failed to optimize resume." });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
