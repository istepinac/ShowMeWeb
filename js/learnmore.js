
document.getElementById('goToRTC').addEventListener('click', function() {
    smoothScroll('rtc');
});
document.getElementById('goToSLT').addEventListener('click', function() {
    smoothScroll('sltranslate');
});

document.getElementById('goToTranscr').addEventListener('click', function() {
    smoothScroll('transcription');
});
document.getElementById('goToWA').addEventListener('click', function() {
    smoothScroll('wa');
});
window.addEventListener('load', function() {
    const hash = window.location.hash;
    if (hash) {
      // Use scrollIntoView to smoothly scroll to the target section
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });