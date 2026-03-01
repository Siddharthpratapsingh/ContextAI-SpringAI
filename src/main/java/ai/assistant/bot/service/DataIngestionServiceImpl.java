package ai.assistant.bot.service;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import ai.assistant.bot.model.JobStatus;

@Service
public class DataIngestionServiceImpl implements DataIngestionService {

    private final AsyncIngestionProcessor asyncProcessor;
    private final Map<String, JobStatus> jobs = new ConcurrentHashMap<>();

    public DataIngestionServiceImpl(AsyncIngestionProcessor asyncProcessor) {
        this.asyncProcessor = asyncProcessor;
    }

    @Override
    public String ingestDataAsync(MultipartFile[] files) {
        String jobId = UUID.randomUUID().toString();
        jobs.put(jobId, JobStatus.processing(jobId));
        
        // Copy file bytes before async (MultipartFile won't be available later)
        byte[][] fileBytes = new byte[files.length][];
        String[] fileNames = new String[files.length];
        for (int i = 0; i < files.length; i++) {
            try {
                fileBytes[i] = files[i].getBytes();
                fileNames[i] = files[i].getOriginalFilename();
            } catch (IOException e) {
                jobs.put(jobId, JobStatus.failed(jobId, "Failed to read file"));
                return jobId;
            }
        }
        
        // Call @Async on a DIFFERENT bean so Spring proxy intercepts it
        asyncProcessor.process(jobId, fileBytes, fileNames, jobs);
        return jobId;
    }
    
    @Override
    public JobStatus getJobStatus(String jobId) {
        return jobs.getOrDefault(jobId, JobStatus.notFound(jobId));
    }
    
    @Override
    public void removeJob(String jobId) {
        jobs.remove(jobId);
    }
}
