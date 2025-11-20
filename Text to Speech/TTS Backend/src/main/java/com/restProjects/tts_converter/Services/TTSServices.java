    package com.restProjects.tts_converter.Services;

    import org.springframework.beans.factory.annotation.Value;
    import org.springframework.http.MediaType;
    import org.springframework.stereotype.Component;
    import org.springframework.web.client.RestClient;

    import java.util.HashMap;
    import java.util.Map;

    @Component
    public class TTSServices {

        private final RestClient restClient;

        @Value("${elevenlabs.api.key}")
        String apiKey;

        public TTSServices(RestClient.Builder builder) {
            this.restClient = builder
                    .baseUrl("https://api.elevenlabs.io/v1")
                    .build();
        }

        public byte[] convertTxtToSpeech(String text){

            String voiceID = "21m00Tcm4TlvDq8ikWAM";

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("text", text);
            requestBody.put("model_id", "eleven_multilingual_v2");

            Map<String, Object> voiceSettings = new HashMap<>();
            voiceSettings.put("stability", 0.5);
            voiceSettings.put("similarity_boost", 0.5);

            requestBody.put("voice_settings", voiceSettings);

            return restClient.post()
                    .uri("/text-to-speech/{voiceId}", voiceID)
                    .header("xi-api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)                    // The Data
                    .retrieve()
                    .body(byte[].class);
        }
    }
