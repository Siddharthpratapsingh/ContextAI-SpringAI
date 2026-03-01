package ai.assistant.bot.model;

public record JobStatus(String jobId, String status, String message) {
    public static JobStatus processing(String jobId) {
        return new JobStatus(jobId, "PROCESSING", "Ingestion in progress");
    }
    
    public static JobStatus completed(String jobId) {
        return new JobStatus(jobId, "COMPLETED", "Ingestion completed");
    }
    
    public static JobStatus failed(String jobId, String error) {
        return new JobStatus(jobId, "FAILED", error);
    }
    
    public static JobStatus notFound(String jobId) {
        return new JobStatus(jobId, "NOT_FOUND", "Job not found or already completed");
    }
}
