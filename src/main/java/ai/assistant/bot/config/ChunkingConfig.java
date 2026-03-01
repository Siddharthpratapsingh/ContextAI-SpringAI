package ai.assistant.bot.config;

import java.util.List;

import org.springframework.ai.transformer.splitter.TextSplitter;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ChunkingConfig {

    @Value("${rag.chunking.chunk-size:800}")
    private int chunkSize;

    @Value("${rag.chunking.min-chunk-size-chars:350}")
    private int minChunkSizeChars;

    @Value("${rag.chunking.min-chunk-length-to-embed:200}")
    private int minChunkLengthToEmbed;

    @Value("${rag.chunking.max-num-chunks:5000}")
    private int maxNumChunks;

    @Value("${rag.chunking.keep-separator:true}")
    private boolean keepSeparator;

    @Bean
    public TextSplitter textSplitter() {
        return new TokenTextSplitter(
            chunkSize,
            minChunkSizeChars,
            minChunkLengthToEmbed,
            maxNumChunks,
            keepSeparator,
            List.of('.', '!', '?', '\n')  // punctuation marks for splitting
        );
    }
}
