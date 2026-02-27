const form = document.getElementById('prompt-form');
const promptInput = document.getElementById('prompt-input');
const generateBtn = document.getElementById('generate-btn');
const imageElement = document.getElementById('generated-image');
const statusElement = document.getElementById('status');

const buildImageUrl = (prompt) => {
  const encodedPrompt = encodeURIComponent(prompt.trim());
  const seed = Math.floor(Math.random() * 1_000_000);
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?seed=${seed}&nologo=true&width=1024&height=1024`;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const prompt = promptInput.value;
  if (!prompt.trim()) {
    statusElement.textContent = 'Please enter a prompt.';
    return;
  }

  generateBtn.disabled = true;
  imageElement.hidden = true;
  statusElement.textContent = 'Generating image...';

  const imageUrl = buildImageUrl(prompt);

  const img = new Image();
  img.onload = () => {
    imageElement.src = imageUrl;
    imageElement.hidden = false;
    statusElement.textContent = 'Done! Here is your generated image.';
    generateBtn.disabled = false;
  };

  img.onerror = () => {
    statusElement.textContent = 'Unable to generate image right now. Try again in a moment.';
    generateBtn.disabled = false;
  };

  img.src = imageUrl;
});
