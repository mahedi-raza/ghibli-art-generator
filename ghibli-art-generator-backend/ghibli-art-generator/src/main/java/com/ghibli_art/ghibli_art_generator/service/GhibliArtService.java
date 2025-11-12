package com.ghibli_art.ghibli_art_generator.service;

import org.springframework.web.multipart.MultipartFile;

public interface GhibliArtService {

    byte[] generateFromImage(MultipartFile image, String prompt, String style);

    byte[] generateFromText(String prompt, String style);
}
