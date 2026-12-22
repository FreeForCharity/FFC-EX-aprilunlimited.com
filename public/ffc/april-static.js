// Static stand-ins for the two features WordPress used to answer.
;(function () {
  // Newsletter: open an email instead of posting to WordPress. Capture phase,
  // so Divi's own click handler (which posts to admin-ajax.php) never runs.
  var button = document.querySelector('.et_pb_newsletter_button')
  var field = document.getElementById('et_pb_signup_email')
  function subscribe(event) {
    event.preventDefault()
    event.stopImmediatePropagation()
    var address = field ? field.value.trim() : ''
    // Same red outline as the theme shows for an empty or mistyped address.
    var valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)
    if (field) field.classList.toggle('et_pb_signup_error', !valid)
    if (!valid) return
    var body = 'Please add ' + address + ' to the newsletter.'
    window.location.href =
      'mailto:info@aprilunlimited.com?subject=Newsletter&body=' + encodeURIComponent(body)
  }
  if (button) button.addEventListener('click', subscribe, true)
  if (button && button.closest('form')) {
    button.closest('form').addEventListener('submit', subscribe, true)
  }

  // Search: the site is one page, so look for the words on it.
  var form = document.querySelector('form.et-search-form')
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault()
      var input = form.querySelector('input[type="search"]')
      var words = input.value.trim()
      if (!words) return
      // Empty the box first: the browser's search would match the word in it.
      input.value = ''
      input.blur()
      window.getSelection().removeAllRanges()
      if (!window.find || !window.find(words, false, false, true)) {
        input.placeholder = 'Not found on this page'
        return
      }
      var close = document.querySelector('.et_close_search_field')
      if (close) close.click()
    })
  }
})()
