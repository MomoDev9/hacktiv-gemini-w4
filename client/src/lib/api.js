import axios from "axios";

// Sesuaikan dengan server.js Anda
const API_BASE_URL = "http://localhost:3000"; // Port 3000

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Test koneksi ke server
export const checkServerHealth = async () => {
  try {
    console.log("🔄 Testing server connection...");
    // Coba akses root atau endpoint yang ada
    const response = await api.get("/");
    console.log("✅ Server response:", response.status);
    return { connected: true, status: response.status };
  } catch (error) {
    console.error("❌ Server connection failed:", error.message);
    return { connected: false, error: error.message };
  }
};

// Fungsi untuk chat (menggunakan endpoint /text di server)
export const sendChatMessage = async (message) => {
  try {
    console.log("💬 Sending chat message:", message);
    const response = await api.post("/text", {
      prompt: message,
    });
    console.log("✅ Chat response received");
    return {
      success: true,
      response: response.data.result,
    };
  } catch (error) {
    console.error("❌ Chat error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Failed to send message");
  }
};

// Fungsi untuk upload dan analisis gambar
export const analyzeImage = async (
  file,
  prompt = "Deskripsikan gambar ini",
) => {
  try {
    console.log("🖼️ Uploading image:", file.name);

    const formData = new FormData();
    formData.append("image", file); // sesuai dengan field name di server: upload.single("image")
    formData.append("prompt", prompt);

    const response = await api.post("/image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("✅ Image analysis complete");
    return {
      success: true,
      analysis: response.data.result,
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
      },
    };
  } catch (error) {
    console.error(
      "❌ Image analysis error:",
      error.response?.data || error.message,
    );
    throw new Error(error.response?.data?.message || "Failed to analyze image");
  }
};

// Fungsi untuk upload dan analisis dokumen
export const analyzeDocument = async (file, prompt = "Ringkas dokumen ini") => {
  try {
    console.log("📄 Uploading document:", file.name);

    const formData = new FormData();
    formData.append("document", file); // sesuai dengan field name di server: upload.single("document")
    formData.append("prompt", prompt);

    const response = await api.post("/document", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("✅ Document analysis complete");
    return {
      success: true,
      analysis: response.data.result,
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
      },
    };
  } catch (error) {
    console.error(
      "❌ Document analysis error:",
      error.response?.data || error.message,
    );
    throw new Error(
      error.response?.data?.message || "Failed to analyze document",
    );
  }
};

// Fungsi untuk upload dan analisis audio
export const analyzeAudio = async (
  file,
  prompt = "Transkripsikan audio ini",
) => {
  try {
    console.log("🎵 Uploading audio:", file.name);

    const formData = new FormData();
    formData.append("audio", file); // sesuai dengan field name di server: upload.single("audio")
    formData.append("prompt", prompt);

    const response = await api.post("/generate-from-audio", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("✅ Audio analysis complete");
    return {
      success: true,
      analysis: response.data.result,
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
      },
    };
  } catch (error) {
    console.error(
      "❌ Audio analysis error:",
      error.response?.data || error.message,
    );
    throw new Error(error.response?.data?.message || "Failed to analyze audio");
  }
};

// Fungsi universal untuk analisis file berdasarkan tipe
export const analyzeContent = async (file, prompt = "") => {
  console.log("📁 Analyzing file:", file.name, "Type:", file.type);

  // Tentukan prompt default berdasarkan tipe file
  let defaultPrompt = "Analisis konten ini:";
  if (file.type.startsWith("image/")) {
    defaultPrompt = "Deskripsikan gambar ini:";
  } else if (file.type === "application/pdf") {
    defaultPrompt = "Ringkas dokumen ini:";
  } else if (file.type.startsWith("audio/")) {
    defaultPrompt = "Transkripsikan audio ini:";
  } else if (file.type.startsWith("text/")) {
    defaultPrompt = "Analisis teks ini:";
  }

  const finalPrompt = prompt || defaultPrompt;

  // Pilih endpoint berdasarkan tipe file
  if (file.type.startsWith("image/")) {
    return await analyzeImage(file, finalPrompt);
  } else if (
    file.type === "application/pdf" ||
    file.type.includes("document") ||
    file.type.includes("msword")
  ) {
    return await analyzeDocument(file, finalPrompt);
  } else if (file.type.startsWith("audio/")) {
    return await analyzeAudio(file, finalPrompt);
  } else if (file.type.startsWith("text/")) {
    // Untuk file teks, gunakan endpoint document
    return await analyzeDocument(file, finalPrompt);
  } else {
    throw new Error("Format file tidak didukung");
  }
};

// Fungsi untuk hanya upload file (tanpa analisis)
export const uploadFile = async (file) => {
  try {
    console.log("📤 Uploading file:", file.name);

    // Tentukan field name berdasarkan tipe file
    let fieldName = "document"; // default
    if (file.type.startsWith("image/")) {
      fieldName = "image";
    } else if (file.type.startsWith("audio/")) {
      fieldName = "audio";
    }

    const formData = new FormData();
    formData.append(fieldName, file);
    formData.append("prompt", "Upload file"); // prompt dummy

    // Gunakan endpoint yang sesuai
    let endpoint = "/document"; // default
    if (file.type.startsWith("image/")) {
      endpoint = "/image";
    } else if (file.type.startsWith("audio/")) {
      endpoint = "/generate-from-audio";
    }

    const response = await api.post(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("✅ File uploaded successfully");
    return {
      success: true,
      message: "File uploaded",
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
        result: response.data.result,
      },
    };
  } catch (error) {
    console.error("❌ Upload error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Failed to upload file");
  }
};

export default api;
