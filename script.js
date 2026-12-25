/* 
    Student Name: Zaki Atef Abu Zarqa
    University ID: 1320233109
    Course: Web Development 1 - Week 8: JS Basics Assignment
*/

// 1. Variables & Data Types
const studentName = "زكي عاطف أبو زرقة";
const studentID = 1320233109;
const isEnrolled = true;

// 2. Objects & Arrays
const studentScores = [
    { course: "برمجة وتطوير الويب 1", score: 95 },
    { course: "أساسيات البرمجة", score: 88 },
    { course: "الأنظمة المدمجة", score: 92 },
    { course: "هيكلة البيانات", score: 85 }
];

// 3. Functions & Conditionals
function calculateGrade(score) {
    if (score >= 90) return "ممتاز (A)";
    else if (score >= 80) return "جيد جداً (B)";
    else if (score >= 70) return "جيد (C)";
    else if (score >= 60) return "مقبول (D)";
    else return "راسب (F)";
}

// 4. Array Processing Methods (map, filter, reduce)
function processStudentData() {
    // حساب مجموع ووسطي الدرجات باستخدام reduce
    const totalScore = studentScores.reduce((sum, item) => sum + item.score, 0);
    const averageScore = totalScore / studentScores.length;

    // استخراج المساقات المتميزة (+90) باستخدام filter
    const topCourses = studentScores.filter(item => item.score >= 90);

    // تحويل المصفوفة لإضافة التقدير الحرفي باستخدام map
    const detailedScores = studentScores.map(item => {
        return {
            course: item.course,
            score: item.score,
            grade: calculateGrade(item.score)
        };
    });

    return {
        totalScore,
        averageScore,
        topCourses,
        detailedScores
    };
}

// 5. Console Logging & Debugging
console.log(`=== تقرير الطالب: ${studentName} (${studentID}) ===`);
console.table(studentScores);

const results = processStudentData();
console.log("معدل الطالب العام:", results.averageScore.toFixed(2));
console.log("التقدير العام:", calculateGrade(results.averageScore));
console.log("المساقات المتميزة (90+):", results.topCourses);

// 6. DOM Integration Function
function runAnalysis() {
    const results = processStudentData();
    const outputDiv = document.getElementById("output");

    let textOutput = `=== تقرير الطالب: ${studentName} (ID: ${studentID}) ===\n\n`;
    textOutput += `المعدل العام: ${results.averageScore.toFixed(2)}% - التقدير: ${calculateGrade(results.averageScore)}\n\n`;
    textOutput += `تفاصيل المساقات:\n`;

    results.detailedScores.forEach((item, index) => {
        textOutput += `${index + 1}. ${item.course}: ${item.score}% [${item.grade}]\n`;
    });

    outputDiv.innerText = textOutput;
}