


const formSubmit = document.querySelector(".time-you-born")
const dayInput = document.querySelector(".day-input")



let numRegecs = /^[1-9]\d*$/;
dayInput.addEventListener("blur", () => {
    const day = dayInput.value
    const daySpan = document.querySelector(".day-span")

    if (day < 1 || day > 31 || !numRegecs.test(dayInput.value)) {
        dayInput.classList.add("shake-inputs")
        daySpan.classList.remove("hide")
    } else {
        dayInput.classList.remove("shake-inputs")
        daySpan.classList.add("hide")
    }
})

const monthInput = document.querySelector(".month-input")

monthInput.addEventListener("blur", () => {
    const month = monthInput.value
    const monthSPan = document.querySelector(".month-span")

    if (month < 1 || month > 12 || !numRegecs.test(month)) {
        monthInput.classList.add("shake-inputs")
        monthSPan.classList.remove("hide")
    } else {
        monthInput.classList.remove("shake-inputs")
        monthSPan.classList.add("hide")
    }
})


const yearInput = document.querySelector(".year-input")

yearInput.addEventListener("blur", () => {
    const year = yearInput.value
    const yearSpan = document.querySelector(".year-span")

    if (year < 1 || year > 2026 || !numRegecs.test(year)) {
        yearInput.classList.add("shake-inputs")
        yearSpan.classList.remove("hide")
    } else {
        yearInput.classList.remove("shake-inputs")
        yearSpan.classList.add("hide")
    }
})



formSubmit.addEventListener("submit", (e) => {
    e.preventDefault()

    const formSubmit = document.querySelector(".time-you-born")
    const dayInput = document.querySelector(".day-input")
    let numRegecs = /^[1-9]\d*$/;

    const day = dayInput.value
    const daySpan = document.querySelector(".day-span")

    if (day < 1 || day > 31 || !numRegecs.test(dayInput.value)) {
        dayInput.classList.add("shake-inputs")
        daySpan.classList.remove("hide")
        return ;
    } else {
        dayInput.classList.remove("shake-inputs")
        daySpan.classList.add("hide")
    }
    updateDayValidation()

    const monthInput = document.querySelector(".month-input")

    const month = monthInput.value
    const monthSPan = document.querySelector(".month-span")

    if (month < 1 || month > 12 || !numRegecs.test(month)) {
        monthInput.classList.add("shake-inputs")
        monthSPan.classList.remove("hide")
        return ;
    } else {
        monthInput.classList.remove("shake-inputs")
        monthSPan.classList.add("hide")
    }


    const yearInput = document.querySelector(".year-input")

    const year = yearInput.value
    const yearSpan = document.querySelector(".year-span")

    if (year < 1 || year > 2026 || !numRegecs.test(year)) {
        yearInput.classList.add("shake-inputs")
        yearSpan.classList.remove("hide")
        return ;
    } else {
        yearInput.classList.remove("shake-inputs")
        yearSpan.classList.add("hide")
    }
    if(daySpan.classList.contains("hide") && monthSPan.classList.contains("hide") && yearSpan.classList.contains("hide")){
        calculateAge(day, month, year)
    } else {
        return ;
    }
})

const date = new Date()

function updateDayValidation() {
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    const daySpan = document.querySelector(".day-span");

    let maxDay = 31;
    if (!isNaN(month) && !isNaN(year)) {
        maxDay = new Date(year, month, 0).getDate(); // month: 1–12
    }

    if (day < 1 || day > maxDay || !numRegecs.test(dayInput.value)) {
        dayInput.classList.add("shake-inputs");
        daySpan.classList.remove("hide");
    } else {
        dayInput.classList.remove("shake-inputs");
        daySpan.classList.add("hide");
    }
}

function calculateAge(day, month, year) {
    const today = new Date(); // hozirgi sana
    const birthDate = new Date(year, month - 1, day); // JSda month 0-based

    const textDay = document.querySelector(".text-day")
    const textMonth = document.querySelector(".text-month")
    const textYear = document.querySelector(".text-year")

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    // Agar tug‘ilgan oy/kuni hozirgi sanadan keyin bo‘lsa, qarz olish
    if (ageDays < 0) {
        ageMonths--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        ageDays += prevMonth.getDate();
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }
    textDay.textContent = ageDays
    textMonth.textContent = ageMonths
    textYear.textContent = ageYears

}

