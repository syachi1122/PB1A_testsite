/* ===============================
   アコーディオン FAQ
=============================== */
$(function () {
  $(".recruit-faq-question").on("click", function () {
    const answer = $(this).next(".recruit-faq-answer");
    answer.slideToggle(200);
  });
});
