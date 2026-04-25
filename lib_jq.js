

$(document).ready(function () {

  /* ============================================
     1. HEADER
     ============================================ */
  $("header.site-header").html("<h1>My Personal Website</h1>");


  /* ============================================
     2. FOOTER
     ============================================ */
  $("footer.site-footer").html(
    "<p>Last updated: 13/04/2026. &nbsp; Author: Soufiane Achouch</p>" +
    "<p>The HTML code of this page is validated by " +
    "<a href='https://validator.w3.org/'>HTML W3C Validator</a>.</p>" +
    "<p>The CSS code is validated by " +
    "<a href='https://jigsaw.w3.org/css-validator/'>CSS W3C Validator</a>.</p>"
  );


  /* ============================================
     3. DYNAMIC NAV MENU
     ============================================ */
  var navLinks = [
    { href: "index.html",    label: "Home"     },
    { href: "cv.html",       label: "CV"       },
    { href: "horario.html",  label: "Schedule" },
    { href: "contacto.html", label: "Contact"  }
  ];

  /* Get just the filename e.g. "horario.html" */
  var fullPath    = window.location.pathname;
  var currentPage = fullPath.substring(fullPath.lastIndexOf("/") + 1);
  /* Fallback: if empty (root), treat as index */
  if (currentPage === "" || currentPage === "/") currentPage = "index.html";

  var $navUl = $("ul.navbar-nav");
  $navUl.empty();

  $.each(navLinks, function(i, link) {
    var $li = $("<li>").addClass("nav-item");
    if (link.href === currentPage) {
      $li.append(
        $("<span>").addClass("nav-link active-page").text(link.label)
      );
    } else {
      $li.append(
        $("<a>").addClass("nav-link").attr("href", link.href).text(link.label)
      );
    }
    $navUl.append($li);
  });


  /* ============================================
     4. SCHEDULE TABLE (horario.html only)
     buildScheduleTable() is defined in lib.js
     ============================================ */
  if ($("#schedule-container").length) {

    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    var timeSlots = [
      "09:00", "10:00", "11:00", "12:00",
      "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
    ];

    var courses = [
      {
        name: "Data Structures & Algorithms", type: "(PL)",
        room: "Lab. 10 ESTIG - TB",
        days: [1], startRow: 1, rowSpan: 3, colorClass: "cu-eda"
      },
      {
        name: "Web & Mobile Technologies", type: "(PL)",
        room: "Lab. 12 ESTIG - TB",
        days: [4], startRow: 1, rowSpan: 3, colorClass: "cu-twam"
      },
      {
        name: "Data Structures & Algorithms", type: "(TP)",
        room: "Lab. 10 ESTIG - TA",
        days: [0], startRow: 5, rowSpan: 3, colorClass: "cu-eda"
      },
      {
        name: "Computer Networks II", type: "(TP)",
        room: "Lab. 11 ESTIG - TA",
        days: [1], startRow: 5, rowSpan: 3, colorClass: "cu-rc"
      },
      {
        name: "Web & Mobile Technologies", type: "(TP)",
        room: "Lab. 10 ESTIG - TA",
        days: [2], startRow: 5, rowSpan: 3, colorClass: "cu-twam"
      },
      {
        name: "Software Engineering", type: "(TP)",
        room: "Lab. 12 ESTIG - TA",
        days: [3], startRow: 5, rowSpan: 3, colorClass: "cu-es"
      },
      {
        name: "Human-Computer Interaction", type: "(TP)",
        room: "Lab. 8 ESTIG - TA",
        days: [4], startRow: 5, rowSpan: 3, colorClass: "cu-ipc"
      }
    ];

    buildScheduleTable("schedule-container", days, timeSlots, courses);
  }


  /* ============================================
     5. CV SHOW / HIDE TOGGLE (cv.html only)
     ============================================ */
  $(".cv-toggle-btn").on("click", function() {
    var $btn  = $(this);
    var $body = $btn.closest(".cv-card").find(".cv-card-body");
    var $icon = $btn.find("i");

    if ($body.is(":visible")) {
      $body.css("visibility", "hidden").slideUp(200);
      $icon.removeClass("bi-eye-slash").addClass("bi-eye");
      $btn.attr("title", "Show section");
    } else {
      $body.slideDown(200, function() {
        $(this).css("visibility", "visible");
      });
      $icon.removeClass("bi-eye").addClass("bi-eye-slash");
      $btn.attr("title", "Hide section");
    }
  });


  /* ============================================
     6. CONTACT FORM VALIDATION (contacto.html only)
     Messages written below the submit button
     ============================================ */
  $("#contact-form").on("submit", function(e) {
    e.preventDefault();

    var errors    = [];
    var $messages = $("#form-messages");
    $messages.empty();

    /* Name */
    var nameVal = $.trim($("#nome").val());
    var words   = nameVal.split(/\s+/).filter(function(w) { return w.length > 0; });

    if (words.length < 2) {
      errors.push("⚠ Full name: please enter your first <strong>and</strong> last name.");
      $("#nome").addClass("is-invalid").removeClass("is-valid");
    } else if (!words.every(function(w) { return /^[A-Za-zÀ-ÿ]{2,}$/.test(w); })) {
      errors.push("⚠ Full name: each word must have at least 2 letters (no numbers or symbols).");
      $("#nome").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#nome").addClass("is-valid").removeClass("is-invalid");
    }

    /* Email */
    var emailVal = $.trim($("#email").val());
    if (emailVal === "") {
      errors.push("⚠ Email: this field is required.");
      $("#email").addClass("is-invalid").removeClass("is-valid");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errors.push("⚠ Email: please enter a valid email address.");
      $("#email").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#email").addClass("is-valid").removeClass("is-invalid");
    }

    /* Contact type */
    if ($("#tipo").val() === "") {
      errors.push("⚠ Contact type: please select an option.");
      $("#tipo").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#tipo").addClass("is-valid").removeClass("is-invalid");
    }

    /* Output messages below the submit button */
    if (errors.length > 0) {
      var $alert = $("<div>").addClass("alert alert-danger mt-2").attr("role", "alert");
      errors.forEach(function(msg) {
        $alert.append($("<p>").addClass("mb-1").html(msg));
      });
      $messages.append($alert);
    } else {
      $messages.append(
        $("<div>").addClass("alert alert-success mt-2").attr("role", "alert")
          .text("✔ Message sent successfully. Thank you, " + words[0] + "!")
      );
    }
  });

  /* Live name field feedback */
  $("#nome").on("blur", function() {
    var val   = $.trim($(this).val());
    var words = val.split(/\s+/).filter(function(w) { return w.length > 0; });
    if (val === "") return;
    if (words.length >= 2 && words.every(function(w) { return /^[A-Za-zÀ-ÿ]{2,}$/.test(w); })) {
      $(this).addClass("is-valid").removeClass("is-invalid");
    } else {
      $(this).addClass("is-invalid").removeClass("is-valid");
    }
  });

});
