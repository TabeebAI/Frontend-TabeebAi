import { baseApi } from "@repo/api-client";

export type FracturePredictionResponse = {
  fracture_probability: number;
  prediction: string;
};

export async function predictMura(files: File[]) {
  if (!files.length) {
    throw new Error("Please upload at least one image.");
  }

  const fd = new FormData();
  files.forEach((file) => {
    fd.append("image", file);
  });

  const res = await baseApi.post<FracturePredictionResponse>("/predict_mura/", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
}
