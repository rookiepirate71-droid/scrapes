( function () {
	'use strict';

	// Ebooks grid filter
	document.querySelectorAll( '.ebooks-filter' ).forEach( function ( filterBar ) {
		var wrapper = filterBar.closest( '.ebooks-page-wrapper' );
		var cards   = wrapper ? wrapper.querySelectorAll( '.ebook-loop-item' ) : [];
		var btns    = filterBar.querySelectorAll( '.ebooks-filter-btn' );

		btns.forEach( function ( btn ) {
			btn.addEventListener( 'click', function () {
				var filter = btn.getAttribute( 'data-filter' );

				btns.forEach( function ( b ) { b.classList.remove( 'is-active' ); } );
				btn.classList.add( 'is-active' );

				cards.forEach( function ( card ) {
					var cardTags = ( card.getAttribute( 'data-tags' ) || '' ).split( ',' );
					if ( filter === 'all' || cardTags.indexOf( filter ) !== -1 ) {
						card.style.display = '';
					} else {
						card.style.display = 'none';
					}
				} );
			} );
		} );
	} );

	function initSlider( slider ) {
		var slides  = slider.querySelectorAll( '.ebook-slider-slide' );
		var dots    = slider.querySelectorAll( '.ebook-slider-dot' );
		var count   = slides.length;
		var current = 0;

		if ( count <= 1 ) return;

		function goTo( index ) {
			slides[ current ].classList.remove( 'is-active' );
			slides[ current ].setAttribute( 'aria-hidden', 'true' );
			dots[ current ].classList.remove( 'is-active' );

			current = ( index + count ) % count;

			slides[ current ].classList.add( 'is-active' );
			slides[ current ].setAttribute( 'aria-hidden', 'false' );
			dots[ current ].classList.add( 'is-active' );
		}

		dots.forEach( function ( dot ) {
			dot.addEventListener( 'click', function () {
				goTo( parseInt( dot.getAttribute( 'data-index' ), 10 ) );
			} );
			dot.addEventListener( 'keydown', function ( e ) {
				if ( e.key === 'Enter' || e.key === ' ' ) {
					e.preventDefault();
					goTo( parseInt( dot.getAttribute( 'data-index' ), 10 ) );
				}
			} );
		} );
	}

	document.querySelectorAll( '.ebook-featured-slider' ).forEach( initSlider );
} )();
