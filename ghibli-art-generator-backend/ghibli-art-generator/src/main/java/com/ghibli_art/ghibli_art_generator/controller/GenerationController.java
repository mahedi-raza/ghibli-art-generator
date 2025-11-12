package com.ghibli_art.ghibli_art_generator.controller;

import com.ghibli_art.ghibli_art_generator.dto.request.GenerateFromTextRequest;
import com.ghibli_art.ghibli_art_generator.service.GhibliArtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/art")
public class GenerationController {

    private final GhibliArtService ghibliArtService;

    @PostMapping(value = "/from-image", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> generateFromImage(
            @RequestParam("image") MultipartFile image,
            @RequestParam("prompt") String prompt,
            @RequestParam(value = "style", defaultValue = "anime") String style
    ) {
        return ResponseEntity.ok(
                ghibliArtService.generateFromImage(image, prompt, style)
        );
    }

    @PostMapping(value = "/from-text", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> generateFromText(
            @RequestBody GenerateFromTextRequest request
    ) {
        return ResponseEntity.ok(
                ghibliArtService.generateFromText(request.getPrompt(), request.getStyle())
        );
    }
}
