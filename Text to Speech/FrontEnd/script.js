
// Update Character Count
const textarea = document.getElementById('textInput');
const charCount = document.getElementById('charCount');

textarea.addEventListener('input', function() {
    charCount.textContent = `${this.value.length} chars`;
});

function clearText() {
    textarea.value = '';
    charCount.textContent = '0 chars';
    document.getElementById('playerContainer').classList.add('hidden');
    document.getElementById('errorContainer').classList.add('hidden');
}

async function generateAudio() {
    const text = textarea.value.trim();
    const btn = document.getElementById('generateBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    const playerContainer = document.getElementById('playerContainer');
    const audioPlayer = document.getElementById('audioPlayer');
    const errorContainer = document.getElementById('errorContainer');
    const errorText = document.getElementById('errorText');
    const downloadLink = document.getElementById('downloadLink');

    if (!text) {
        alert("Please enter some text first!");
        return;
    }

    // Reset UI state
    errorContainer.classList.add('hidden');
    playerContainer.classList.add('hidden');
    
    // Set Loading State
    btn.disabled = true;
    btnText.textContent = "Generating...";
    btnLoader.classList.remove('hidden');

    try {
        // --- API CALL ---
        // Ensure your Spring Boot controller has @CrossOrigin enabled
        const response = await fetch('http://localhost:8080/tts-converter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // This structure {"text": "..."} matches standard DTOs. 
            // Change "text" to "input" or "content" if your Java class fields differ.
            body: JSON.stringify({ text: text }) 
        });

        if (!response.ok) {
            throw new Error(`Server Error: ${response.status} ${response.statusText}`);
        }

        // Get the audio as a blob (byte array)
        const audioBlob = await response.blob();
        
        // Create a local URL for the blob
        const audioUrl = URL.createObjectURL(audioBlob);
        
        // Set up player
        audioPlayer.src = audioUrl;
        downloadLink.href = audioUrl;
        
        // Show player
        playerContainer.classList.remove('hidden');
        
        // Auto play (optional, browsers might block audio autoplay without interaction)
        try {
            await audioPlayer.play();
        } catch (e) {
            console.log("Autoplay blocked, user must click play.");
        }

    } catch (err) {
        console.error(err);
        errorContainer.classList.remove('hidden');
        errorText.textContent = err.message + ". Ensure your Spring Boot app is running on port 8080 and CORS is enabled.";
    } finally {
        // Reset Button State
        btn.disabled = false;
        btnText.textContent = "Generate Speech";
        btnLoader.classList.add('hidden');
    }
}