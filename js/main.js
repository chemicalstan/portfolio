/* Shared page behaviour. site.js creates the menu and footer first. */
(function ($) {
   "use strict";

   var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

   // Retry an interrupted local image once, including failures before this script ran.
   function retryImage(image) {
      if (!(image instanceof HTMLImageElement) || !image.src || image.dataset.retried) return;
      var url = new URL(image.src);
      if (url.origin !== location.origin || !url.pathname.startsWith("/images/")) return;
      image.dataset.retried = "true";
      url.searchParams.set("retry", "1");
      image.src = url.href;
   }
   document.addEventListener("error", function (event) {
      retryImage(event.target);
   }, true);
   for (var image of Array.from(document.images)) {
      if (image.complete && !image.naturalWidth) retryImage(image);
   }

   var home = $("body").hasClass("home");
   if (home && $.fn.fitText) {
      $("#intro h1").fitText(1, { maxFontSize: "84px" });
   }

   // Let the first portrait paint. CSS releases the page even if a request stalls.
   function revealPage() {
      var minimum = home ? 450 : 0;
      var delay = reducedMotion ? 0 : Math.max(0, minimum - performance.now());
      $("#preloader").stop(true).delay(delay).fadeOut(reducedMotion ? 0 : 160);
   }
   if (document.readyState === "complete") {
      revealPage();
   } else {
      var deadline = setTimeout(revealPage, Math.max(0, 1550 - performance.now()));
      $(window).one("load", function () {
         clearTimeout(deadline);
         revealPage();
      });
   }

   // Navigation menu
   var toggleButton = $(".menu-toggle");
   var nav = $(".main-navigation");
   var introButton = $("#intro [aria-controls=main-nav-wrap]");
   var menuButtons = toggleButton.add(introButton);
   var opener;

   function showMenu(open) {
      toggleButton.toggleClass("is-clicked", open);
      menuButtons.attr("aria-expanded", open);
      $(".top-bar").toggleClass("menu-open", open);
      nav.toggle(open);
      if (!open) nav.find("details").prop("open", false);
   }

   function closeMenu() {
      if (toggleButton.hasClass("is-clicked")) showMenu(false);
   }

   menuButtons.on("click", function () {
      opener = this;
      showMenu(!toggleButton.hasClass("is-clicked"));
      if (this === introButton[0] && nav.is(":visible")) {
         nav.find("[data-page=portfolio]").trigger("focus");
      }
   });
   nav.on("click", "a", closeMenu);
   $(document).on("click focusin", function (event) {
      if (!$(event.target).closest(".top-bar, #intro [aria-controls=main-nav-wrap]").length) closeMenu();
   }).on("keydown", function (event) {
      if (event.key === "Escape" && toggleButton.hasClass("is-clicked")) {
         closeMenu();
         opener.focus();
      }
   });

   // Smooth scrolling for the Contact Me and Back to top links.
   $(".smoothscroll").on("click", function (event) {
      var target = document.getElementById(this.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      $("html, body").stop().animate({
         scrollTop: $(target).offset().top
      }, reducedMotion ? 0 : 800, "swing").promise().done(function () {
         window.location.hash = target.id;
      });
   });

   // Animate once per crossing, even when a scroll produces many events.
   var backToTop = $("#go-top");
   var visible = false;

   function updateBackToTop() {
      var show = window.scrollY >= 300;
      if (visible === show) return;
      visible = show;
      backToTop.stop(true, true);
      if (show) backToTop.fadeIn(reducedMotion ? 0 : 400);
      else backToTop.fadeOut(reducedMotion ? 0 : 400);
   }

   if (backToTop.length) {
      $(window).on("pageshow scroll", updateBackToTop);
      updateBackToTop();
   }
})(jQuery);
