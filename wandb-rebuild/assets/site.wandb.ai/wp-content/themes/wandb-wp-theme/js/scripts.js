;(function ( $, window, undefined ) {

	function get_home_url() {
		let host_ = window.location.host;
		let home = window.location.protocol + '//' + window.location.host + '/';
		if ( host_ == 'wandb.ai' && window.location.href.search( 'wandb.ai/site/' ) > -1 ) {
			home = 'https://wandb.ai/site/';
		}

		return home;
	}

	$( '.customers-grid-filter select' ).on( 'change', function() {
		var selector = '';

		if ( $( '.customers-grid-filter select[name="industry"]' ).val() != '-1' ) {
			selector += '[data-industries*="|' + $( '.customers-grid-filter select[name="industry"]' ).val() + '|"]';
		}

		if ( $( '.customers-grid-filter select[name="region"]' ).val() != '-1' ) {
			selector += '[data-regions*="|' + $( '.customers-grid-filter select[name="region"]' ).val() + '|"]';
		}

		if ( $( '.customers-grid-filter select[name="sector"]' ).val() != '-1' ) {
			selector += '[data-sectors*="|' + $( '.customers-grid-filter select[name="sector"]' ).val() + '|"]';
		}

		$( '.filters-matched' ).removeClass( 'filters-matched' );

		$( '.customers-no-results-message' ).hide();

		if ( selector != '' ) {
			selector = '.customer-grid-item' + selector;

			$( '.customers-grid-wrapper' ).addClass( 'filters-active' );
			$( selector ).addClass( 'filters-matched' );

			if ( $( '.filters-matched' ).length > 0 ) {
				$( '.customers-no-results-message' ).hide();
			} else {
				$( '.customers-no-results-message' ).show();
			}
		} else {
			$( '.customers-grid-wrapper' ).removeClass( 'filters-active' );
		}
	} );


	var $header = $( '.wandb-main-header' );
	$( '<div class="mobile-menu-wrapper"><div class="mobile-menu-inner"><div class="mobile-menu-items"></div><div class="mobile-menu-buttons"></div></div></div>' ).insertAfter( '.wandb-main-header' );

	var $menu_items = $( '<div class="mobile-menu-items"></div>');

	$header.find( '.e-n-menu-wrapper .e-n-menu-title-text' ).each( function() {
		var $menu_item = $( this );
		var $mobile_item = $( '<div class="mobile-menu-item"><a href="' + ( $(this).closest('a').length > 0 ? $(this).closest('a').attr('href') : '#' ) + '">' + $(this).text() + '</a></div>' );

		if ( $menu_item.prev('.e-n-menu-icon').length > 0 ) {
			$mobile_item.find('a').append( $menu_item.prev( '.e-n-menu-icon' ).find('.icon-inactive').html() );

			$mobile_item.addClass( 'has-sub-nav' );

			var item_id = $(this).closest('.e-n-menu-title').attr( 'id' );

			console.log(item_id);

			$mobile_item.append( $('.e-n-menu-content div[id="' + item_id.replace('-title', '-content' ) + '"]' ).first().html() );
		}

		$menu_items.append( $mobile_item );
	} );

	$( '.mobile-menu-items' ).html( $menu_items.html() );

	$( '.mobile-menu-trigger .elementor-icon' ).on( 'click', function( e ) {
		e.preventDefault();
		$( 'body' ).toggleClass( 'show-mobile-menu' )
	} );

	$( '.wandb-header-buttons .elementor-button-wrapper' ).each( function() {
		$( '.mobile-menu-buttons' ).append( $(this).html() );
	} );

	if( $('.language-switcher-header').length > 0 ){
		$( '.mobile-menu-buttons' ).prepend( $('.wandb-header-buttons .language-switcher-header').clone() );
	}

	$( '.mobile-menu-item.has-sub-nav > a' ).on( 'click', function( e ) {
		e.preventDefault();
		$(this).toggleClass('sub-nav-open').next('div').stop().slideToggle();
	} );

	$( '.mobile-menu-item .elementor-icon-list-icon' ).each(function() {
		$(this).find('path[fill*="url"]').each( function() {
			$(this).attr('fill', $(this).attr('fill').replace('#', '#x') )
		} );

		$(this).find('defs *[id]').each( function() {
			$(this).attr( 'id', 'x' + $(this).attr('id') )
		} );
	});

	if ( $( '.open-assessment-form' ).length > 0 ) {
		$( '.open-assessment-form' ).on( 'click', function( e ) {
			e.preventDefault();
			$( '.assessment-intro-text' ).hide();
			$( '.assessment-form' ).show();
		} );

		const maturity = document.querySelector(".c-maturity-main");
		
		const getNumberOfQuestions = () => {
		  let total = 0;
		  for (let i = 0; i < questions.length; i++) {
		    total += questions[i].questions.length;
		  }
		  return total;
		};

		const totalQuestions = getNumberOfQuestions();

		window.clickTab = function(id) {
		  const btnTab = maturity.querySelector(`[data-w-tab='${id}']`);
		  if (id === "Results") {
		    createResults();
		    jQuery( '.c-maturity-main__pane[data-w-tab="QA"]').removeClass('w--tab-active');
		    jQuery( '.c-maturity-main__pane[data-w-tab="Results"]').addClass('w--tab-active');
		  }
		  if (btnTab) {
		    btnTab.click();
		  }
		}

		const questionHtml = document.querySelector(".c-maturity-qa__wrap.is-main");
		const questionTitle = questionHtml.querySelector("[data-m-title]");
		const questionNr = questionHtml.querySelector("[data-m-nr]");
		const questionQuestion = questionHtml.querySelector("[data-m-question]");
		const questionArrowNext = questionHtml.querySelector(".is-m-next");
		const questionArrowPrev = questionHtml.querySelector(".is-m-prev");
		const questionBtns = questionHtml.querySelectorAll(
		  ".c-maturity-qa__card-options-item"
		);
		const progressMain = document.querySelector(".maturity-progress");
		const progressLine = progressMain.querySelector(
		  ".maturity-progress-line.is-line-main"
		);
		const progressItem = progressMain.querySelector(".maturity-icon");
		let progressItems = [];

		// form
		const questionForm = document.querySelector(".c-maturity-qa__wrap.is-form");

		let currentMain = 0;
		let currentQuestion = 0;
		let values = [[], [], [], [], [], [], [], [], []];
		let currentTotalQuestion = 0;

		// function
		const initProgress = () => {
		  // duplicate progress item by the number of questions
		  for (let i = 0; i < questions.length - 1; i++) {
		    const clone = progressItem.cloneNode(true);
		    progressMain.appendChild(clone);
		  }
		  progressItems = progressMain.querySelectorAll(".maturity-icon");
		  // set active class for first item
		  progressItems[0].classList.add("is-active");
		};
		const refreshProgress = () => {
		  for (let i = 0; i < progressItems.length; i++) {
		    progressItems[i].classList.remove("is-active");
		    progressItems[i].classList.remove("is-prev");

		    if (i < currentMain) {
		      progressItems[i].classList.add("is-prev");
		    }
		  }
		  progressItems[currentMain].classList.add("is-active");

		  const total = questions.length - 1;
		  const current = currentMain;
		  const percent = current / total;
		  progressLine.style.transform = `scaleX(${percent})`;
		};

		const printQuestion = () => {
		  if (currentMain === questions.length) {
		    questionHtml.style.display = "none";
		    questionForm.style.display = "flex";
		    for (let i = 0; i < progressItems.length; i++) {
		      progressItems[i].classList.remove("is-active");
		      progressItems[i].classList.remove("is-prev");
		      progressItems[i].classList.add("is-prev");
		    }
		    createForm();
		    return;
		  } else {
		    questionHtml.style.display = "flex";
		    questionForm.style.display = "none";

		    questionTitle.innerHTML = questions[currentMain].title;
		    questionNr.innerHTML = `${currentTotalQuestion + 1} of ${totalQuestions}`;
		    questionQuestion.innerHTML =
		      questions[currentMain].questions[currentQuestion];

		    for (let i = 0; i < questionBtns.length; i++) {
		      questionBtns[i].classList.remove("is-active");
		    }
		    if (values[currentMain][currentQuestion]) {
		      for (let i = 0; i < questionBtns.length; i++) {
		        const itemValue = questionBtns[i].dataset.score;
		        if (itemValue === values[currentMain][currentQuestion]) {
		          questionBtns[i].classList.add("is-active");
		        } else {
		          questionBtns[i].classList.remove("is-active");
		        }
		      }
		    }
		    refreshProgress();
		  }
		};

		const clickNext = () => {
		  if (!values[currentMain][currentQuestion]) return;
		  currentQuestion++;
		  currentTotalQuestion++;
		  if (currentQuestion === questions[currentMain].questions.length) {
		    currentQuestion = 0;
		    currentMain++;
		  }
		  printQuestion();
		};

		const clickPrev = () => {
		  if (currentMain === 0 && currentQuestion === 0) return;
		  currentQuestion--;
		  currentTotalQuestion--;
		  if (currentQuestion === -1) {
		    currentMain--;
		    currentQuestion = questions[currentMain].questions.length - 1;
		  }
		  printQuestion();
		};

		const clickValue = (item) => {
		  const itemValue = item.dataset.score;
		  for (let i = 0; i < questionBtns.length; i++) {
		    questionBtns[i].classList.remove("is-active");
		  }
		  values[currentMain][currentQuestion] = itemValue;
		  item.classList.add("is-active");
		};

		// create results
		const createResults = () => {
		  const results = document.querySelector(".c-maturity-results__wrap");
		  const resultsHtml = results.querySelector(".c-maturity-results__item");
		  for (let i = 0; i < questions.length; i++) {
		    const clone = resultsHtml.cloneNode(true);
		    clone.querySelector(".title-three").innerHTML = questions[i].title;
		    const progressLineText = clone.querySelector(
		      ".c-maturity-results__item-line-text"
		    );
		    const progressLineClose = clone.querySelector(
		      ".c-maturity-results__item-line-color"
		    );
		    const total = questions[i].questions.length * 4;
		    const current = values[i].reduce((a, b) => parseInt(a) + parseInt(b), 0);
		    const percent = current / total;
		    // if (percent < 0.25) {
		    //   progressLineClose.classList.add("is-red");
		    //   progressLineText.classList.add("is-red");
		    // } else if (percent < 0.5) {
		    //   progressLineClose.classList.add("is-yellow");
		    //   progressLineText.classList.add("is-yellow");
		    // } else if (percent < 0.75) {
		    //   progressLineClose.classList.add("is-blue");
		    //   progressLineText.classList.add("is-blue");
		    // } else {
		    //   progressLineClose.classList.add("is-green");
		    //   progressLineText.classList.add("is-green");
		    // }
		    progressLineClose.style.width = `${percent * 100}%`;
		    progressLineText.innerHTML = `${Math.round(percent * 100)}`;
		    results.appendChild(clone);
		  }
		  resultsHtml.remove();
		};
		// events
		if (questionArrowNext) {
		  questionArrowNext.addEventListener("click", (e) => {
		    e.preventDefault();
		    clickNext();
		  });
		}
		if (questionArrowPrev) {
		  questionArrowPrev.addEventListener("click", (e) => {
		    e.preventDefault();
		    clickPrev();
		  });
		}
		if (questionBtns.length) {
		  for (let i = 0; i < questionBtns.length; i++) {
		    questionBtns[i].addEventListener("click", function (e) {
		      e.preventDefault();
		      clickValue(questionBtns[i]);
		    });
		  }
		}

		// start
		initProgress();
		printQuestion();


		// marketoform
		const createForm = () => {
		  const overallTotalId = "mLOpsMaturityOverallMaturity";
		  const marketoForm = document.querySelector(".c-maturity-form");
		  const marketoFormReal = document.querySelector(".c-maturity-form form");
		  const hiddenInputs = marketoForm.querySelectorAll("input[type='hidden']");

		  const maturityTitleMain = document.querySelector(".maturity-title-main");
		  maturityTitleMain.innerHTML = `All done!`;

		  const getIndexOfQuestionById = (id) => {
			  for (let i = 0; i < questions.length; i++) {
			    const element = questions[i];
			    if (element.id === id) {
			      return i;
			    }
			  }
			};

		  for (let i = 0; i < hiddenInputs.length; i++) {
		    const element = hiddenInputs[i];
		    const elementName = element.getAttribute("name");
		    if (elementName === overallTotalId) {
		      let totalValues = 0;
		      for (let i = 0; i < values.length; i++) {
		        totalValues += values[i].reduce((a, b) => parseInt(a) + parseInt(b), 0);
		      }
		      if (totalValues) {
		        element.setAttribute("value", totalValues);
		      }
		    } else {
		      const elementValueIndex = getIndexOfQuestionById(elementName);

		      const elementValue = values[elementValueIndex]
		        ? values[elementValueIndex].reduce(
		            (a, b) => parseInt(a) + parseInt(b),
		            0
		          )
		        : false;
		      if (elementValue) {
		        element.setAttribute("value", elementValue);
		      }
		    }
		  }
		}

		load_wandb_form();
	}

	// Initialize events filtering - ensure DOM is ready regardless of when jQuery loads
	// This works whether jQuery loads in head or footer
	(function initEventsFiltering(retryCount) {
		retryCount = retryCount || 0;
		var maxRetries = 20; // Maximum 1 second of retries (20 * 50ms)

		// Check if jQuery is available (works whether loaded in head or footer)
		if ( typeof window.jQuery !== 'undefined' && window.jQuery.fn && window.jQuery.fn.ready ) {
			// jQuery is available, wait for DOM ready
			window.jQuery(document).ready(function($) {
				function appendQueryParams(url, data) {
					let params = new URLSearchParams();

					for (let key in data) {
						if (Array.isArray(data[key])) {
							data[key].forEach(v => params.append(key + '[]', v));
						} else {
							params.append(key, data[key]);
						}
					}

					// If URL already has parameters, append using &
					if (url.includes('?')) {
						return url + '&' + params.toString();
					}

					return url + '?' + params.toString();
				}

				if ( $( '.events-page-grid-wrap' ).length > 0 ) {
					let filters_request = false;
					let filtering = 'standard';
					$( 'body' ).on( 'wandb_filter_events', function() {

						if ( filters_request !== false ) {
							filters_request.abort();
							filters_request = false;
						}

					$( '.events-grid' ).addClass( 'loading' );

					var data = {
						action: 'fetch_wandb_events',
						filtering_type: filtering,
						filter__events: 1,
					};

						$( '.events-filter-group' ).each( function() {
							if ( $( this ).find( 'input:checked' ).length > 0 ) {
								let my_filters = [];
								$( this ).find( 'input:checked' ).each( function() {
									my_filters.push( $( this ).val() );
								} );

								data[ $( this ).attr( 'data-type' ) ] = my_filters;
							}
						} );

						let st = $( '.e-active .events-page-search-filter input' ).val();

					if ( st && st.length > 2 ) {
						data['search'] = st;
					}

					// Use relative URL when on wandb.ai to avoid cross-origin issues
					// The proxy will forward /site/wp-admin/admin-ajax.php correctly
					var ajax_url = '?filter__events=1';
					if ( window.location.host === 'wandb.ai' ) {
						ajax_url = '/site/?filter__events=1';
					}

					ajax_url = appendQueryParams( ajax_url, data );

				filters_request = $.ajax( {
					url: ajax_url,
					type: 'POST',
					data: {},
						//dataType: 'json',
						success: function( response ) {

							if ( response.filtering_type ) {
								$( '.events-page-wrapper[data-type="' + response.filtering_type + '"] .events-grid' ).html( response.html );
							} else {
								$( '.events-grid' ).html( response.html );
							}

						},
						error: function( xhr, status, error ) {
							console.error( 'Events filter AJAX error:', status, error );
							$( '.events-grid' ).removeClass( 'loading' );
						}
					} ).always( function() {
						filters_request = false;
						$( '.events-grid' ).removeClass( 'loading' );
					} );

					});

					$( '.events-page-search-filter input' ).on( 'keyup', function(e) {
						if ( e.keyCode === 13 ) {
							filtering = $( this ).closest( '.events-page-wrapper' ).attr( 'data-type' );
							$( 'body' ).trigger( 'wandb_filter_events' );
						}
					} );

					$( '.events-filter-group' ).on( 'change', 'input[type="checkbox"]', function() {
						filtering = $( this ).closest( '.events-page-wrapper' ).attr( 'data-type' );
						$( 'body' ).trigger( 'wandb_filter_events' );
					} );

					$( '.events-page-mobile-filters-toggle button' ).on( 'click', function( e ) {
						e.preventDefault();
						filtering = $( this ).closest( '.events-page-wrapper' ).attr( 'data-type' );
						$( 'body' ).addClass( 'show-events-filters' );
					} );

					$( '.mobile-events-filters-close,.events-page-overlay' ).on( 'click', function( e ) {
						e.preventDefault();
						$( 'body' ).removeClass( 'show-events-filters' );
					});

					$( '.events-filter-title' ).on( 'click', function( e ) {
						e.preventDefault();

						if ( window.innerWidth <= 992 ) {
							$( this ).closest( '.events-filter-group' ).toggleClass( 'active' ).find( '.events-filter-checkboxes' ).stop().slideToggle();

							$( this ).closest( '.events-filter-group' ).siblings( '.events-filter-group' ).removeClass( 'active' ).find( '.events-filter-checkboxes' ).stop().slideUp();
						}
					} );
				}
			});
		} else if ( retryCount < maxRetries ) {
			// jQuery not loaded yet, wait a bit and try again
			// This handles the case where jQuery loads in head but script runs before it
			setTimeout(function() {
				initEventsFiltering(retryCount + 1);
			}, 50);
		}
	})();

	$( '.event-agenda-item' ).on( 'click', function() {
		$( this ).toggleClass( 'open' );
		$( this ).next( '.event-agenda-details' ).stop().slideToggle();
	} );

	$( '.wandb-event-agenda-item.has-details .wandb-event-agenda-item-header' ).on( 'click', function( e ) {
		$( this ).closest( '.wandb-event-agenda-item' ).toggleClass( 'open' );
		$( this ).next( '.wandb-event-agenda-item-details' ).stop().slideToggle();

		// close others
		$( this ).closest( '.wandb-event-agenda-item' )
			.siblings('.open')
			.removeClass( 'open' )
			.find( '.wandb-event-agenda-item-details' )
			.stop()
			.slideUp();
	} );

	if( $('.speakers__slider').length > 0 ){

		var $slider = $('.speakers__slider');
	    var $prevArrow = $('.course-speakers__wrap .custom-prev-arrow');
	    var $nextArrow = $('.course-speakers__wrap .custom-next-arrow');

	    // Initialize Slick
	    $slider.slick({
	        dots: false,
	        infinite: false,
	        speed: 300,
	        arrows: true,
	        slidesToShow: 1,
	        slidesToScroll: 1,
	        variableWidth: true,
	        prevArrow: $prevArrow,
	        nextArrow: $nextArrow
	    });

	    function checkArrows() {
	        var totalWidth = 0;

	        $slider.find('.slick-slide').each(function () {
	            totalWidth += $(this).outerWidth(true);
	        });

	        var containerWidth = $slider.width();

	        if (totalWidth <= containerWidth) {
	            $prevArrow.hide();
	            $nextArrow.hide();
	        } else {
	            $prevArrow.show();
	            $nextArrow.show();
	        }
	    }

	    // Run the check on load and window resize
	    checkArrows();
	    $(window).on('resize', checkArrows);

	    // Recheck arrows when slider updates
	    $slider.on('setPosition', function () {
	        checkArrows();
	    });
	}

	if( $('.reviews__slider').length > 0 ){
		$('.reviews__slider').slick({
			dots: false,
			infinite: false,
			speed: 300,
			arrows: true,
			slidesToShow: 3,
			slidesToScroll: 1,
			prevArrow: '.course-reviews__wrap .custom-prev-arrow',
    		nextArrow: '.course-reviews__wrap .custom-next-arrow',
			responsive: [
			{
			  breakpoint: 1024,
			  settings: {
			    slidesToShow: 3,
			    slidesToScroll: 3,
			    infinite: true,
			  }
			},
			{
			  breakpoint: 600,
			  settings: {
			    slidesToShow: 2,
			    slidesToScroll: 2
			  }
			},
			{
			  breakpoint: 480,
			  settings: {
			    slidesToShow: 1,
			    slidesToScroll: 1
			  }
			}
			]
		});
	}

}(jQuery, window));