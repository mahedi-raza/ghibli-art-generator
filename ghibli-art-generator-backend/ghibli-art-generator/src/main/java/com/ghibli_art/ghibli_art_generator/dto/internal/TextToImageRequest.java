package com.ghibli_art.ghibli_art_generator.dto.internal;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * Internal DTO used to call Stability AI text-to-image endpoint.
 * Fields match the Stability API names using Jackson annotations.
 * This class enforces Studio Ghibli style internally.
 */
public class TextToImageRequest {

    // The text prompt(s) we send to Stability API. Matches "text_prompts" in API.
    @JsonProperty("text_prompts")
    private final List<TextPrompt> textPrompts;

    // The cfg_scale parameter controls how closely the AI follows the prompt.
    @JsonProperty("cfg_scale")
    private final double cfgScale = 7;

    // Image height and width (pixels)
    private final int height = 832;
    private final int width = 1216;

    // Number of images to generate
    private final int samples = 1;

    // Number of diffusion steps for generation
    private final int steps = 30;

    // Style preset is fixed to "anime" (internal logic)
    @JsonProperty("style_preset")
    private final String stylePreset;

    /**
     * Inner class representing a single text prompt
     */
    public static class TextPrompt {
        private final String text; // prompt text

        public TextPrompt(String text) {
            this.text = text; // store text
        }

        public String getText() {
            return text; // getter for Jackson serialization
        }
    }

    /**
     * Constructor to create the request from a user prompt.
     * We automatically append the Studio Ghibli style here so service/controller stay simple.
     */
    public TextToImageRequest(String prompt, String style) {
        // Append the internal style to user prompt
        String styled = prompt + ", in the beautiful, detailed anime style of Studio Ghibli.";
        this.textPrompts = List.of(new TextPrompt(styled)); // wrap in list as API expects
        this.stylePreset = style; // user-selected style
    }

    // Getters used by Jackson when sending JSON

    public List<TextPrompt> getTextPrompts() {
        return textPrompts;
    }

    public double getCfgScale() {
        return cfgScale;
    }

    public int getHeight() {
        return height;
    }

    public int getWidth() {
        return width;
    }

    public int getSamples() {
        return samples;
    }

    public int getSteps() {
        return steps;
    }

    public String getStylePreset() {
        return stylePreset;
    }
}
