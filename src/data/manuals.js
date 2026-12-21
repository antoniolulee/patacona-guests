const checkOutTime = '11:00';
const checkInFrom = '16:00';
const checkInUntil = '20:00';

const checkIn = `
    <p>You’ll be welcomed in person by me or someone I’ve arranged to meet you. We’ll show you around the apartment and answer any questions. Check-in normally starts at <strong>${checkInFrom}</strong>.</p>
    <p>If your taxi driver has trouble finding Avenida Mare Nostrum, 7, show them <a href="https://www.google.com/maps/place/Tres14/@39.491679,-0.3278348,17z/data=!3m1!4b1!4m6!3m5!1s0xd6047270bd1709f:0x8d278b3416c1b8b1!8m2!3d39.4916749!4d-0.3252599!16s%2Fg%2F11jph2gj23">Tres14 restaurant on Google Maps</a> as a landmark. For airport or railway station directions, see <a href="@/transporte/">getting here and around</a>.</p>
    <p>If you’d like me to arrange an airport pickup, message me on Airbnb at least 24 hours before you arrive so I can confirm the fare and availability.</p>
    <ol>
      <li><strong>Send me your expected arrival time</strong> through Airbnb.</li>
      <li><strong>Follow the access instructions for your reservation.</strong> Use the apartment directions above and follow the entry instructions sent through Airbnb.</li>
      <li><strong>If you can’t get in,</strong> message me through Airbnb. Use the contact details in your reservation for urgent access issues. Please don’t ring the neighbours’ doorbells.</li>
    </ol>
    <h3>Arriving before ${checkInFrom}</h3>
    <p>Ask me through Airbnb about early check-in. If the apartment is available, we can agree on an earlier time. If another guest is checking out that day, we can take your luggage so you can explore. We’ll message you through Airbnb when the apartment is ready.</p>
    <p><strong>Never leave a key in the lock on the inside of the door.</strong> Take it with you before you close the door. If a key in the inside lock makes a locksmith necessary, the locksmith’s fee applies.</p>
    <h3>Arriving after ${checkInUntil}</h3>
    <p>Agree on your arrival with me in advance through Airbnb. The supplement is <strong>€20 from ${checkInUntil} until midnight</strong> and <strong>€40 from midnight (00:00)</strong>.</p>`;

const essentials = `
    <p>The apartment has high-speed fibre-optic Wi-Fi.</p>
<p><strong>If the Wi-Fi isn’t working, try restarting the router.</strong> Unplug it from the power outlet, wait 30 seconds, then plug it back in. Give it a few minutes to reconnect before trying again. This usually fixes the problem. If the Wi-Fi still doesn’t work, message me through Airbnb.</p>    
    <ul>
      <li><strong>Kitchen.</strong> Oven, ceramic hob, microwave, fridge-freezer, washing machine, espresso machine, kettle, toaster, cookware and tableware. You’ll find some basics such as salt and sugar.</li>
      <li><strong>Living room and terrace.</strong> Flat-screen smart TV, sofa and a dining table with chairs. The terrace also has a table and chairs.</li>
      <li><strong>Bathroom.</strong> Hairdryer, shower gel, shampoo and hand soap.</li>
      <li><strong>Linen and towels.</strong> Bed linen, bath towels and hand towels are provided. If you need beach towels, just ask me through Airbnb before or during your stay. The minimarket in the building also sells them.</li>
      <li><strong>Groceries.</strong> There’s a minimarket in the complex. See the <a href="@/preguntas-frecuentes/">guest FAQs</a> for nearby supermarkets and other essentials.</li>
    </ul>`;

const pool = `
    <p>The pool season starts in the second half of July and ends in the second half of September.</p>
    <p>Each guest needs a wristband to enter. We’ll provide the wristbands so pool staff can manage access and capacity.</p>
    <p>Please return any wristbands you receive at check-out. The replacement fee is €30 per lost wristband.</p>`;

const houseRules = `
    <ul>
      <li><strong>No parties or events.</strong> Please respect our neighbours throughout your stay.</li>
      <li><strong>Quiet hours are 22:00–09:00.</strong> Keep voices and music low and avoid loud activities. Please also keep noise down during the afternoon siesta.</li>
      <li><strong>If you’re disturbed by noise or inappropriate behaviour,</strong> message me through Airbnb. You can also let the building’s security guards know. They’re on duty 24/7.</li>
      <li><strong>Registered guests only.</strong> The apartment is for families, couples and professionals. Group bookings by friends are prohibited. The number of guests must match the reservation. Extra-guest charges follow the terms shown on Airbnb.</li>
      <li><strong>Smoking and pets are prohibited inside the apartment.</strong> Store bicycles outside the building.</li>
      <li><strong>Turn off the air conditioning or heating before opening a window or balcony door.</strong> Close all windows and balcony doors before switching it back on. We’re close to the beach, and humid sea air can cause condensation in the unit while it’s running. Keeping it off while you air out the apartment saves energy and helps prevent moisture buildup, musty smells and mould, which can affect indoor air quality.</li>
      <li><strong>Every time you go out,</strong> switch off the lights, air conditioning or heating and any appliances you’ve been using. Remove the key from the inside lock before you close the door. Lock the door and take the keys with you.</li>
      <li><strong>Take care of the apartment and its equipment.</strong> Damage may be charged at the value of the damage. Replacing a lost apartment key costs <strong>€50</strong>.</li>
      <li><strong>For stays longer than 28 days,</strong> water and electricity are included up to <strong>€150 per month</strong>. Guests cover any amount above that limit.</li>
    </ul>`;

const checkOut = `
    <p>Please leave by <strong>${checkOutTime}</strong> unless we’ve agreed on a different time.</p>
    <p>If your flight leaves later, you can leave your bags at a luggage storage location and keep exploring València until it’s time to head to the airport. Find a location and check its opening hours and prices on <a href="https://radicalstorage.com/en/storage-list/valencia">Radical Storage</a>.</p>
    <ol>
      <li>Leave the apartment reasonably clean and tidy. Clear food scraps from the kitchen and take your rubbish and recycling to the nearby bins.</li>
      <li>Turn off the lights, air conditioning or heating and any appliances you’ve been using.</li>
      <li>Leave the keys <strong>in the key basket we point out at check-in</strong>. Close the door securely on your way out.</li>
    </ol>`;

const sections = [
  { id: 'check-in', title: 'Check-in', html: checkIn },
  { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: essentials },
  { id: 'swimming-pool', title: 'Swimming pool', html: pool },
  { id: 'house-rules', title: 'House rules', html: houseRules },
  { id: 'check-out', title: 'Check-out', html: checkOut },
];

const apartments = {
  '1': {
    arrival: { block: 2, staircase: 3, floor: 1 },
    wifi: { networks: ["MIWIFI_5G_HCe4"], password: "XUr4CXY3" },
  },
  '9': {
    arrival: { block: 2, staircase: 5, floor: 3 },
    wifi: { networks: ["MIWIFI_2G_dQH6", "MIWIFI_5G_dQH6"], password: "vsbUcHFn" },
  },
};

export const manuals = Object.entries(apartments).map(([door, { arrival, wifi }]) => ({
  door,
  arrival,
  wifi,
  checkIn: `${checkInFrom}–${checkInUntil}`,
  checkOut: `By ${checkOutTime}`,
  sections,
}));
