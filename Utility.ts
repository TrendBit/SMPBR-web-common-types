export type apiUploadProgress = {
    loaded: number,
    total: number,
    percent: number,
    bytesPerSecond: number,
    done: boolean, 
    timeStarted: number,
    timeRemaining: number,
    timeElapsed: number
}