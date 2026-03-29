// Task 1: Create the Profile
let userProfile = [
  "Alekhya kotta", // User name
  30, // Age
  true, // Subscription status
  "St . Louis", // User’s location
  ["shopping", "walking"] // User’s hobbies
];
// Task 2: Access and Log Profile Details
console.log("User Name:", userProfile[0]);
console.log("Second Hobby:", userProfile[4][1]);
// Task 3: Modify the Profile
userProfile[1] = 31; // Update age
userProfile[4].push("hiking"); // Add a new hobby
// Task 4: Display the Updated Profile
console.log("Updated User Profile:", userProfile);