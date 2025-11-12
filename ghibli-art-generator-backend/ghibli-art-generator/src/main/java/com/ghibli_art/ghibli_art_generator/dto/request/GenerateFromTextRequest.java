package com.ghibli_art.ghibli_art_generator.dto.request;

import lombok.Data;

/**
 * Public DTO for text-to-image endpoint.
 * Contains the user prompt and user-selected style.
 */
@Data
public class GenerateFromTextRequest {
    private String prompt; // Text prompt from user
    private String style;  // Style selected by user (e.g., anime, oil-paint, watercolor)
}
