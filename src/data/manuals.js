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
        <p>Check-in is normally from <strong>15:00</strong>. Send Antonio your expected arrival time through Airbnb. He’ll confirm the block, staircase, floor and access instructions for door 9. If you need early check-in, ask in advance so he can check availability.</p>
        <p>Arrivals after 20:00 must be agreed in advance. The late check-in supplement is <strong>€20 from 20:00 to 23:00</strong> and <strong>€30 from 23:00 to 09:00</strong>, payable at check-in.</p>
        <p>If you can’t get in, contact Antonio through Airbnb and use the contact details in your reservation for urgent access issues. Please don’t ring the neighbours’ doorbells. For airport or railway station directions, see <a href="@/transporte/">getting here and around</a>.</p>` },
      { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: `
        <p>The apartment has high-speed fibre-optic Wi-Fi. Ask through your Airbnb reservation for the network and password.</p>
        <ul>
          <li><strong>Kitchen.</strong> Oven, ceramic hob, microwave, fridge-freezer, washing machine, Nespresso coffee machine, kettle, toaster, cookware, tableware and basics such as salt and sugar.</li>
          <li><strong>Living room and terrace.</strong> Flat-screen smart TV, sofa and a table with chairs in both spaces.</li>
          <li><strong>Bathroom and linen.</strong> Hairdryer, shower gel, shampoo, hand soap, bed linen and bath and hand towels. Bring your own beach towels or buy them locally.</li>
          <li><strong>Groceries.</strong> There’s a minimarket in the complex. See the <a href="@/preguntas-frecuentes/">guest FAQs</a> for nearby supermarkets and other essentials.</li>
        </ul>` },
      { id: 'swimming-pool', title: 'Swimming pool', html: `
        <p>Ask Antonio through Airbnb whether the complex pool is open during your stay and how to get your wristbands. You’ll need one per guest if wristbands are in use. Please return any wristbands you receive at check-out.</p>` },
      { id: 'house-rules', title: 'House rules', html: `
        <ul>
          <li><strong>Quiet hours are 23:00–09:00.</strong> Keep noise down at all hours and respect the neighbours.</li>
          <li><strong>Registered guests only.</strong> The apartment is for families, couples and professionals. Group bookings by friends, parties and events are prohibited. The guest count must match the reservation.</li>
          <li><strong>No smoking or pets.</strong> Keep bicycles outside the building and apartment.</li>
          <li><strong>When you go out,</strong> turn off the lights, air conditioning or heating and any appliances in use. Remove the key from the inside lock, close and lock the door, and keep the key with you.</li>
          <li><strong>If you’re locked out,</strong> message Antonio. If he has to come out, the charge is €20 up to 20:00, €30 after 20:00 and €50 after 23:00. If a key left in the inside lock makes a locksmith necessary, the locksmith’s fee applies. A lost apartment key costs €50 to replace.</li>
          <li><strong>For stays longer than 28 days,</strong> water and electricity are included up to €150 per month. Guests cover any amount above that limit. The suggested thermostat settings are 27°C for cooling and 20°C for heating.</li>
          <li><strong>Take care of the apartment and its equipment.</strong> Damage and any extra cleaning may be charged under the reservation terms.</li>
        </ul>` },
      { id: 'check-out', title: 'Check-out', html: `
        <p>Please leave by <strong>11:00</strong> unless you’ve agreed on a different time with Antonio.</p>
        <ol>
          <li>Leave the apartment tidy. Clear food scraps from the kitchen and take rubbish and recycling to the nearby bins.</li>
          <li>Turn off the lights, air conditioning or heating and any appliances you’ve been using.</li>
          <li>Leave the keys <strong>on the living-room table</strong>. Close the door securely on your way out.</li>
        </ol>
        <p>If you have a late flight, you can check nearby <a href="https://radicalstorage.com/en/storage-list/valencia">luggage storage options</a> for opening hours and prices.</p>` },
    ],
  },
];
