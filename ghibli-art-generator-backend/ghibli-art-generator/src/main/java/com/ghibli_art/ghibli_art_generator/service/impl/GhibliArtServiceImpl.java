package com.ghibli_art.ghibli_art_generator.service.impl;

import com.ghibli_art.ghibli_art_generator.client.StabilityAIClient;
import com.ghibli_art.ghibli_art_generator.dto.internal.TextToImageRequest;
import com.ghibli_art.ghibli_art_generator.service.GhibliArtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class GhibliArtServiceImpl implements GhibliArtService {

    private final StabilityAIClient stabilityAIClient;

    @Value("${stability.api.key}")
    private String apiKey;

    private static final String ENGINE_ID = "stable-diffusion-xl-1024-v1-0";


    @Override
    public byte[] generateFromImage(MultipartFile image, String prompt, String style) {
        return stabilityAIClient.generateImageFromImage(
                "Bearer " + apiKey,
                ENGINE_ID,
                image,
                prompt + ", Studio Ghibli style"
        );
    }

    @Override
    public byte[] generateFromText(String prompt, String style) {
        TextToImageRequest request = new TextToImageRequest(
                prompt + ", Studio Ghibli style", style
        );

        return stabilityAIClient.generateImageFromText(
                "Bearer " + apiKey,
                ENGINE_ID,
                request
        );
    }
}
