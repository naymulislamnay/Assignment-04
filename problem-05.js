// তোমাকে  resultReport()  নামে একটা ফাংশন বানাতে হবে , যেটা একটি নাম্বারের Array ইনপুট হিসেবে নেবে (যেখানে একজন student এর  মার্কসগুলো থাকবে) এবং রিটার্ন করবে একটি object, যেখানে থাকবে ৩ টি প্রোপার্টি —
// finalScore :  পরীক্ষার গড় নম্বর  |  pass: মোট কয়টি বিষয় পাস করেছে  |  fail: কয়টি বিষয় ফেল করেছে
// মনে রাখতে হবেঃ
// 👉 প্রতিটি সাবজেক্টে পাশ মার্ক হলো  40
// 👉 finalScore কখনো দশমিক হবেনা। এটাকে rounded করে  পুর্ন সংখ্যায় রুপান্তর করতে হবে।

// 📥 Input: Function টি একটি array ইনপুট নেবে, যেটিতে থাকবে প্রতিটি পরীক্ষায় প্রাপ্ত number

// 🚀 Output: Output হবে একটি object , যার ভেতরে 3 টা প্রোপার্টি থাকবে।

// finalScore : শিক্ষার্থীর গড় নম্বর  ( rounded )
// pass: মোট কয়টি বিষয় পাস করেছে
// fail: আর কয়টি বিষয় ফেল করেছে

// ইনপুট  যদি Array না হয়  তাহলে   "Invalid" return করবে।  


function resultReport(marks) {
    // You have to write your code here

    let finalScore = 0;
    let pass = 0;
    let fail = 0;

    let totalScore = 0;

    if (!Array.isArray(marks)) {
        return "Invalid";
    }


    for (let i = 0; i < marks.length; i++) {

        totalScore += marks[i];

        if (typeof marks[i] !== "number") {
            return "Invalid";
        }

        else if (marks[i] < 40) {
            fail++;
        }

        else if (marks[i] >= 40) {
            pass++;
        }
    }

    if (totalScore === 0) {
        finalScore = 0;
        return { finalScore, pass, fail };
    }

    finalScore = Math.round(totalScore / marks.length);

    const finalResult = { finalScore, pass, fail };
    return finalResult;
}


console.log(resultReport([99, 87, 67, 12, 87]))