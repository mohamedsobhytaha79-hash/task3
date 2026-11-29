const students = [];

const sName = document.getElementById("sName");
const g1 = document.getElementById("g1");
const g2 = document.getElementById("g2");
const g3 = document.getElementById("g3");
const attendanceInput = document.getElementById("attendance");
const saveBtn = document.getElementById("saveBtn");
const graceActionBtn = document.getElementById("graceActionBtn");
const tableBody = document.getElementById("tableBody");
const msgAlert = document.getElementById("msgAlert");
const graceResult = document.getElementById("graceResult");

function showAlert(text) {
    msgAlert.textContent = text;
    msgAlert.classList.remove("d-none");
}

function hideAlert() {
    msgAlert.textContent = "";
    msgAlert.classList.add("d-none");
}

// زرار حفظ وتسجيل الطالب
saveBtn.addEventListener("click", () => {
    hideAlert();

    const nameVal = sName.value.trim();
    const val1 = Number(g1.value);
    const val2 = Number(g2.value);
    const val3 = Number(g3.value);
    const attVal = Number(attendanceInput.value);

    if (!nameVal || g1.value === "" || g2.value === "" || g3.value === "" || attendanceInput.value === "") {
        showAlert("برجاء ملء جميع الحقول بما فيها نسبة الحضور.");
        return;
    }

    if (val1 < 0 || val1 > 100 || val2 < 0 || val2 > 100 || val3 < 0 || val3 > 100 || attVal < 0 || attVal > 100) {
        showAlert("الدرجات ونسبة الحضور يجب أن تكون بين 0 و 100.");
        return;
    }

    const average = (val1 + val2 + val3) / 3;

    students.push({
        name: nameVal,
        g1: val1,
        g2: val2,
        g3: val3,
        attendance: attVal,
        avg: average
    });

    updateTable();

    // تفريغ الخانات بعد الحفظ
    sName.value = "";
    g1.value = "";
    g2.value = "";
    g3.value = "";
    attendanceInput.value = "";
});

// تحديث جدول الطلاب
function updateTable() {
    if (students.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-secondary py-4">لا توجد بيانات مسجلة حتى الآن</td></tr>`;
        return;
    }

    let html = "";
    students.forEach(st => {
        html += `
            <tr>
                <td class="fw-bold text-white">${st.name}</td>
                <td>${st.g1}</td>
                <td>${st.g2}</td>
                <td>${st.g3}</td>
                <td>${st.attendance}%</td>
                <td><span class="badge bg-info text-dark fw-bold">${st.avg.toFixed(2)}</span></td>
            </tr>
        `;
    });
    tableBody.innerHTML = html;
}

// زرار تفعيل لجنة الرأفة
graceActionBtn.addEventListener("click", () => {
    if (students.length === 0) {
        graceResult.innerHTML = `<p class="text-warning m-0 text-center">لا توجد بيانات طلاب لفحصها حالياً.</p>`;
        return;
    }

    // فلترة الطلاب اللي متوسطهم من 40 لأقل من 50
    const struggling = students.filter(st => st.avg >= 40 && st.avg < 50);

    if (struggling.length === 0) {
        graceResult.innerHTML = `<p class="text-info m-0 text-center">لا توجد حالات تستحق الرأفة (الكل ناجح أو راسب بعيد).</p>`;
        return;
    }

    let report = `<ul class="list-unstyled mb-0">`;
    struggling.forEach(st => {
        const newAvg = st.avg + 5;
        const status = newAvg >= 50 ? "نجح بعد الرأفة 🎉" : "ما زال بحاجة لدرجات إضافية ❌";
        report += `
            <li class="mb-2 border-bottom border-secondary pb-2 text-light">
                <strong>${st.name}</strong> - المتوسط القديم: <span class="text-warning">${st.avg.toFixed(2)}</span> | بعد الرأفة (+5): <span class="text-success fw-bold">${newAvg.toFixed(2)}</span> (${status})
            </li>
        `;
    });
    report += `</ul>`;

    graceResult.innerHTML = report;
});