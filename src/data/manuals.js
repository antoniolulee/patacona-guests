const checkOutTime = '11:00';

const apartments = [
  {
    door: '1',
    checkInFrom: '16:00',
    checkInUntil: '20:00',
    welcome: 'You’ll be welcomed in person by me or someone I’ve arranged to meet you. We’ll show you around the apartment and answer any questions.',
    earlyLuggage: 'If another guest is checking out that day, we can take your luggage so you can explore. We’ll message you through Airbnb when the apartment is ready.',
    lateCheckIn: 'The supplement is <strong>€20 from 20:00 until midnight</strong> and <strong>€40 from midnight (00:00)</strong>.',
    coffeeMachine: 'espresso machine',
    beachTowels: 'If you need beach towels, just ask me through Airbnb before or during your stay. The minimarket in the building also sells them.',
    poolOpening: 'The pool season starts in the second half of July and ends in the second half of September.',
    poolEntry: 'Each guest needs a wristband to enter. We’ll provide the wristbands so pool staff can manage access and capacity.',
    poolReturn: 'The replacement fee is €30 per lost wristband.',
    quietHours: '22:00–09:00',
    noiseAdvice: 'Please also keep noise down during the afternoon siesta.',
    securityAdvice: ' You can also let the building’s security guards know. They’re on duty 24/7.',
    damageAdvice: 'Damage may be charged at the value of the damage.',
    longStayAdvice: '',
    lockoutAdvice: '',
    checkOutKeys: 'in the key basket we point out at check-in',
  },
  {
    door: '9',
    checkInFrom: '15:00',
    welcome: 'Welcome to Patacona 9. I’ll confirm your arrival arrangements through Airbnb.',
    earlyLuggage: 'If the apartment is still being prepared, ask whether I can hold your luggage while you explore.',
    lateCheckIn: 'The supplement is <strong>€20 from 20:00 to 23:00</strong> and <strong>€30 from 23:00 to 09:00</strong>, payable at check-in.',
    coffeeMachine: 'Nespresso coffee machine',
    beachTowels: 'Bring your own beach towels or buy them locally.',
    poolOpening: 'Message me through Airbnb to check whether the complex pool is open during your stay.',
    poolEntry: 'If wristbands are in use, each guest needs one to enter. I’ll confirm how to collect them.',
    poolReturn: '',
    quietHours: '23:00–09:00',
    noiseAdvice: '',
    securityAdvice: '',
    damageAdvice: 'Damage and any extra cleaning may be charged under the reservation terms.',
    longStayAdvice: ' The suggested thermostat settings are 27°C for cooling and 20°C for heating.',
    lockoutAdvice: 'If I have to come out, the charge is €20 up to 20:00, €30 after 20:00 and €50 after 23:00. If a key left in the inside lock makes a locksmith necessary, the locksmith’s fee applies.',
    checkOutKeys: 'on the living-room table',
  },
];

function checkIn({ welcome, checkInFrom, earlyLuggage, lateCheckIn }) {
  return `
    <p>${welcome} Check-in normally starts at <strong>${checkInFrom}</strong>.</p>
    <p>If your taxi driver has trouble finding Avenida Mare Nostrum, 7, show them <a href="https://www.google.com/maps/place/Tres14/@39.491679,-0.3278348,17z/data=!3m1!4b1!4m6!3m5!1s0xd6047270bd1709f:0x8d278b3416c1b8b1!8m2!3d39.4916749!4d-0.3252599!16s%2Fg%2F11jph2gj23">Tres14 restaurant on Google Maps</a> as a landmark. For airport or railway station directions, see <a href="@/transporte/">getting here and around</a>.</p>
    <p>If you’d like me to arrange an airport pickup, message me on Airbnb at least 24 hours before you arrive so I can confirm the fare and availability.</p>
    <ol>
      <li><strong>Send me your expected arrival time</strong> through Airbnb.</li>
      <li><strong>Follow the access instructions for your reservation.</strong> I’ll confirm the block, staircase and floor through Airbnb.</li>
      <li><strong>If you can’t get in,</strong> message me through Airbnb. Use the contact details in your reservation for urgent access issues. Please don’t ring the neighbours’ doorbells.</li>
    </ol>
    <h3>Arriving before ${checkInFrom}</h3>
    <p>Ask me through Airbnb about early check-in. If the apartment is available, we can agree on an earlier time. ${earlyLuggage}</p>
    <p><strong>Never leave a key in the lock on the inside of the door.</strong> Take it with you before you close the door. If a key in the inside lock makes a locksmith necessary, the locksmith’s fee applies.</p>
    <h3>Arriving after 20:00</h3>
    <p>Agree on your arrival with me in advance through Airbnb. ${lateCheckIn}</p>`;
}

function essentials({ coffeeMachine, beachTowels }) {
  return `
    <p>The apartment has high-speed fibre-optic Wi-Fi.</p>
    <p>Ask through your Airbnb reservation for the Wi-Fi network and password.</p>
    <ul>
      <li><strong>Kitchen.</strong> Oven, ceramic hob, microwave, fridge-freezer, washing machine, ${coffeeMachine}, kettle, toaster, cookware and tableware. You’ll find some basics such as salt and sugar.</li>
      <li><strong>Living room and terrace.</strong> Flat-screen smart TV, sofa and a dining table with chairs. The terrace also has a table and chairs.</li>
      <li><strong>Bathroom.</strong> Hairdryer, shower gel, shampoo and hand soap.</li>
      <li><strong>Linen and towels.</strong> Bed linen, bath towels and hand towels are provided. ${beachTowels}</li>
      <li><strong>Groceries.</strong> There’s a minimarket in the complex. See the <a href="@/preguntas-frecuentes/">guest FAQs</a> for nearby supermarkets and other essentials.</li>
    </ul>`;
}

function pool({ poolOpening, poolEntry, poolReturn }) {
  return `
    <p>${poolOpening}</p>
    <p>${poolEntry}</p>
    <p>Please return any wristbands you receive at check-out.${poolReturn ? ' ' + poolReturn : ''}</p>`;
}

function houseRules({ quietHours, noiseAdvice, securityAdvice, damageAdvice, longStayAdvice, lockoutAdvice }) {
  return `
    <ul>
      <li><strong>No parties or events.</strong> Please respect our neighbours throughout your stay.</li>
      <li><strong>Quiet hours are ${quietHours}.</strong> Keep voices and music low and avoid loud activities.${noiseAdvice ? ' ' + noiseAdvice : ''}</li>
      <li><strong>If you’re disturbed by noise or inappropriate behaviour,</strong> message me through Airbnb.${securityAdvice}</li>
      <li><strong>Registered guests only.</strong> The apartment is for families, couples and professionals. Group bookings by friends are prohibited. The number of guests must match the reservation. Extra-guest charges follow the terms shown on Airbnb.</li>
      <li><strong>Smoking and pets are prohibited inside the apartment.</strong> Store bicycles outside the building.</li>
      <li><strong>Every time you go out,</strong> switch off the lights, air conditioning or heating and any appliances you’ve been using. Remove the key from the inside lock before you close the door. Lock the door and take the keys with you.</li>
      <li><strong>Take care of the apartment and its equipment.</strong> ${damageAdvice} Replacing a lost apartment key costs <strong>€50</strong>.</li>
      <li><strong>For stays longer than 28 days,</strong> water and electricity are included up to <strong>€150 per month</strong>. Guests cover any amount above that limit.${longStayAdvice}</li>
      ${lockoutAdvice ? `<li><strong>If you’re locked out,</strong> message me through Airbnb. ${lockoutAdvice}</li>` : ''}
    </ul>`;
}

function checkOut({ checkOutKeys }) {
  return `
    <p>Please leave by <strong>${checkOutTime}</strong> unless we’ve agreed on a different time.</p>
    <p>If your flight leaves later, you can leave your bags at a luggage storage location and keep exploring València until it’s time to head to the airport. Find a location and check its opening hours and prices on <a href="https://radicalstorage.com/en/storage-list/valencia">Radical Storage</a>.</p>
    <ol>
      <li>Leave the apartment reasonably clean and tidy. Clear food scraps from the kitchen and take your rubbish and recycling to the nearby bins.</li>
      <li>Turn off the lights, air conditioning or heating and any appliances you’ve been using.</li>
      <li>Leave the keys <strong>${checkOutKeys}</strong>. Close the door securely on your way out.</li>
    </ol>`;
}

export const manuals = apartments.map(apartment => ({
  door: apartment.door,
  checkIn: apartment.checkInUntil ? `${apartment.checkInFrom}–${apartment.checkInUntil}` : `From ${apartment.checkInFrom}`,
  checkOut: `By ${checkOutTime}`,
  sections: [
    { id: 'check-in', title: 'Check-in', html: checkIn(apartment) },
    { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: essentials(apartment) },
    { id: 'swimming-pool', title: 'Swimming pool', html: pool(apartment) },
    { id: 'house-rules', title: 'House rules', html: houseRules(apartment) },
    { id: 'check-out', title: 'Check-out', html: checkOut(apartment) },
  ],
}));
