(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Current year in footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Sign-up forms: until a form backend is connected, open a pre-filled
  // email to the right AMPNorth inbox so no lead is lost.
  document.querySelectorAll('form.signup-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var interest = data.get('interest') || '';
      var to = interest === 'Charging for my business' ? 'sales@ampnorth.ca' : 'info@ampnorth.ca';
      var subject = form.getAttribute('data-subject') || 'AMPNorth early access sign-up';
      var lines = [];
      data.forEach(function (value, key) {
        if (String(value).trim()) lines.push(key.charAt(0).toUpperCase() + key.slice(1) + ': ' + value);
      });
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = form.querySelector('.form-status');
      if (status) status.textContent = 'Thanks! Your email app should open with your details ready to send.';
    });
  });
})();
