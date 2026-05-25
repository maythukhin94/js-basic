console.log("Grocery shopping budget");
let products = [
  { item: "Bread", price: 2.5 },

  { item: "Milk", price: 3.0 },
  { item: "Eggs", price: 2.0 },
  { item: "Cheese", price: 4.5 },
  { item: "Apples", price: 5.0 },
  { item: "Chicken", price: 8.0 },
  { item: "Rice", price: 3.5 },
  { item: "Butter", price: 2.75 },
  { item: "Juice", price: 3.25 },
];
let total = 0;
let discount = 0;
let afterDiscount = 0;
let tax = 0;
let finalCost = 0;
for (i = 0; i < 9; i++) {
  total += products[i].price;
  discount = total * 0.1;
  afterDiscount = total - discount;
  tax = afterDiscount * 0.07;
  finalCost = afterDiscount + tax;
}

console.log(
  `Total Cost: $${total} , Discount: $${discount} , Tax Cost: $${tax} , Final Cost: $${finalCost}`,
);
console.log("--------------------------------------------------------");

console.log("Restaurant Bill Calculator");
let products1 = [
  { item: "Burger", price: 8.5 },
  { item: "Fries", price: 3.25 },
  { item: "Soda", price: 2.0 },
  { item: "Dessert", price: 5.75 },
];
let totalBill = 0;
let servicCharges = 0;
let taxBill = 0;
let finalBill = 0;
let people = 4;
for (let r = 0; r < 3; r++) {
  totalBill += products1[r].price;
  servicCharges = totalBill * 0.1;
  afterServicCharges = totalBill - servicCharges;
  taxBill = afterServicCharges * 0.07;
  finalBill = afterServicCharges + taxBill;
  splitBill = totalBill / people;
}
console.log(
  `Total Bill: $${totalBill} , Servic Charge: $${servicCharges} , Tax : $${taxBill} , Split Bill for 4 people: $${splitBill}`,
);
console.log("--------------------------------------------------------");

console.log("Fuel Effciency and Trip Cost Calculator");
let trip = [
  {
    distance: 300,
    fuelEfficiency: 25,
    costPerGallon: 3.75,
  },
];

let fuelNeeded = 0;
let totalCost = 0;

for (let f = 0; f < trip.length; f++) {
  fuelNeeded = trip[f].distance / trip[f].fuelEfficiency;
  totalCost = fuelNeeded * trip[f].costPerGallon;

  console.log(
    `Fuel Needed:  ${fuelNeeded}gallons ,Total Trip Cost: ${totalCost}`,
  );
}
console.log("--------------------------------------------------------");

console.log("Home Renovation Cost Estimator");

let areas = [
  { name: "Living Room", size: 200, rate: 15 },
  { name: "Kitchen", size: 150, rate: 20 },
  { name: "Bathroom", size: 100, rate: 25 },
];

let totalA = 0;

for (let a = 0; a < areas.length; a++) {
  let cost = areas[a].size * areas[a].rate;
  areas[a].cost = cost; // store cost inside object
  totalA += cost;

  console.log(areas[a].name + " Cost: $" + cost);
}

console.log("Total Renovation Cost: $" + totalA);
console.log("--------------------------------------------------------");
