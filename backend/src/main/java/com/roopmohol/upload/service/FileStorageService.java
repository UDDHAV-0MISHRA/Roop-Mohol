package com.roopmohol.upload.service;

import com.roopmohol.upload.dto.UploadResponse;
import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {
    UploadResponse storeFile(MultipartFile file);
    void deleteFile(String fileName);
}
