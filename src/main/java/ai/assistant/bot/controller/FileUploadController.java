package ai.assistant.bot.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import ai.assistant.bot.model.JobStatus;
import ai.assistant.bot.service.DataIngestionService;

@RestController
@RequestMapping("/api")
public class FileUploadController {
    
    private final DataIngestionService dataIngestionService;
    
    public FileUploadController(DataIngestionService dataIngestionService) {
        this.dataIngestionService = dataIngestionService;
    }
    
    @PostMapping("/upload")
    public ResponseEntity<JobStatus> uploadFile(@RequestParam("file") MultipartFile[] files) {
        String jobId = dataIngestionService.ingestDataAsync(files);
        return ResponseEntity.accepted().body(dataIngestionService.getJobStatus(jobId));
    }
    
    @GetMapping("/ingestion/status/{jobId}")
    public ResponseEntity<JobStatus> getIngestionStatus(@PathVariable String jobId) {
        return ResponseEntity.ok(dataIngestionService.getJobStatus(jobId));
    }
    
    @DeleteMapping("/ingestion/status/{jobId}")
    public ResponseEntity<Void> removeJob(@PathVariable String jobId) {
        dataIngestionService.removeJob(jobId);
        return ResponseEntity.noContent().build();
    }
}
