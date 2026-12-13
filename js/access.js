const answer = prompt('რამდენი წლის ხარ?');
const age = Number(answer);
console.log(`შეყვანილი: ${answer} ---> ${age}`);

const price = age < 18 ? 6 : 10;

let message = '';

if (!age || age < 0 || age > 120) {
    message = 'ასაკი არასწორია — ჩაწერე რიცხვი, მაგალითად 15';
} else if (age >= 16) {
    message = `შესვლა ნებადართულია. ბილეთი: ${price} ლარი`;
} else if (age >= 12) {
    if (confirm('12–15 წლის მაყურებელი მშობელთან ერთად შედის. მშობელი შენთანაა?')) {
        message = `შესვლა მშობელთან ერთად. ბილეთი: ${price} ლარი`;
    } else {
        message = 'შესვლა მხოლოდ მშობელთან ერთად შეიძლება';
    }
} else {
    message = 'ფილმი 16+ კატეგორიისაა — შესვლა აკრძალულია';
}

console.log(message);
alert(message);