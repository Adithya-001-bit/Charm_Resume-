// src/services/api.js

export async function analyzeResume(file) {
  // we will replace this URL with Flask later
  const url = "http://localhost:5000/analyze";

  const formData = new FormData();
  formData.append("resume", file);

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  return data;
}