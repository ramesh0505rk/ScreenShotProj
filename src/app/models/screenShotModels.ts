export interface ScreenshotRequest {
  htmlContent: string;
  cssContent: string;
  selector?: string;
}

export interface ScreenshotResponse {
  base64Image: string;
  success: boolean;
  message: string;
}
