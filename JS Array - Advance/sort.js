const numbers = [6, 1, 8, 2, 3, 5];
console.log(numbers);
numbers.sort();
console.log(numbers);

const friends = [ 'sakib', 'nakib', 'akib', 'rakib', 'hakib'];
friends.sort();
console.log(friends);

const ages = [1, 5, 100, 15, 8, 2, 28];
console.log(ages);
ages.sort();
console.log(ages);

// sorted in Ascending order


/*
ages.sort(function(a, b) { return a - b; }):
এটি sort() ফাংশনের ভিতরে একটি callback function পাঠায়, যেটি দুইটি উপাদান (element) a এবং b গ্রহণ করে।

🔹 return a - b; অর্থ কী?
যদি a - b < 0 হয় → a আগে আসবে

যদি a - b > 0 হয় → b আগে আসবে

যদি a - b = 0 হয় → অবস্থান একই থাকবে

➤ এটা কাজ করে সংখ্যাগুলিকে ascending order (ছোট থেকে বড়) এ সাজাতে।

*/
const sortedAges = ages.sort(function(a, b) { return a - b });  
console.log(sortedAges);

// sorted in descending order
const sortedAgesDescending = ages.sort(function(a, b) { return b - a});
console.log(sortedAgesDescending);
