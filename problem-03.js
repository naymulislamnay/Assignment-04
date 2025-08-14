// ফুটবল খেলার মাঠে শুধু গোল নয়, ফাউল, হলুদ কার্ড, লাল কার্ডও খুব গুরুত্বপূর্ণ!
// দুইটি দল খেলেছে—তারা কে কত ফাউল করেছে, কয়টা হলুদ কার্ড ও লাল কার্ড পেয়েছে তা দেখে বিচারক ঠিক করবে কে বেশি ফেয়ার প্লে করেছে। তোমার কাজ হচ্ছে একটি ফাংশন বানানো, যার নাম হবে bestTeam(). এই ফাংশনটি দুইটি দলের খেলার রিপোর্ট (object আকারে) ইনপুট হিসেবে নেবে আর রিটার্ন করবে সেই দলের নাম যে সবচেয়ে কম নিয়ম ভেঙেছে অর্থাৎ বেশি ফেয়ার ছিল।
// 👉 যেই দলের  foul + redCard + yellowCard এর পরিমান  কম → সেই দল বেশি ফেয়ার

// 📥 Input:
// ফাংশনটি ২টা object ইনপুট নেবে। প্রতিটা object-এ নিচের ৪টি property থাকবে:
// name: দলের নাম (string)
// foul: কতবার ফাউল হয়েছে (number)
// cardY: হলুদ কার্ড সংখ্যা (number)
// cardR: লাল কার্ড সংখ্যা (number)

// 🚀 Output:
// যেই দলের (foul + cardY + cardR ) কম → সে দলের name property এর ভ্যালু  return করবে
// দুই দলের (foul + cardY + cardR ) সমান হলে → return করবে "Tie"

// Note: তোমাকে অবশ্যই output টা রিটার্ন করতে হবে।  console.log করলে কোন মার্ক পাবেনা

// 🚩Challenge:  যদি ইনপুট গুলো  Object না হয়  তাহলে  "Invalid"  স্ট্রিং  রিটার্ন করবে। 

function bestTeam(player1, player2) {
    // You have to write your code here

    let team1Result = player1.foul + player1.cardY + player1.cardR;
    let team2Result = player2.foul + player2.cardY + player2.cardR;

    if (team1Result < team2Result) {
        return player1.name;
    }

    else if (team1Result > team2Result) {
        return player2.name;
    }

    else if (team1Result === team2Result) {
        return "Tie";
    }

    else {
        return "Invalid";
    }

}

console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France"))
