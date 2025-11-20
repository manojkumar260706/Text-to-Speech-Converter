package com.restProjects.tts_converter.Controller;

import com.restProjects.tts_converter.Services.TTSServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/tts-converter")
@CrossOrigin(origins = "*")
public class TTSController {

    @Autowired
    private TTSServices ttsServices;

    @PostMapping
    public ResponseEntity<byte[]> getSpeech(@RequestBody String text){
        byte[] audioFile = ttsServices.convertTxtToSpeech(text);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType("audio/mpeg"))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"speech.mp3\"")
                .body(audioFile);
    }
}
