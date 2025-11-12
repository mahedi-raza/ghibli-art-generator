package com.ghibli_art.ghibli_art_generator.dto.request;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

/**
 * Public DTO for the image-to-image endpoint.
 * Receives image file and prompt from the frontend.
 */
@Data
public class GenerateFromImageRequest {

    private MultipartFile image; // Uploaded image file from user
    private String prompt;       // Text prompt from user
    private String style; // optional, user-selected style

}
