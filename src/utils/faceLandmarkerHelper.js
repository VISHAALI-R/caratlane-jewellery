import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

let faceLandmarkerInstance = null;
let isLoading = false;
let initPromise = null;

export const setupFaceLandmarker = async () => {
  if (faceLandmarkerInstance) return faceLandmarkerInstance;
  if (isLoading && initPromise) return initPromise;

  isLoading = true;
  
  initPromise = (async () => {
    try {
      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.12/wasm"
      );
      
      faceLandmarkerInstance = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
          delegate: "GPU" // Use GPU for better performance if available
        },
        outputFaceBlendshapes: false,
        runningMode: "VIDEO",
        numFaces: 1 // Optimize for a single face
      });
      
      isLoading = false;
      return faceLandmarkerInstance;
    } catch (error) {
      isLoading = false;
      console.error("Failed to initialize FaceLandmarker:", error);
      throw error;
    }
  })();

  return initPromise;
};
