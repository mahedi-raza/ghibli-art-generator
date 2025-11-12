package com.ghibli_art.ghibli_art_generator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients				// To scan this project and activate all Feign Clients.
public class GhibliArtGeneratorApplication {

	public static void main(String[] args) {
		SpringApplication.run(GhibliArtGeneratorApplication.class, args);
	}

}
