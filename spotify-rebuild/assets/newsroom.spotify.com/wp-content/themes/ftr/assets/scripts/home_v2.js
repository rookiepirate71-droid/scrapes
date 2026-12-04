// Function to play an animation by its key

var has_played_half = false;
var has_played_full = false;
function playAnimationByKey(key, type) {
    if (noteworthyAnimations[key]) {
        if (type === 'half' && !has_played_half) {
            noteworthyAnimations[key].play();
            has_played_half = true;
        } else if (type === 'full' && !has_played_full) {
            noteworthyAnimations[key].play();
            has_played_full = true;
        } else {
            noteworthyAnimations[key].goToAndStop(noteworthyAnimations[key].totalFrames, true);
        }
    } else {
        console.warn('Animation not found with key:', key);
    }
}
// Object to store animation instances, keyed by data attribute value
const halfNoteworthyAnimations = {};
const fullNoteworthyAnimations = {};
const noteworthyAnimations = {};
jQuery(document).ready(function ($) {
    var a11y = window.ftrHomeA11y || {};
    var prevSlideLabel = a11y.prevSlide || 'Previous slide';
    var nextSlideLabel = a11y.nextSlide || 'Next slide';

    var carouselPrevArrow =
        '<button type="button" class="prev" aria-label="' + prevSlideLabel + '"><svg width="21" height="19" viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(180deg);" aria-hidden="true" focusable="false"><path d="M0.237305 9.49829H18.8371" stroke="#fff" stroke-width="2"/><path d="M10.5175 1L18.9608 9.4433L10.5175 17.8866" stroke="#fff" stroke-width="2"/></svg></button>';
    var carouselNextArrow =
        '<button type="button" class="next" aria-label="' + nextSlideLabel + '"><svg width="21" height="19" viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M0.237305 9.49829H18.8371" stroke="#fff" stroke-width="2"/><path d="M10.5175 1L18.9608 9.4433L10.5175 17.8866" stroke="#fff" stroke-width="2"/></svg></button>';

    function updateCarouselStatus($status, currentSlide, slick) {
        if (!$status.length || !slick || !slick.slideCount) {
            return;
        }
        var i = (currentSlide ? currentSlide : 0) + 1;
        $status.text(i + '/' + slick.slideCount);
    }

    var $status = $(".featured-content-nav .pager");
    var $featured = $(".featured-content-slider .slides");
    var $featured_nav = $(".featured-content-nav");
    $featured.on(
        "init reInit afterChange",
        function (event, slick, currentSlide, nextSlide) {
            updateCarouselStatus($status, currentSlide, slick);
        }
    );
    $featured.on(
        "init",
        function (slick) {
            // Check if the next slide has the class 'half'
            if (!jQuery('.featured-slide[data-slide="0"]').hasClass('half')) {
                playAnimationByKey('animation-0', 'full'); 
           
            }  else {
                playAnimationByKey('animation-0', 'half'); 
            }
            if (jQuery('.featured-slide[data-slide="0"]').hasClass('black')) {
                jQuery('.noteworthy-text').addClass('black');
                jQuery('.featured-content-nav').addClass('black');
            }
         
            
        }
    );
    $featured.on(
        "beforeChange",
        function (event, slick, currentSlide, nextSlide) {
           
            // Check if the next slide has the class 'half'
            if (jQuery('.featured-slide[data-slide="'+nextSlide+'"]').hasClass('half')) {
                jQuery('.noteworthy-text').removeClass('is-visible');
            } else {
                // Do something else if the next slide doesn't have the class 'half'
                jQuery('.noteworthy-text').addClass('is-visible');
            }

            if (jQuery('.featured-slide[data-slide="' + nextSlide + '"]').hasClass('black')) {
                jQuery('.noteworthy-text').addClass('black');
                jQuery('.featured-content-nav').addClass('black');
            } else {
                // Do something else if the next slide doesn't have the class 'half'
                jQuery('.noteworthy-text').removeClass('black');
                jQuery('.featured-content-nav').removeClass('black');
            }
        }
    );
    $featured.on(
        "afterChange",
        function (event, slick, currentSlide, nextSlide) {

            // Check if the next slide has the class 'half'
            if (jQuery('.featured-slide[data-slide="' + currentSlide + '"]').hasClass('half')) {
                var animation_key = jQuery('.featured-slide[data-slide="' + currentSlide + '"] .half-noteworthy-animation').data('animation-key');
                playAnimationByKey(animation_key, 'half'); 
                
            } else {
                var animation_key = jQuery('.featured-slide[data-slide="' + currentSlide + '"] .full-noteworthy-animation').data('animation-key');

                playAnimationByKey(animation_key, 'full'); 
                
            }
        }
    );
    $featured.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        fade: true,
        dots: false,
        arrows: true,
        speed: 300,
        cssEase: 'linear',
        autoplaySpeed: 7000,
        pauseOnHover: false,
        prevArrow: carouselPrevArrow,
        nextArrow: carouselNextArrow,
        appendArrows: jQuery(".featured-content-nav"),
        adaptiveHeight: true,
        infinite: true,
    });

    var $spotlight_status = $(".spotlight-v2 .spotlight-nav .pager");
    var $spotlight = $(".spotlight-v2 .spotlight-v2-items");
    var $spotlight_nav = $(".spotlight-v2 .spotlight-nav");
    $spotlight.on(
        "init reInit afterChange",
        function (event, slick, currentSlide, nextSlide) {
            updateCarouselStatus($spotlight_status, currentSlide, slick);
        }
    );
    $spotlight.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        variableWidth: true,
        dots: false,
        arrows: true,
        fade: false,
        prevArrow: carouselPrevArrow,
        nextArrow: carouselNextArrow,
        appendArrows: jQuery(".spotlight-v2 .spotlight-nav"),
        adaptiveHeight: false,
        infinite: false,
    });

    

    var morenews_element = document.getElementById('more-news-animation');
    var morenews_animation = lottie.loadAnimation({
        container: morenews_element, // the dom element that will contain the animation
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '/wp-content/themes/ftr/assets/animations/090924_more_news.json' // the path to the animation json''
    });
    /*
    var newsletter_element = document.getElementById('newsletter-animation');
    var newsletter_animation = lottie.loadAnimation({
        container: newsletter_element, // the dom element that will contain the animation
        renderer: 'canvas',
        loop: true,
        autoplay: true,
        path: '/wp-content/themes/ftr/assets/animations/090924_newsletter.json' // the path to the animation json''
    });
    */
    

    

    
    document.querySelectorAll('.soundwaves').forEach(function (anim) {
        var soundwaves = lottie.loadAnimation({
            container: anim, // the dom element that will contain the animation
            renderer: 'canvas',
            loop: true,
            autoplay: true,
            path: '/wp-content/themes/ftr/assets/animations/090924_tune_in.json' // the path to the animation json''
        });
    });
   

});
if(jQuery('.noteworthy-animation-wrapper').length > 0) {
    
    document.querySelectorAll('.half-noteworthy-animation').forEach(function (anim) {
        // Get the data-animation-key attribute value
        const animationKey = anim.dataset.animationKey;

        // Make sure the key is unique, handle duplicates if needed
        if (noteworthyAnimations[animationKey]) {
            console.warn('Duplicate animation key found:', animationKey);
            // You might want to handle duplicates differently (e.g., append a number)
        }

        noteworthyAnimations[animationKey] = lottie.loadAnimation({
            container: anim,
            renderer: 'svg',
            loop: false,
            autoplay: false,
            path: '/wp-content/themes/ftr/assets/animations/111324_noteworthy_alt.json'
        });
   
    });

    document.querySelectorAll('.full-noteworthy-animation').forEach(function (anim) {
        // Get the data-animation-key attribute value
        const animationKey = anim.dataset.animationKey;
        

        // Make sure the key is unique, handle duplicates if needed
        if (noteworthyAnimations[animationKey]) {
            console.warn('Duplicate animation key found:', animationKey);
            // You might want to handle duplicates differently (e.g., append a number)
        }

        noteworthyAnimations[animationKey] = lottie.loadAnimation({
            container: anim,
            renderer: 'svg',
            loop: false,
            autoplay: false,
            path: '/wp-content/themes/ftr/assets/animations/101024_noteworthy.json'
        });
        
    });
}


