// তোমার কাজ হচ্ছে একটি ফাংশন তৈরি করা যার নাম হবে isSame()। এই ফাংশনটি দুটি অ্যারে ইনপুট হিসেবে নেবে, তারপর চেক করবে — এই দুইটি অ্যারে Same কিনা  যদি ২ টা  Array সেইম হয় তাহলে ফাংশন টি return করবে true ।  আর না হলে return করবে false ।
// ২ টা Array Same হবার শর্ত -
// 🚩Array ২ টির length সমান হতে হবে।
// 🚩Array ২ টির  প্রতিটি index এর value exactly  same হতে হবে।

// 📥 Input:
// ফাংশন টি দুইটি  Array ইনপুট হিসেবে নেবে।
// Array এর ভেতর যেকোন ধরনের primitive type data  থাকতে পারে।

// 🚀 Output:
// Function টি একটা boolean value return করবে।
// যদি দুইটি অ্যারে সেইম হয়  তাহলে ফাংশন return করবে true ।  আর  অন্যথায়  return করবে  false

// Note: তোমাকে অবশ্যই output টা রিটার্ন করতে হবে।  console.log করলে কোন মার্ক পাবেনা

// 🚩Challenge:
// যদি ইনপুট দুটি Array না হয়, তাহলে ফাংশন return করবে:"Invalid"

function isSame(arr1, arr2) {
    // You have to write your code here

    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    for (let i = 0; i < arr1.length; i++) {
        if (arr1.length !== arr2.length || arr1[i] !== arr2[i]) {
            return "false";
        }
    }

    return "true";

}

console.log(isSame([1, "4", 4], [1, 4, 4]))
