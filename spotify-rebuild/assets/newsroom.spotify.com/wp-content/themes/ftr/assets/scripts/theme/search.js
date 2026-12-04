/**
 * Header search dropdown: open on field focus, close on blur outside the panel.
 */
(function ($) {
	'use strict';

	if (window.ftrSearchDropdownBound) {
		return;
	}
	window.ftrSearchDropdownBound = true;

	function initSearchDropdown() {
		var searchField = document.querySelector('.top-bar .search-field');
		var elMenu = document.querySelector('.dropdown-pane#search');
		var $searchPane = $('#search');

		if (!searchField || !elMenu || !$searchPane.length) {
			return;
		}

		// Drop any legacy listeners from the bundled script.
		var cleanField = searchField.cloneNode(true);
		searchField.parentNode.replaceChild(cleanField, searchField);
		searchField = cleanField;

		var searchTriggers = document.querySelectorAll('.top-bar [data-toggle="search"]');

		function setSearchExpanded(expanded) {
			searchTriggers.forEach(function (trigger) {
				trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
				trigger.classList.toggle('hover', expanded);
			});
		}

		function openSearch() {
			if ($searchPane.hasClass('is-open')) {
				return;
			}
			$searchPane.data('ftrNavTrigger', $(searchField));
			$searchPane.foundation('open');
			setSearchExpanded(true);
		}

		function closeSearch() {
			if (!$searchPane.hasClass('is-open')) {
				return;
			}
			$searchPane.foundation('close');
			setSearchExpanded(false);
		}

		searchField.addEventListener('focus', openSearch);

		searchField.addEventListener('blur', function (e) {
			if (elMenu.contains(e.relatedTarget)) {
				return;
			}
			window.setTimeout(function () {
				if (elMenu.contains(document.activeElement)) {
					return;
				}
				closeSearch();
			}, 0);
		});

		searchField.addEventListener('keydown', function (e) {
			if ('Escape' === e.key && $searchPane.hasClass('is-open')) {
				e.preventDefault();
				closeSearch();
			}
		});

		$(elMenu).on('click', 'a[href]', function () {
			window.setTimeout(closeSearch, 0);
		});

		$(document).on('show.zf.dropdown', function (e) {
			if ('search' === e.target.id) {
				setSearchExpanded(true);
			}
		});

		$(document).on('hide.zf.dropdown', function (e) {
			if ('search' === e.target.id) {
				setSearchExpanded(false);
			}
		});

		$(document).on('click', '.top-bar .nav-search-trigger', function () {
			$searchPane.data('ftrNavTrigger', $(this));
		});
	}

	if ('loading' === document.readyState) {
		document.addEventListener('DOMContentLoaded', initSearchDropdown);
	} else {
		initSearchDropdown();
	}
})(jQuery);
