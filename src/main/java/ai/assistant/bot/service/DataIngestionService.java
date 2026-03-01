package ai.assistant.bot.service;

import org.springframework.web.multipart.MultipartFile;

import ai.assistant.bot.model.JobStatus;

public interface DataIngestionService {
    String ingestDataAsync(MultipartFile[] files);
    JobStatus getJobStatus(String jobId);
    void removeJob(String jobId);
}
