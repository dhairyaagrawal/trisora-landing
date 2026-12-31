document.querySelectorAll('.lang').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var lang = btn.dataset.lang;
    document.querySelectorAll('.lang').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.getElementById('hi-note').hidden = lang !== 'hi';
  });
});

var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var text = 'Hello Trisora, I would like a free operations assessment.\n' +
      'Name: ' + f.get('name') + '\nCompany: ' + f.get('company') + '\nIndustry: ' + f.get('industry') +
      '\nCity: ' + f.get('city') + '\nProblem area: ' + f.get('problem') + '\nPhone: ' + f.get('phone');
    window.open('https://wa.me/919545826292?text=' + encodeURIComponent(text), '_blank');
  });
}
