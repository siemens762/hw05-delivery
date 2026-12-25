// delivery.js - ითვლის მიტანის საფასურს და ბეჭდავს შედეგს ერთი წინადადებით
//Rules: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის
// სხვა შემთხვევაში საფასურია 3 ლარს პლიუს 0.5 ლარი ყოველ ილომეტრზე

//data 
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

//calculation
const baseFee = 3;
const feePerKm = 0.5;
let deliveryFee = baseFee + feePerKm * distanceKm;

//decision
const isFree = isMember || orderTotal >= 50;

if (isFree) {
    deliveryFee = 0;
}

let message;
if (isFree) {
    message = "მიტანა უფასოა"
} else {
    message = `მიტანის საფასურია ${deliveryFee} ლარი`;
}

// result
console.log(`შეკვეთა ${deliveryFee} ლარი, მანძილი ${distanceKm} კმ ${message}.`);