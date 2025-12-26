"use strict";

const form = document.getElementById("calcAge");
const resultDay = document.querySelector(".result-day");
const resultMonth = document.querySelector(".result-month");
const resultYear = document.querySelector(".result-year");
const inputs = document.querySelectorAll(".input");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!form.checkValidity()) return;

  const day = Number(form.day.value);
  const month = Number(form.month.value);
  const year = Number(form.year.value);

  const birthDate = new Date(year, month - 1, day);
  const date = new Date();

  let days = date.getDate() - birthDate.getDate();
  let months = date.getMonth() - birthDate.getMonth();
  let years = date.getFullYear() - birthDate.getFullYear();

  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    alert("Please enter a valid date!");
  }

  // If Days < 0
  if (days < 0) {
    months--;
    const prevMonth = new Date(
      date.getFullYear(),
      date.getMonth(),
      0
    ).getDate();

    console.log(prevMonth);
    days += prevMonth;
  }

  // If Month < 0
  if (months < 0) {
    years--;
    months += 12;
  }

  resultDay.textContent = days;
  resultMonth.textContent = months;
  resultYear.textContent = years;

  inputs.forEach((input) => (input.value = ""));
  document.activeElement.blur();
});