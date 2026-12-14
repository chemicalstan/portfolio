/* Only /portfolio/ uses the timeline markers and the project gallery. */
(function ($) {
   "use strict";

   var links = $(".portfolio-menu a");
   if ($.fn.waypoint) {
      $("#experience, #education, #portfolio").waypoint({
         handler: function (direction) {
            var link = links.filter('[href="#' + this.element.id + '"]');
            links.removeAttr("aria-current");
            (direction === "up" ? link.prev("a") : link).attr("aria-current", "location");
         },
         offset: "25%"
      });
   }

   // CSS reserves the tile size. Waiting for imagesLoaded would fetch every GIF.
   if ($.fn.masonry) {
      $("#folio-wrapper").masonry({ itemSelector: ".folio-item", resize: true });
      if (window.location.hash === "#contact") {
         document.getElementById("contact").scrollIntoView();
      }
   }

   if (!$.fn.magnificPopup) return;

   $(".item-wrap a").magnificPopup({
      type: "inline",
      fixedContentPos: false,
      removalDelay: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300,
      showCloseBtn: false,
      mainClass: "mfp-fade",
      callbacks: {
         open: function () {
            this.content.find("details").prop("open", false);
         }
      }
   });

   $(document).on("click", ".popup-modal-dismiss", function (event) {
      event.preventDefault();
      $.magnificPopup.close();
   });
})(jQuery);
