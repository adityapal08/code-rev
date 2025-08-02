import { generateContent } from "../services/ai.service.js";

export const getReview = async (req, res) => {
  const code = req.body.code;
  //const prompt = "hello gemini,can you help me with my code ?";

  if (!code) {
    return res.status(400).send("Prompt is required");
  }
  const response = await generateContent(code);

  res.send(response);
};
