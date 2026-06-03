package com.edahpharma.api.controller;

import com.edahpharma.api.dto.file.FileUploadResponse;
import com.edahpharma.api.model.FileRecord;
import com.edahpharma.api.service.FileService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController {

    private final FileService fileService;

    @PostMapping("/upload")
    public ResponseEntity<FileUploadResponse> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "isPublic", defaultValue = "false") boolean isPublic,
            Authentication authentication) throws IOException {

        try {
            String uploadedBy = authentication != null ? authentication.getName() : "anonymous";
            FileRecord record = fileService.uploadFile(file, isPublic, uploadedBy);

            String url = isPublic ? "/api/files/public/" + record.getFileName() : "/api/files/private/" + record.getFileId();
            return ResponseEntity.ok(new FileUploadResponse(record.getFileId(), url, record.getOriginalName()));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                    new FileUploadResponse(null, null, ex.getMessage())
            );
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                    new FileUploadResponse(null, null, "File upload failed. Please try again.")
            );
        }
    }

    @org.springframework.beans.factory.annotation.Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @GetMapping("/public/{fileName:.+}")
    public ResponseEntity<Resource> servePublicFile(@PathVariable String fileName) throws IOException {
        Path path = Paths.get(uploadDir, "public").resolve(fileName).normalize();
        Resource resource = new UrlResource(path.toUri());
        System.out.println("============================Serving public file from path: " + path.toAbsolutePath());
        if (resource.exists()) {
            String contentType = java.nio.file.Files.probeContentType(path);
            if (contentType == null) contentType = "application/octet-stream";

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(resource);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/private/{fileId}")
    public ResponseEntity<Resource> servePrivateFile(@PathVariable String fileId, Authentication authentication) throws IOException {
        // In a real app, you might check if the user has access to this specific file
        FileRecord record = fileService.getFileRecord(fileId);
        if (record == null) return ResponseEntity.notFound().build();
        
        Path path = Paths.get(record.getFilePath());
        Resource resource = new UrlResource(path.toUri());
        
        if (resource.exists()) {
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(record.getFileType()))
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + record.getOriginalName() + "\"")
                    .body(resource);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Public proxy endpoint for product images and other resources that should be visible
    // across accounts without requiring authentication. This serves the physical file
    // referenced by fileId but is intentionally exposed under a public URL space.
    @GetMapping("/public-proxy/{fileId}")
    public ResponseEntity<Resource> servePublicProxyFile(@PathVariable String fileId) throws IOException {
        FileRecord record = fileService.getFileRecord(fileId);
        if (record == null) return ResponseEntity.notFound().build();

        Path path = Paths.get(record.getFilePath());
        Resource resource = new UrlResource(path.toUri());

        if (resource.exists()) {
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(record.getFileType()))
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + record.getOriginalName() + "\"")
                    .body(resource);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
