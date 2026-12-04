/**
 * Primary nav mega-menu dropdowns: ARIA state, keyboard, and focus management.
 */
(function ($) {
	var NAV_MENU_PANES = ['news', 'company-info'];
	var ALL_NAV_PANES = ['news', 'company-info', 'search'];

	function triggersFor(paneId) {
		return $('.top-bar [data-toggle="' + paneId + '"]');
	}

	function paneFocusables($pane) {
		return $pane
			.find('a[href], button:not(.close-dropdown), input:not([type="hidden"]), select, textarea')
			.filter(':visible');
	}

	function setExpanded(paneId, expanded) {
		triggersFor(paneId).each(function () {
			var $trigger = $(this);
			$trigger.attr('aria-expanded', expanded ? 'true' : 'false');
			if ($trigger.hasClass('with-dropdown') || $trigger.closest('.search-icon').length) {
				$trigger.toggleClass('hover', expanded);
			}
		});
	}

	function closeOtherNavPanes(activeId) {
		ALL_NAV_PANES.forEach(function (id) {
			if (id === activeId) {
				return;
			}
			var $pane = $('#' + id);
			if ($pane.length && $pane.hasClass('is-open')) {
				$pane.foundation('close');
			}
			setExpanded(id, false);
		});
	}

	function focusFirstInPane($pane) {
		window.setTimeout(function () {
			var $first = paneFocusables($pane).first();
			if ($first.length) {
				$first.focus();
			}
		}, 50);
	}

	// Keep aria-expanded in sync with Foundation dropdown state.
	$(document).on('show.zf.dropdown', function (e) {
		var paneId = e.target.id;
		if (ALL_NAV_PANES.indexOf(paneId) === -1) {
			return;
		}

		closeOtherNavPanes(paneId);

		// Search panel focus is managed in search.js.
		if ('search' === paneId) {
			setExpanded(paneId, true);
			return;
		}

		setExpanded(paneId, true);

		var $trigger = $(e.target).data('ftrNavTrigger');
		if (!$trigger || !$trigger.length) {
			$trigger = triggersFor(paneId).filter('[aria-expanded="true"]').first();
		}
		if (!$trigger.length) {
			$trigger = triggersFor(paneId).first();
		}
		$(e.target).data('ftrReturnFocus', $trigger);

		focusFirstInPane($(e.target));
	});

	$(document).on('hide.zf.dropdown', function (e) {
		var paneId = e.target.id;
		if (ALL_NAV_PANES.indexOf(paneId) === -1) {
			return;
		}

		setExpanded(paneId, false);

		// Search panel does not restore focus here; search.js handles blur/escape.
		if ('search' === paneId) {
			$(e.target).removeData('ftrReturnFocus ftrNavTrigger');
			return;
		}

		var $return = $(e.target).data('ftrReturnFocus');
		if ($return && $return.length) {
			$return.focus();
		}
		$(e.target).removeData('ftrReturnFocus ftrNavTrigger');
	});

	// Escape closes open nav panes and returns focus to the trigger.
	$(document).on('keydown', function (e) {
		if ('Escape' !== e.key) {
			return;
		}

		ALL_NAV_PANES.forEach(function (paneId) {
			var $pane = $('#' + paneId);
			if (!$pane.length || !$pane.hasClass('is-open')) {
				return;
			}

			var $return = $pane.data('ftrReturnFocus') || triggersFor(paneId).first();
			$pane.foundation('close');
			if ($return && $return.length && 'search' !== paneId) {
				$return.focus();
			}
		});
	});

	// Arrow keys on menu triggers open the panel and move focus inside.
	$(document).on('keydown', '.top-bar .nav-menu-trigger', function (e) {
		if ('ArrowDown' !== e.key && 'ArrowUp' !== e.key) {
			return;
		}

		var $trigger = $(this);
		var paneId = $trigger.data('toggle');
		var $pane = $('#' + paneId);

		if (!$pane.length || NAV_MENU_PANES.indexOf(paneId) === -1) {
			return;
		}

		e.preventDefault();
		$pane.data('ftrNavTrigger', $trigger);

		if (!$pane.hasClass('is-open')) {
			$pane.foundation('open');
			return;
		}

		var $items = paneFocusables($pane);
		if (!$items.length) {
			return;
		}

		if ('ArrowDown' === e.key) {
			$items.first().focus();
		} else {
			$items.last().focus();
		}
	});

	// Off-canvas menu button state.
	$(document).on('opened.zf.offCanvas', function () {
		$('#nav-icon').attr('aria-expanded', 'true');
	});

	$(document).on('closed.zf.offCanvas', function () {
		$('#nav-icon').attr('aria-expanded', 'false');
	});

	// Remember which trigger opened a pane (click / voice activation).
	$(document).on('click', '.top-bar [data-toggle]', function () {
		var paneId = $(this).data('toggle');
		if (ALL_NAV_PANES.indexOf(paneId) === -1) {
			return;
		}
		$('#' + paneId).data('ftrNavTrigger', $(this));
	});
})(jQuery);
