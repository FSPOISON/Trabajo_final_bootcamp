// Funcionalidad para index.html

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.item-toggle').forEach(toggle => {
    toggle.addEventListener('click', function() {
      const box = this.closest('.item-box');
      box.classList.toggle('active');
    });
  });

  document.querySelectorAll('.item-section').forEach(section => {
    section.addEventListener('click', function() {
      this.classList.remove('open');
    });
  });

  document.querySelectorAll('.item-box').forEach(box => {
    box.addEventListener('mouseenter', () => {
      box.classList.add('hovered');
    });
    box.addEventListener('mouseleave', () => {
      box.classList.remove('hovered');
    });
  });
});
