import { Router } from "express";
import { CreateInquiryBody } from "@workspace/api-zod";
import { db, inquiriesTable } from "@workspace/db";

const router = Router();
router.post("/inquiries", async (req, res) => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success || !parsed.data.name.trim() || !parsed.data.message.trim()) {
    res.status(400).json({ error: "Please provide your name, a valid email, service, and project details." });
    return;
  }
  try {
    const [saved] = await db.insert(inquiriesTable).values({
      ...parsed.data,
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim(),
      message: parsed.data.message.trim(),
    }).returning({ id: inquiriesTable.id });
    res.status(201).json({ id: saved.id, message: "Your inquiry has been received." });
  } catch {
    req.log.error("Unable to save floral inquiry");
    res.status(503).json({ error: "We couldn't save your inquiry. Please try again shortly." });
  }
});
export default router;