/* ---- SCHOOL DETAILS: fill in the email to switch that button on ----
   whatsapp: country code then number, digits only, no + and no spaces
   Both are blank on purpose: this site is public, and a number here is a number
   scrapers collect. Fill them in when the school is ready for that.
   email:    the inbox that should receive enquiries
   Whichever is filled in gets a button on the enquiry form. */
var SCHOOL = { whatsapp: '', email: '' };

(function () {
  var b = document.getElementById('menu-btn'), m = document.getElementById('mobile-menu');
  function set(o) {
    m.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    b.querySelector('path').setAttribute('d', o ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  }
  b.addEventListener('click', function () { set(m.hidden); });
  m.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });

  var f = document.getElementById('enquiry-form');
  if (!f) return;
  var status = document.getElementById('form-status'), day = document.getElementById('day-field');
  var how = document.getElementById('form-how');
  var wa = document.getElementById('btn-wa'), em = document.getElementById('btn-em'), any = document.getElementById('btn-any');

  wa.hidden = !SCHOOL.whatsapp;
  em.hidden = !SCHOOL.email;
  any.hidden = !!(SCHOOL.whatsapp || SCHOOL.email);
  how.textContent = SCHOOL.whatsapp && SCHOOL.email
    ? 'Either one opens with your message already written. Press send there and it reaches us.'
    : SCHOOL.whatsapp ? 'This opens WhatsApp with your message written. Press send there and it reaches us.'
    : SCHOOL.email ? 'This opens your email app with your message written. Press send there and it reaches us.' : '';

  function sync() { day.hidden = f.elements.reason.value !== 'Book a school tour'; }
  var want = new URLSearchParams(location.search).get('for');
  f.querySelectorAll('[name=reason]').forEach(function (r) {
    if (r.dataset.key === want) r.checked = true;
    r.addEventListener('change', sync);
  });
  sync();

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return f.elements[n].value.trim(); };
    var lines = [['Reason', v('reason')], ['Name', v('name')], ['Phone', v('phone')], ['Email', v('email')],
      ['Class', v('class')], ['Preferred day', day.hidden ? '' : v('day')], ['Message', v('message')]]
      .filter(function (l) { return l[1]; }).map(function (l) { return l[0] + ': ' + l[1]; }).join('\n');
    var via = (e.submitter && e.submitter.value) || (SCHOOL.whatsapp ? 'whatsapp' : 'email');
    if (via === 'whatsapp' && SCHOOL.whatsapp) {
      location.href = 'https://wa.me/' + SCHOOL.whatsapp + '?text=' + encodeURIComponent(lines);
    } else if (via === 'email' && SCHOOL.email) {
      location.href = 'mailto:' + SCHOOL.email + '?subject=' + encodeURIComponent(v('reason') + ' - ' + v('name')) +
        '&body=' + encodeURIComponent(lines.replace(/\n/g, '\r\n'));
    } else {
      status.textContent = 'This form is not connected yet, so nothing was sent. Please call the school instead.';
    }
  });
})();
