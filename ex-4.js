// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];

// Start coding here

let displayName = (restaurants) => {
  let newRestaurants = [];
  for (let i = 0; i < restaurants.length; i++) {
    let modifiedName = `Restaurant name: ${restaurants[i]}`;
    newRestaurants.push(modifiedName);
  }
  return newRestaurants;
};

console.log(displayName(restaurants));
