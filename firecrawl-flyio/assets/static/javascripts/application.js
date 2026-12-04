/**
 * Copy 0.0.2
 * Copy to clipboard module
 * @author Kyle Foster (@hkfoster)
 * @license MIT
 **/

// Public API function
const copy = (() => {

	// Click events
	document.addEventListener('click', copyToClipboard, true)

	// Copy function
	function copyToClipboard(event) {

		// Assignment
		const copyTrigger = event.target.closest('[data-copy-target]')
		if (!copyTrigger) return false
    const copySelector = copyTrigger.getAttribute('data-copy-target')

		// Only run on proper element
		if (!copySelector) return false

		// Prevent default behavior
		event.preventDefault()

		// Query for copy target element
		const copyElement = copySelector === 'sibling' ? copyTrigger.nextElementSibling : document.querySelector(copySelector)

		navigator.clipboard.writeText(copyElement.innerText).then(

			function() {
        const contents = copyTrigger.innerHTML === '' ? '<svg class="pointer-events-none w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M17.257 8.502l-7.43 6.996-3.083-3.083" /><path d="M21.995 3.778c0-1.706-1.347-3.091-3.006-3.091H4.96c-1.659 0-3.006 1.385-3.006 3.091v14.424c0 1.706 1.347 3.091 3.006 3.091h14.029c1.659 0 3.006-1.385 3.006-3.091V3.778z" transform="matrix(.99798 0 0 .97057 .05 1.333)" /></svg>' : copyTrigger.innerHTML
        const success = copyTrigger.getAttribute('data-copy-success') ? decodeURIComponent(copyTrigger.getAttribute('data-copy-success')) : 'Copied!'
        const bubble = copyTrigger.querySelector('.bubble, .bubble-sm')
        const bubbleText = bubble ? bubble.textContent.trim() : ''
        const textSpan = copyTrigger.querySelector('.copy-button-text')

        // Blur button
        copyTrigger.style.pointerEvents = 'none'
        setTimeout(() => copyTrigger.blur(), 1000)

				// Show message
        if (textSpan) {
          const originalText = textSpan.textContent
          textSpan.textContent = success
          setTimeout(function () {
            textSpan.textContent = originalText
            copyTrigger.style.pointerEvents = ''
          }, 2000)
        } else if (bubble) {
          bubble.textContent = "Copied!"
          setTimeout(function () {
            bubble.textContent = bubbleText
            copyTrigger.innerHTML = contents
            copyTrigger.style.pointerEvents = ''
          }, 2000)
        } else {
          copyTrigger.innerHTML = success
          setTimeout(function () {
            copyTrigger.innerHTML = contents
            copyTrigger.style.pointerEvents = ''
          }, 2000)
        }
			},
			function(error) {
				copyTrigger.innerHTML = 'Error'
			}
		)
	}
})()

/**
 * WrapToggle 0.0.1
 * Toggle wrapping on long strings of text
 * @author Kyle Foster (@hkfoster)
 * @license MIT
 **/

// Public API function
const wrapToggle = (() => {

	// Click events
	document.addEventListener('click', wrapText, true)

	// Copy function
  function wrapText(event) {

		// Assignment
		const wrapTrigger = event.target
		const wrapSelector = wrapTrigger.getAttribute('data-wrap-target')

		// Only run on proper element
		if (!wrapSelector) return false

		// Prevent default behavior
    event.preventDefault()
  
    if (!getWrapElements(wrapTrigger, wrapSelector)) return false

		// Query for wrap elements
    const { wrapElement, wrapIcon, wrapBubble, wrapType } = getWrapElements(wrapTrigger, wrapSelector)

    // Toggle wrapping
    switch (wrapType) {
      case 'normal':
        wrapBubble.textContent = 'Unwrap text'
        wrapElement.style.whiteSpace = 'nowrap'
        break
      case 'pre-wrap':
        wrapBubble.textContent = 'Unwrap text'
        wrapElement.style.whiteSpace = 'pre'
        break
      case 'nowrap':
        wrapBubble.textContent = 'Wrap text'
        wrapElement.style.whiteSpace = 'normal'
        break
      case 'pre':
        wrapBubble.textContent = 'Wrap text'
        wrapElement.style.whiteSpace = 'pre-wrap'
        break
    }

    wrapIcon.classList.toggle('-scale-y-100')
    wrapTrigger.blur()
  }

  function getWrapElements(wrapTrigger, wrapSelector) {
    const wrapElement = document.querySelector(wrapSelector)

    if (!wrapElement) return null

    const wrapIcon = wrapTrigger.querySelector('svg')
    const wrapBubble = wrapTrigger.querySelector('.bubble-sm')
    const wrapType = window.getComputedStyle(wrapElement).whiteSpace

    return { wrapElement, wrapIcon, wrapBubble, wrapType }
  }
  
  // Set initial state
  document.addEventListener('DOMContentLoaded', () => {
    const wrapTriggers = document.querySelectorAll('[data-wrap-target]')
    
    wrapTriggers.forEach(wrapTrigger => {
      const wrapSelector = wrapTrigger.getAttribute('data-wrap-target')
      if (!getWrapElements(wrapTrigger, wrapSelector)) return false

      const { wrapIcon, wrapBubble, wrapType } = getWrapElements(wrapTrigger, wrapSelector)

      if (wrapType === 'nowrap' || wrapType === 'pre') {
        wrapIcon.classList.remove('-scale-y-100')
        wrapBubble.textContent = 'Wrap text'
      } else if (wrapType === 'normal' || wrapType === 'pre-wrap') {
        wrapIcon.classList.add('-scale-y-100')
        wrapBubble.textContent = 'Unwrap text'
      }
    })
  })
})()

/**
 * Mobile Menu 0.0.5
 * Mobile navigation menu module
 * @author Kyle Foster (@hkfoster)
 * @license MIT (https://www.opensource.org/licenses/mit-license.php/)
 **/

// Public API function
const mobileMenu = (() => {
  
  // Scoped variables
  let focusable
  let firstFocusable
  let lastFocusable

  function loadHandler() {
    const style = document.createElement('style')
    
    style.innerHTML = `
      [data-scroll-disabled="on"]::-webkit-scrollbar,
      [data-scroll-disabled="on"] body::-webkit-scrollbar {
        display: none;
      }

      [data-scroll-disabled="on"],
      [data-scroll-disabled="on"] body {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `

    document.head.appendChild(style)
  }

  function scrollHandler(event) {
    if (document.documentElement.dataset.scrollDisabled === 'on') {
      window.scrollTo(0, sessionStorage.getItem('scroll-position'))
      event.preventDefault()
    }
  }

  function keyHandler(event) {
    event = event || window.event
    if (document.documentElement.dataset.menuState !== 'on') return false
    
    const tabKey = 9
    const escKey = 27

    // Key code conditionals
    switch (event.keyCode) {

      // Tab
      case tabKey:
        if (focusable.length === 1) {
          event.preventDefault()
          break
        }

        // Go back if shift is fired, tab backward
        if (event.shiftKey) {
          if (document.activeElement === firstFocusable) {
            event.preventDefault()
            lastFocusable.focus()
          }

        // Otherwise tab forward
        } else {
          if (document.activeElement === lastFocusable) {
            event.preventDefault()
            firstFocusable.focus()
          }
        }
        break

      // Esc
      case escKey:
        document.documentElement.dataset.menuState = 'off'
        document.documentElement.dataset.scrollDisabled = 'off'
        allowFocus('[data-menu]', false)
        break

      // Default
      default:
        break
    }
  }

  // Click handler function
  function clickHandler(event) {

    // Only run on menu button
    if (event.target.closest('[data-menu-toggle]')) {

      // Toggle body state attribute
      document.documentElement.dataset.menuState = document.documentElement.dataset.menuState === 'on' ? 'off' : 'on'

      // Set up modal focus trap
      if (document.documentElement.dataset.menuState === 'on') {
        sessionStorage.setItem('scroll-position', window.scrollY)
        document.documentElement.dataset.scrollDisabled = 'on'
        window.scrollTo(0, sessionStorage.getItem('scroll-position'))
        allowFocus('[data-menu]', true)
        trapFocus()
      } else {
        document.documentElement.dataset.scrollDisabled = 'off'
        window.scrollTo(0, sessionStorage.getItem('scroll-position'))
        allowFocus('[data-menu]', false)
      }
    }
    
    if (event.target.matches('a[href^="#"]')) {
      document.documentElement.dataset.scrollDisabled = 'off'
      document.documentElement.dataset.menuState = 'off'
    }
  }

  function allowFocus(selector, state) {
    const container = document.querySelector(selector)
    const focusable = container.querySelectorAll('button, [href], input, select, textarea')
    focusable.forEach(el => el.setAttribute('tabindex', state ? '' : '-1'))
  }

  // Trap focus to currently open modal
  function trapFocus() {
    focusable = document.querySelector('[data-menu-container]').querySelectorAll('a[href]:not([tabindex="-1"]), area[href]:not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), iframe:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"]), [contentEditable=true]:not([tabindex="-1"])')
    firstFocusable = focusable[0]
    lastFocusable = focusable[focusable.length - 1]
  }

  // Attach listeners
  document.addEventListener('click', clickHandler, false)
  document.addEventListener('keydown', keyHandler, false)
  document.addEventListener('DOMContentLoaded', loadHandler, false)
  window.addEventListener('scroll', scrollHandler)

})()

// Set up toggle buttons
document.addEventListener('DOMContentLoaded', () => {
  const toggleButtons = document.querySelectorAll('[toggle]')
  toggleButtons.forEach(button => {
    const targetElement = document.querySelector(button.getAttribute('toggle'))
    if (targetElement) button.insertAdjacentElement('afterend', targetElement)
  })

  // Ensure accordions with the 'open' class are expanded on load
  const openAccordions = document.querySelectorAll('.accordion.open, .checklist-item.open')
  openAccordions.forEach(accordion => {
    accordion.querySelector('.accordion-trigger, .checklist-trigger').setAttribute('aria-expanded', 'true')
  })
})

// Listen for toggle button clicks
document.addEventListener('click', event => { if (event.target.matches('[toggle]')) event.target.toggleAttribute('toggled') })

// Accordion listeners
document.addEventListener('click', event => {
  if (!event.target.matches('.accordion-trigger, .checklist-trigger')) return false
  const accordion = event.target.closest('.accordion, .checklist-item')
  accordion.classList.toggle('open')
  event.target.setAttribute('aria-expanded', accordion.classList.contains('open'))
  event.target.blur()
}, true)

let lastInteractionWasKeyboard = false

document.addEventListener('mousedown', () => { lastInteractionWasKeyboard = false })
document.addEventListener('keydown', () => { lastInteractionWasKeyboard = true })

document.addEventListener('focusin', event => {
  if (lastInteractionWasKeyboard) {
    event.target.closest('.accordion, .checklist-item')?.classList.add('open')
  }
})

// Tabbed code blocks
document.addEventListener('click', handleClickedTab, true)

function handleClickedTab(event) {
  if (!event.target.matches('[role="tab"]')) return
  const tab = event.target
  const tabs = tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')
  
  const panels = tab.closest('[data-tabs-container]').querySelectorAll('[role="tabpanel"]')
  const panel = document.getElementById(tab.getAttribute('aria-controls'))

  tabs.forEach(t => t.setAttribute('aria-selected', 'false'))
  tab.setAttribute('aria-selected', 'true')

  panels.forEach(p => p.setAttribute('aria-expanded', 'false'))
  panel.setAttribute('aria-expanded', 'true')
}

console.log(`%c
     _-.:.-_
  .'-/_:-:_\\-'.
 /_'/__ |__'._'\\
'__(___.)___ )_ '
(__(___ )___ )__)
.__(___.(__  )_ .
 \\__\\__ )__ /__/
  -__\\ _(_ )__-
   \\ _\\_)./_ /
     \\_.|_./
      |_|_|
        |
       [_]

    Let's Fly`, "font-family:monospace")