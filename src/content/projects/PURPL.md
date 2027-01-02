---
title: Electric Propulsion
summary: Purdue University Rocket Propulsion Lab
previewImage: ./PURPL/Purpl_icon.png
previewAlt: Solar power mini grid project
dates: "Jan 2026 - Present"
tags: []
---

[PURPL Website](https://purpl.space/) | [Electric Propulsion](https://purpl.space/#/electric-propulsion)

<div class="image-inline image-center image-medium">

![Purpl plasma from the electric prop engine](./PURPL/Purpl_plasma.png)

</div>

## Background
Space is a big place. It's a great place to put satellites for communications, research, and more. 

Travelling in space requires rockets; rockets need to spit out fuel to generate thrust. 
When you're taking off of a planet, then you need a lot of thrust to break free from gravity, but once in space the amount of thrust isn't what you worry about. What you worry about is **how to go as far as possible with the least weight of fuel**. The measure of how efficiently a rocket turns mass into thrust is in a value called $I_{sp}$. The higher, the better. 

The best engines in terms of this efficiency are electric propulsion engines. They accelerate ionized noble gases through a large potential difference to push the craft in the opposite direction.

Our project at PURPL's E-Prop subteam was making a [Gridded Ion Thruster](https://beyondnerva.wordpress.com/electric-propulsion/gridded-ion-thrusters/). The team had already in the past couple years built a Hall Effect Thruster. Now, to make sure the positively charged ions don't just pull on our now negatively charged craft, electrons are fired to neutralize the leaving ions. (Also, we would like to generate electrons to ionize the gas in the first place.)

How do we generate those electrons? The easy way, which the team had already done, is just a hot wire. Heat up tungsten, and thanks to [Thermionic Emission](https://en.wikipedia.org/wiki/Thermionic_emission) electrons will come off the surface. We wanted to do better, through.

A hollow cathode contains a low work-function material (in our case LaB6) which is emits enough electrons under lower temperatures and a moderate electric field to 'ignite' and sustain a plasma at lower temperatures and higher efficiencies than the thermionic emission alone. 

## My contribution
<div class="image-left image-medium">

![Solar power mini grid project](./PURPL/Purpl_CAD.png  "Cross section of a version of our design in Fusion 360.")

</div>

My subteam worked on designing a hollow cathode assembly. The requirements were tough. It had to be very small, only about a couple inches across. It had to handle high temperatures, be electrically isolated, and much more. That meant handling thermal stress under those high temperatures, maintaining tolerances, so much more. A true engineering challenge.

My research experience and materials background brought some useful insight to the team. I enjoyed late night discussions with our team about how to handle the 1500°C maximum operating temperature near the center (Molybdenum. God bless our members who found a supplier), how to hold hot tungsten wires in place (I'd worked with with tube and muffle furnaces: alumina tubes my beloved), how to seal a gasket around 500°C (I suggested graphite foil pressed into the orifice because I used it daily in my lab).

I got to run thermal simulations! First I doing numerical simulations in Fusion 360 itself, but little did I know that it wouldn't account for the radiation exchange between surfaces. Honestly, I had little idea what I was doing at the time. Taking a heat transfer course in Fall 2026 helped tremendously. We decided to add radiation shields to keep the interior at appropriately high temperature. 



<div class="image-left image-medium">

![Solar power mini grid project](./PURPL/Purpl_vacuumChamber.jpg "The vacuum chamber used to test the E-Prop team engines.")

</div>