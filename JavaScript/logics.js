let str = "hello world";
let str_rev = " ";
for (let i = str.length - 1; i >= 0; i--) {
  str_rev += str[i];
}
// console.log(str_rev);
//in build methods

let a = str.split("").reverse().join("");
// console.log(a);

let b = [...str].reverse().join("");
// console.log(b);

let c = str.split("").reduce((rev, char) => char + rev, "");
// console.log(c);

//palindrome

function palindrome(input) {
  let convert = input.toString();
  let value = convert.split("").reverse().join("");
  if (value == input) {
    // console.log(input,"palindrome");
  }
  // else console.log(input,"not palindrom");
}
// palindrome(123218)
// palindrome("madam")

// largest number in array

let arr = [10, 23, 45, 98];

let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
// console.log(max);
// console.log(Math.max(...arr));

// with reduce

// console.log(arr.reduce((a, b) => (a > b ? a : b)));
//reverse array

let revarr = [];
for (let i = arr.length - 1; i >= 0; i--) {
  revarr.push(arr[i]);
}

// console.log(revarr);

//second largest

let first = arr[0];
let second = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > first) {
    second = first;
    first = arr[i];
  } else if (arr[i] > second && arr[i] !== first) {
    second = arr[i];
  }
}
// console.log(second);

//sorting and finding second largest

let sorting = arr.sort((a, b) => b - a);
// console.log(sorting[1]);

//remove first element

// let after_removal=[];
let arr1 = [10, 23, 45, 98];

for (let i = 0; i < arr1.length; i++) {
  arr1[i] = arr1[i + 1];
}
arr1.length = arr1.length - 1;
// console.log(arr1);
// remove last elemt

// console.log(arr1[arr1.length - 1]);

//sum of array
let sum = 0;
for (let i = 0; i < arr1.length; i++) {
  sum += arr[i];
}
// console.log(sum);
// console.log(arr1.reduce((a,b)=>a+b));

//factorial

function factorial(n) {
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  //   console.log(fact);
}
factorial(4);

//odd and even

function even_odd(n) {
  if (n % 2 == 0) {
    // console.log(n," is even number");
  }
  // else console.log(n," is odd number");
}
even_odd(4);

//prime number

// first char cap

let str2 = "hello world this is javascript";

let upper = str2
  .split(" ")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

// console.log(upper);

//longest substring
let longword = " ";
str2.split(" ").map((word) => {
  if (word.length > longword.length) {
    longword = word;
  }
});
// console.log(longword);

function LongestSubstr(str) {
  let long = " ";
  str.split(" ").map((word) => {
    if (word.length > long.length) {
      long = word;
    }
  });
  // console.log(long);
}
// LongestSubstr("hello world javascript")

// removing false values

let arr2 = [0, 1, false, 2, "", 3, null, undefined, NaN, 4];

let filterArr = arr2.filter(Boolean);
// console.log(filterArr);

//imperative

let filterArr1 = [];
for (let i = 0; i < arr2.length; i++) {
  if (arr2[i]) {
    filterArr1.push(arr2[i]);
  }
}
// console.log(filterArr1);

//counting vowels

let str3 = "hello";
let count = 0;
for (let i = 0; i < str3.length; i++) {
  if (["a", "e", "i", "o", "u"].includes(str3[i].toLowerCase())) {
    count++;
  }
}
// console.log(count);

//anagrams

let str4 = "hello";
let str5 = "ollhe";
let st1 = str4.split("").sort().join("");
let st2 = str5.split("").sort().join("");
// if (st1 === st2) console.log("matching");
// else console.log("not matching");

let arr3 = [2, 3, 5, 5, 7, 8, 3];

let duplicates = [];
for (let i = 0; i < arr3.length; i++) {
  for (let j = i + 1; j < arr3.length; j++) {
    if (arr3[i] == arr3[j] && !duplicates.includes(arr3[i])) {
      duplicates.push(arr3[i]);
    }
  }
}
// console.log(duplicates);

//non_repeating_char

function non_repeating_char(str) {
  let chars = str
    .split("")
    .find((ch) => str.indexOf(ch) == str.lastIndexOf(ch) || null);
  console.log(chars);
}
non_repeating_char("aablloo");
