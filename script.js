// small interactive touches
document.addEventListener('DOMContentLoaded', () => {
    const printBtn = document.getElementById('printBtn');
    printBtn.addEventListener('click', () => {
      // hide UI elements if needed before print
      window.print();
    });
  
    // small hover accent for project list
    const projects = document.querySelectorAll('.project');
    projects.forEach(p => {
      p.addEventListener('mouseenter', () => p.style.transform = 'translateY(-4px)');
      p.addEventListener('mouseleave', () => p.style.transform = 'translateY(0)');
      p.style.transition = 'transform .2s ease';
    });
  });
  