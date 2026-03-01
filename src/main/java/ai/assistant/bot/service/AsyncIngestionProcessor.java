package ai.assistant.bot.service;

import java.util.Map;

import org.apache.tika.Tika;
import org.springframework.ai.reader.tika.TikaDocumentReader;
import org.springframework.ai.transformer.splitter.TextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import ai.assistant.bot.model.JobStatus;

@Component
public class AsyncIngestionProcessor {

    private final VectorStore vectorStore;
    private final TextSplitter textSplitter;

    public AsyncIngestionProcessor(VectorStore vectorStore, TextSplitter textSplitter) {
        this.vectorStore = vectorStore;
        this.textSplitter = textSplitter;
    }

    @Async
    public void process(String jobId, byte[][] fileBytes, String[] fileNames, Map<String, JobStatus> jobs) {
        Tika tika = new Tika();
        try {
            for (int i = 0; i < fileBytes.length; i++) {
                String mimeType = tika.detect(fileBytes[i], fileNames[i]);
                if (!(mimeType.startsWith("text/") || mimeType.startsWith("application/pdf"))) {
                    jobs.put(jobId, JobStatus.failed(jobId, "Unsupported file type: " + fileNames[i]));
                    return;
                }

                final String fileName = fileNames[i];
                Resource resource = new ByteArrayResource(fileBytes[i]) {
                    @Override
                    public String getFilename() {
                        return fileName;
                    }
                };

                TikaDocumentReader reader = new TikaDocumentReader(resource);
                vectorStore.accept(textSplitter.split(reader.read()));
            }
            jobs.put(jobId, JobStatus.completed(jobId));
        } catch (Exception e) {
            jobs.put(jobId, JobStatus.failed(jobId, e.getMessage()));
        }
    }
}
