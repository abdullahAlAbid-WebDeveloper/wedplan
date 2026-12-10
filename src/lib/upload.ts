// Read a file as a base64 data URL.
// Our own server needs this to send the image to ImgBB.
function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });
}

// Upload an image to ImgBB through our server and return the image URL.
export async function uploadImage(file: File) {
  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Please choose an image smaller than 2MB.");
  }

  const dataUrl = await readFileAsDataUrl(file);

  const response = await fetch("/api/upload", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ image: dataUrl }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.url) {
    throw new Error(data?.message || "Image upload failed. Please try again.");
  }

  return data.url as string;
}
