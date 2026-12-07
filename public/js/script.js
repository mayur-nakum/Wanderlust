(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

// Toast Message hide/show
document.querySelectorAll('.toast').forEach(toastEl => {
  const toast = new bootstrap.Toast(toastEl, {
    autohide: true,
    delay: 3000
  });

  toast.show();
});

const search = document.getElementById('search'); 
const params = new URLSearchParams(window.location.search);
const q = params.get("q");
search.value = q;

