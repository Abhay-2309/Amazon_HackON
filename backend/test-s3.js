import { uploadBuffer } from "./src/services/s3.service.js";

async function run() {
  try {
    console.log("Testing upload to S3 bucket 'secondlife-returns-photos' in ap-south-1...");
    const buffer = Buffer.from("test upload content");
    const res = await uploadBuffer("test-connection.txt", buffer, "text/plain");
    console.log("✅ S3 Upload Succeeded! Response:", res);
  } catch (err) {
    console.error("❌ S3 Upload Failed:", err.message);
    console.error(err);
  }
}

run();
