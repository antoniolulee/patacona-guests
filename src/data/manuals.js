import checkInOne from './manual-1-check-in.html?raw';
import checkOutOne from './manual-1-check-out.html?raw';
import houseRulesOne from './manual-1-house-rules.html?raw';
import poolOne from './manual-1-swimming-pool.html?raw';
import wifiOne from './manual-1-wi-fi-and-essentials.html?raw';


export const manuals = [
  {
    door: '1',
    checkIn: '16:00–20:00',
    checkOut: 'By 11:00',
    sections: [
      { id: 'check-in', title: 'Check-in', html: checkInOne },
      { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: wifiOne },
      { id: 'swimming-pool', title: 'Swimming pool', html: poolOne },
      { id: 'house-rules', title: 'House rules', html: houseRulesOne },
      { id: 'check-out', title: 'Check-out', html: checkOutOne },
    ],
  },
  {
    door: '9',
    checkIn: 'From 15:00',
    checkOut: 'By 11:00',
    sections: [
      { id: 'check-in', title: 'Check-in', html: `
        <p>Welcome to Patacona 9. Check-in is normally from <strong>15:00</strong>. I’ll confirm your arrival arrangements through Airbnb.</p>
        <p>If your taxi driver has trouble finding Avenida Mare Nostrum, 7, show them <a href="https://www.google.com/maps/place/Tres14/@39.491679,-0.3278348,17z/data=!3m1!4b1!4m6!3m5!1s0xd6047270bd1709f:0x8d278b3416c1b8b1!8m2!3d39.4916749!4d-0.3252599!16s%2Fg%2F11jph2gj23">Tres14 restaurant on Google Maps</a> as a landmark. For airport or railway station directions, see <a href="@/transporte/">getting here and around</a>.</p>
        <p>If you’d like me to arrange an airport pickup, message me on Airbnb at least 24 hours before you arrive so I can confirm the fare and availability.</p>
        <ol>
          <li><strong>Send me your expected arrival time</strong> through Airbnb.</li>
          <li><strong>Follow the access instructions for your reservation.</strong> I’ll confirm the block, staircase and floor through Airbnb.</li>
          <li><strong>If you can’t get in,</strong> message me through Airbnb. Use the contact details in your reservation for urgent access issues. Please don’t ring the neighbours’ doorbells.</li>
        </ol>
        <h3>Arriving before 15:00</h3>
        <p>Ask me through Airbnb about early check-in. If the apartment is available, we can agree on an earlier time. If it’s still being prepared, ask whether I can hold your luggage while you explore.</p>
        <p><strong>Never leave a key in the lock on the inside of the door.</strong> Take it with you before you close the door. If a key in the inside lock makes a locksmith necessary, the locksmith’s fee applies.</p>
        <h3>Arriving after 20:00</h3>
        <p>Agree on your arrival with me in advance through Airbnb. The late check-in supplement is <strong>€20 from 20:00 to 23:00</strong> and <strong>€30 from 23:00 to 09:00</strong>, payable at check-in.</p>` },
      { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: `
        <p>The apartment has high-speed fibre-optic Wi-Fi.</p>
        <p>Ask through your Airbnb reservation for the Wi-Fi network and password.</p>
        <ul>
          <li><strong>Kitchen.</strong> Oven, ceramic hob, microwave, fridge-freezer, washing machine, Nespresso coffee machine, kettle, toaster, cookware, tableware and basics such as salt and sugar.</li>
          <li><strong>Living room and terrace.</strong> Flat-screen smart TV, sofa and a dining table with chairs. The terrace also has a table and chairs.</li>
          <li><strong>Bathroom.</strong> Hairdryer, shower gel, shampoo and hand soap.</li>
          <li><strong>Linen and towels.</strong> Bed linen, bath towels and hand towels are provided. Bring your own beach towels or buy them locally.</li>
          <li><strong>Groceries.</strong> There’s a minimarket in the complex. See the <a href="@/preguntas-frecuentes/">guest FAQs</a> for nearby supermarkets and other essentials.</li>
        </ul>` },
      { id: 'swimming-pool', title: 'Swimming pool', html: `
        <p>Message me through Airbnb to check whether the complex pool is open during your stay.</p>
        <p>If wristbands are in use, each guest needs one to enter the pool area. I’ll confirm how to collect them.</p>
        <p>Please return any wristbands you receive at check-out.</p>` },
      { id: 'house-rules', title: 'House rules', html: `
        <ul>
          <li><strong>No parties or events.</strong> Please respect our neighbours throughout your stay.</li>
          <li><strong>Quiet hours are 23:00–09:00.</strong> Keep voices and music low and avoid loud activities. If you’re disturbed by noise, message me through Airbnb.</li>
          <li><strong>Registered guests only.</strong> The apartment is for families, couples and professionals. Group bookings by friends are prohibited. The number of guests must match the reservation. Extra-guest charges follow the terms shown on Airbnb.</li>
          <li><strong>Smoking and pets are prohibited inside the apartment.</strong> Store bicycles outside the building.</li>
          <li><strong>Every time you go out,</strong> switch off the lights, air conditioning or heating and any appliances you’ve been using. Remove the key from the inside lock before you close the door. Lock the door and take the keys with you.</li>
          <li><strong>Take care of the apartment and its equipment.</strong> Damage and any extra cleaning may be charged under the reservation terms. Replacing a lost apartment key costs €50.</li>
          <li><strong>For stays longer than 28 days,</strong> water and electricity are included up to €150 per month. Guests cover any amount above that limit. The suggested thermostat settings are 27°C for cooling and 20°C for heating.</li>
          <li><strong>If you’re locked out,</strong> message me through Airbnb. If I have to come out, the charge is €20 up to 20:00, €30 after 20:00 and €50 after 23:00. If a key left in the inside lock makes a locksmith necessary, the locksmith’s fee applies.</li>
        </ul>` },
      { id: 'check-out', title: 'Check-out', html: `
        <p>Please leave by <strong>11:00</strong> unless we’ve agreed on a different time.</p>
        <p>If your flight leaves later, you can leave your bags at a luggage storage location and keep exploring València until it’s time to head to the airport. Find a location and check its opening hours and prices on <a href="https://radicalstorage.com/en/storage-list/valencia">Radical Storage</a>.</p>
        <ol>
          <li>Leave the apartment tidy. Clear food scraps from the kitchen and take rubbish and recycling to the nearby bins.</li>
          <li>Turn off the lights, air conditioning or heating and any appliances you’ve been using.</li>
          <li>Leave the keys <strong>on the living-room table</strong>. Close the door securely on your way out.</li>
        </ol>` },
    ],
  },
];
