package com.ghibli_art.ghibli_art_generator.config;

import feign.codec.Encoder;
import feign.form.spring.SpringFormEncoder;
import org.springframework.boot.autoconfigure.http.HttpMessageConverters;
import org.springframework.cloud.openfeign.support.SpringEncoder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;


/* The Stability API requires sending multipart/form-data when uploading things like prompts or images.
  We created this class to Enable Feign to send multipart/form-data, and Provide a custom Encoder
 (SpringFormEncoder), that allows Feign to upload form data correctly.
*/

@Configuration
public class FeignConfig {

    /* This method returns a custom Encoder to handle form data. We are creating a new SpringFormEncoder,
    which allows multipart/form-data. 'SpringEncoder' is the default encoder. We wrap it with HttpMessageConverters
    from a RestTemplate. This makes sure Feign can convert data into HTTP req bodies properly.
     */
    @Bean
    public Encoder feignFormEncoder() {
        return new SpringFormEncoder(
                new SpringEncoder(() -> new HttpMessageConverters(
                        new RestTemplate().getMessageConverters()))
        );
    }
}
