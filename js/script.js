// External JavaScript file for Resume & Bio-data Website (uses jQuery)

$(document).ready(function () {
  // 1. Simple jQuery fade-in effect for the main content on page load
  $("main").hide().fadeIn(500);

  // 2. Toggle navigation menu on mobile screens
  $(".menu-toggle").on("click", function () {
    $(".nav-links").slideToggle(250);
  });

  // 3. Toggle extra details panel (Home, About, Projects pages)
  $(".toggle-btn").on("click", function () {
    var targetId = $(this).data("target");
    var showLabel = $(this).data("show-text") || "Show Details";
    var hideLabel = $(this).data("hide-text") || "Hide Details";
    var $panel = $("#" + targetId);
    var $button = $(this);

    $panel.slideToggle(250, function () {
      if ($panel.is(":visible")) {
        $button.text(hideLabel);
      } else {
        $button.text(showLabel);
      }
    });
  });

  // Clear error messages when the Clear button resets the contact form
  $("#contactForm").on("reset", function () {
    $(".error-msg").text("");
    $("input, textarea").removeClass("invalid");
    $("#contactSuccess").hide();
  });

  // 4. Client-side validation for Contact Form (contact.html)
  $("#contactForm").on("submit", function (event) {
    event.preventDefault(); // Prevent page reload because there is no backend

    var name = $.trim($("#contactName").val());
    var email = $.trim($("#contactEmail").val());
    var subject = $.trim($("#contactSubject").val());
    var message = $.trim($("#contactMessage").val());
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var isValid = true;

    // Clear previous errors and success banner
    $(".error-msg").text("");
    $("input, textarea").removeClass("invalid");
    $("#contactSuccess").hide();

    // Validate name
    if (name.length < 2) {
      $("#nameError").text("Please enter your name (at least 2 characters).");
      $("#contactName").addClass("invalid");
      isValid = false;
    }

    // Validate email
    if (!emailPattern.test(email)) {
      $("#emailError").text("Please enter a valid email address.");
      $("#contactEmail").addClass("invalid");
      isValid = false;
    }

    // Validate subject
    if (subject.length < 3) {
      $("#subjectError").text("Please enter a subject (at least 3 characters).");
      $("#contactSubject").addClass("invalid");
      isValid = false;
    }

    // Validate message
    if (message.length < 10) {
      $("#messageError").text("Please enter a message (at least 10 characters).");
      $("#contactMessage").addClass("invalid");
      isValid = false;
    }

    // If all fields are valid, show a friendly confirmation message
    if (isValid) {
      this.reset();
      $("#contactSuccess")
        .html(
          "<strong>Thank you, " +
            $("<div>").text(name).html() +
            "!</strong> Your message passed validation. (Note: this static site does not send emails without a backend.)"
        )
        .fadeIn(400);
    }
  });
});
