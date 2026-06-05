package com.edahpharma.api.service;

import com.edahpharma.api.model.FileRecord;
import com.edahpharma.api.repository.FileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import org.apache.tika.Tika;

@Service
@RequiredArgsConstructor
public class FileService {

    private final FileRepository fileRepository;

    @Value("${file.upload-dir:/opt/uploads}")
    private String uploadDir;

    public FileRecord uploadFile(MultipartFile file, boolean isPublic, String uploadedBy) throws IOException {
        // Strictly validate MIME type using Apache Tika by reading the actual file bytes
        Tika tika = new Tika();
        String detectedMimeType = tika.detect(file.getInputStream());
        
        // Define allowed secure file types (Images and PDFs)
        if (!detectedMimeType.startsWith("image/") && !detectedMimeType.equals("application/pdf")) {
            throw new IllegalArgumentException("Security Error: Invalid file type. Only Images and PDFs are allowed. Detected: " + detectedMimeType);
        }

        String originalName = file.getOriginalFilename();
        String fileExtension = "";
        if (originalName != null && originalName.contains(".")) {
            fileExtension = originalName.substring(originalName.lastIndexOf("."));
        }
        
        String fileName = UUID.randomUUID().toString() + fileExtension;
        String subDir = isPublic ? "public" : "private";
        Path targetPath = Paths.get(uploadDir, subDir).toAbsolutePath().normalize();
        
        if (!Files.exists(targetPath)) {
            Files.createDirectories(targetPath);
        }
        
        Path filePath = targetPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);
        
        FileRecord record = FileRecord.builder()
                .fileId(UUID.randomUUID().toString())
                .fileName(fileName)
                .originalName(originalName)
                .filePath(filePath.toString())
                .fileType(detectedMimeType)
                .fileSize(file.getSize())
                .isPublic(isPublic)
                .uploadedBy(uploadedBy)
                .build();
        
        fileRepository.save(record);
        return record;
    }

    public FileRecord getFileRecord(String fileId) {
        return fileRepository.findById(fileId).orElse(null);
    }
}
