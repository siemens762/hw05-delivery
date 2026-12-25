# hw05-delivery
PS C:\Users\Siemens\Desktop\hw05-delivery> node -v
v26.15.0
PS C:\Users\Siemens\Desktop\hw05-delivery> git -v
git version 2.56.1.windows.2
PS C:\Users\Siemens\Desktop\hw05-delivery> node delivery.js
შეკვეთა 6 ლარი, მანძილი 6 კმ მიტანის საფასურია 6 ლარი.
PS C:\Users\Siemens\Desktop\hw05-delivery> 

შეცდომა

TypeError: Assignment to constant variable.

deliveryFee გამოცხადებული იყო const-ით, ხოლო უფასო მიტანისას if ბლოკი მას 0-ს ანიჭებდა. const ცვლადის შეცვლა არ შეიძლება, ამიტომ გავასწორე let-ით.
