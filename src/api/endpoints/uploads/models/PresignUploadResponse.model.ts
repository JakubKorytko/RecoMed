interface PresignUploadResponse {
  url: string;
  fields: Record<string, string>;
  fileUrl: string;
}

export default PresignUploadResponse;
