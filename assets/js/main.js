document.addEventListener('DOMContentLoaded', function () {
  // Inject years
  const y = new Date().getFullYear();
  const yEl = document.getElementById('year');
  const yElA = document.getElementById('year-about');
  const yElC = document.getElementById('year-contact');
  if (yEl) yEl.textContent = y;
  if (yElA) yElA.textContent = y;
  if (yElC) yElC.textContent = y;

  // Handle form submit (no validation)
  const forms = document.querySelectorAll('.needs-validation');
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault(); 

      
      showFormAlert(
        'Thanks — your message has been received. We will contact you soon.',
        'success'
      );

      
      form.reset();
    }, false);
  });

  // Show simple alert under form
  function showFormAlert(message, type = 'info') {
    const alertHolder = document.getElementById('formAlert');
    if (!alertHolder) return;
    alertHolder.style.display = 'block';
    alertHolder.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    // Auto-hide after 6s
    setTimeout(() => {
      const bsAlert = alertHolder.querySelector('.alert');
      if (bsAlert) {
        bsAlert.classList.remove('show');
        bsAlert.classList.add('hide');
      }
    }, 6000);
  }

  // Highlight active nav item by matching pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(path)) {
      link.classList.add('active');
    }
  });
});
