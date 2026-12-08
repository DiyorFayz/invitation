import imageCompression from "browser-image-compression";
import { getSupabaseClient } from "@/lib/supabase";

export interface OptimizedUploadResult {
  url: string;
  sizeKb: number;
  compressed: boolean;
}

/**
 * Brauzerda rasmni maksimum 500 KB ga siqib, .webp formatiga o'giradi.
 */
export async function compressImageToWebp(file: File): Promise<File> {
  const options = {
    maxSizeMB: 0.48, // < 500 KB
    maxWidthOrHeight: 1600,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.85,
  };

  const compressedBlob = await imageCompression(file, options);
  const baseName = file.name.replace(/\.[^/.]+$/, "");
  return new File([compressedBlob], `${baseName}.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Faylni o‘qishda xatolik"));
    reader.readAsDataURL(file);
  });
}

/**
 * Rasmni siqib (.webp, max 500KB) Supabase Storage ('invitation-media') ga yuklaydi.
 * Agar Supabase ulanmagan bo'lsa (mahalliy demo rejim), Data URL qaytaradi.
 */
export async function optimizeAndUploadImage(
  file: File,
  folder = "gallery"
): Promise<OptimizedUploadResult> {
  const webpFile = await compressImageToWebp(file);
  const sizeKb = Math.round(webpFile.size / 1024);

  const supabase = getSupabaseClient();
  if (supabase) {
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.webp`;

    const { error } = await supabase.storage
      .from("invitation-media")
      .upload(fileName, webpFile, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      throw new Error(`Rasm yuklashda xatolik: ${error.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("invitation-media")
      .getPublicUrl(fileName);

    return {
      url: publicUrlData.publicUrl,
      sizeKb,
      compressed: true,
    };
  }

  // Fallback for local preview without Supabase env vars
  const dataUrl = await fileToDataUrl(webpFile);
  return {
    url: dataUrl,
    sizeKb,
    compressed: true,
  };
}

/**
 * Audio faylni Supabase Storage ga yuklaydi (Premium/VIP tariflar uchun).
 */
export async function uploadAudioFile(file: File): Promise<string> {
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Audio fayl hajmi 5 MB dan oshmasligi kerak.");
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    const ext = file.name.split(".").pop()?.toLowerCase() || "mp3";
    const fileName = `audio/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage
      .from("invitation-media")
      .upload(fileName, file, {
        contentType: file.type || "audio/mpeg",
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      throw new Error(`Audio yuklashda xatolik: ${error.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("invitation-media")
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  }

  return fileToDataUrl(file);
}
