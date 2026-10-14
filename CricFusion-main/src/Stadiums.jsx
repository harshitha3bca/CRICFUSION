import React, { useState } from "react";
import "./Stadiums.css";

/* =====================================================
   CRICFUSION - STADIUM INFORMATION
===================================================== */

const stadiums = [
  {
    name: "Wankhede Stadium",
    city: "Mumbai, Maharashtra",
    image: "/src/assets/stadiums/wankhede.jpg",
    address:
      "Wankhede Stadium, D Road, Churchgate, Mumbai, Maharashtra 400020",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "First Aid & Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Dedicated parking facilities are available around the stadium and nearby designated parking areas. Availability may vary on match days.",
    pitch:
      "A traditionally batting-friendly pitch that generally offers good pace and bounce. The surface can also assist spinners as the match progresses.",
  },
  {
    name: "M. Chinnaswamy Stadium",
    city: "Bengaluru, Karnataka",
    image: "/src/assets/stadiums/chinnaswamy.jpg",
    address:
      "M. Chinnaswamy Stadium, Cubbon Road, Bengaluru, Karnataka 560001",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Boxes",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "First Aid & Medical Facilities",
      "Media Centre",
      "Accessibility Facilities",
    ],
    parking:
      "Parking is available at designated areas around the stadium and nearby public parking zones. Match-day parking is subject to availability.",
    pitch:
      "A high-scoring venue known for its excellent batting conditions. The relatively shorter boundaries and good bounce can make it attractive for stroke play.",
  },
  {
    name: "MA Chidambaram Stadium",
    city: "Chennai, Tamil Nadu",
    image: "/src/assets/stadiums/chidambaram.jpg",
    address:
      "MA Chidambaram Stadium, Victoria Hostel Road, Chepauk, Chennai, Tamil Nadu 600005",
    facilities: [
      "Spectator Seating",
      "Corporate & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking areas are available near the stadium. Parking availability may be restricted during major IPL and WPL match days.",
    pitch:
      "A surface historically known for helping spinners. Slower conditions can make shot-making more challenging as the game progresses.",
  },
  {
    name: "Arun Jaitley Stadium",
    city: "New Delhi, Delhi",
    image: "/src/assets/stadiums/arun-jaitley.jpg",
    address:
      "Arun Jaitley Stadium, Bahadur Shah Zafar Marg, New Delhi, Delhi 110002",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Boxes",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical & First Aid Facilities",
      "Media Centre",
      "Accessibility Facilities",
    ],
    parking:
      "Parking is provided at designated areas around the stadium and nearby locations. Match-day parking is subject to availability and local restrictions.",
    pitch:
      "The pitch can provide good batting conditions but may become slower during the game. Spinners and slower bowlers can become effective on the surface.",
  },
  {
    name: "Eden Gardens",
    city: "Kolkata, West Bengal",
    image: "/src/assets/stadiums/eden-gardens.jpg",
    address:
      "Eden Gardens, Maidan, Kolkata, West Bengal 700021",
    facilities: [
      "Large Spectator Seating Area",
      "VIP & Hospitality Boxes",
      "Food & Beverage Counters",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Centre",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking areas are available around the Eden Gardens complex and nearby locations. Availability can be limited during major match days.",
    pitch:
      "Generally offers a balanced contest between bat and ball. Good batting conditions can be seen when the surface is fresh, while spin may become important later.",
  },
  {
    name: "Narendra Modi Stadium",
    city: "Ahmedabad, Gujarat",
    image: "/src/assets/stadiums/narendra-modi.jpg",
    address:
      "Narendra Modi Stadium, Stadium Road, Motera, Ahmedabad, Gujarat 380005",
    facilities: [
      "Large Spectator Seating",
      "Premium Hospitality Areas",
      "Corporate Boxes",
      "Food & Beverage Counters",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Large designated parking areas are available around the stadium complex. Parking arrangements may be controlled during major IPL and WPL events.",
    pitch:
      "The venue can provide a balanced pitch with conditions changing according to the surface and weather. Both pace and spin can play a role.",
  },
  {
    name: "Rajiv Gandhi International Stadium",
    city: "Hyderabad, Telangana",
    image: "/src/assets/stadiums/rajiv-gandhi.jpg",
    address:
      "Rajiv Gandhi International Cricket Stadium, Uppal, Hyderabad, Telangana 500039",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "First Aid Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking facilities are available around the stadium and nearby areas. Match-day parking is subject to availability.",
    pitch:
      "The surface generally provides good opportunities for batting while offering assistance to bowlers depending on conditions and the stage of the match.",
  },
  {
    name: "BRSABVE Cricket Stadium",
    city: "Lucknow, Uttar Pradesh",
    image: "/src/assets/stadiums/ekana.jpg",
    address:
      "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media Centre",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking areas are available around the stadium complex. Match-day parking is managed according to event requirements.",
    pitch:
      "The pitch can be relatively slower and may provide assistance to spinners and change-up bowlers. Batters generally need to adapt to the pace of the surface.",
  },
  {
    name: "Maharaja Yadavindra Singh International Cricket Stadium",
    city: "Mullanpur, Punjab",
    image: "/src/assets/stadiums/maharaja-yadavindra-singh.jpg",
    address:
      "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur, Punjab",
    facilities: [
      "Modern Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Dedicated parking zones are available within and around the stadium complex. Match-day parking availability is subject to event arrangements.",
    pitch:
      "A modern cricket surface designed to provide a competitive contest between bat and ball, with conditions varying according to the match and weather.",
  },
  {
    name: "Sawai Mansingh Stadium",
    city: "Jaipur, Rajasthan",
    image: "/src/assets/stadiums/sawai-mansingh.jpg",
    address:
      "Sawai Mansingh Stadium, Jan Marg, Jaipur, Rajasthan 302005",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Food Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media Facilities",
    ],
    parking:
      "Parking is available at designated areas around the stadium and nearby locations. Availability can vary during IPL and WPL matches.",
    pitch:
      "The pitch can offer good batting conditions while also helping spinners as the surface becomes slower. Bowlers who vary their pace can be effective.",
  },
  {
    name: "Himachal Pradesh Cricket Association Stadium",
    city: "Dharamshala, Himachal Pradesh",
    image: "/src/assets/stadiums/dharamshala.jpg",
    address:
      "Himachal Pradesh Cricket Association Stadium, Dharamshala, Himachal Pradesh 176215",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking areas are available around the stadium and nearby locations. Parking arrangements may vary during major matches.",
    pitch:
      "The high-altitude venue can offer pace and bounce, particularly to fast bowlers. Batters can score freely when they adjust to the conditions.",
  },
  {
    name: "Barsapara Cricket Stadium",
    city: "Guwahati, Assam",
    image: "/src/assets/stadiums/barsapara.jpg",
    address:
      "Barsapara Cricket Stadium, Barsapara, Guwahati, Assam 781018",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Designated parking areas are available around the stadium. Match-day parking may be regulated according to event requirements.",
    pitch:
      "The pitch can offer a good batting surface while also providing some assistance to bowlers depending on moisture, weather and match conditions.",
  },
  {
    name: "Shaheed Veer Narayan Singh International Cricket Stadium",
    city: "Raipur, Chhattisgarh",
    image: "/src/assets/stadiums/shaheed.jpg",
    address:
      "Shaheed Veer Narayan Singh International Cricket Stadium, Naya Raipur, Chhattisgarh 492101",
    facilities: [
      "Spectator Seating",
      "VIP & Hospitality Areas",
      "Food & Beverage Counters",
      "Drinking Water",
      "Restrooms",
      "Medical Facilities",
      "Media & Broadcast Facilities",
      "Accessibility Facilities",
    ],
    parking:
      "Large designated parking areas are available around the stadium complex. Parking availability is subject to match-day arrangements.",
    pitch:
      "The surface generally provides a competitive balance between batting and bowling. Conditions can become slower as the match progresses.",
  },
];

/* =====================================================
   EXPLORE PLACES DATA
   Exact PDF order
===================================================== */

const explorePlaces = {
  "M. Chinnaswamy Stadium": [
    {
      category: "Family Stays",
      name: "Woodlands Hotel",
      description:
        "A legendary heritage property offering a pocket-friendly, green, and peaceful lodging option for budget-conscious families. Features spacious traditional rooms, wide lawns, ample parking, and an in-house pure vegetarian restaurant well-known for South Indian tiffins.",
    },
    {
      category: "Family Stays",
      name: "Open Hotel by Olive - The Infantry Hotel",
      description:
        "A sleek, modern, and family-friendly urban stay with contemporary room interiors, high-speed Wi-Fi, fitness facilities, a vibrant multi-cuisine social hub, and prompt service. Situated exceptionally close to the match venue.",
    },
    {
      category: "Family Stays",
      name: "ITC Gardenia, a Luxury Collection Hotel, Bengaluru",
      description:
        "Top-tier luxury with LEED Platinum-certified eco-friendly architecture, upscale rooms, award-winning fine dining, and an exceptional spa environment. Located in the heart of the city center close to Cubbon Park.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Airlines Hotel",
      description:
        "A historic Bengaluru open-air institution offering traditional South Indian filter coffee, crispy idli-vada, classic open-air drive-in fast bites, and a relaxed nostalgic garden-dining atmosphere.",
    },
    {
      category: "Must-Try Local Foods",
      name: "MTR",
      description:
        "Famous for Pudi Masala Dosa with spiced podi and ghee, Bisi Bele Bath, and Rava Idli. A heritage destination offering authentic traditional Kannadiga homestyle vegetarian food.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Empire Restaurant Church Street",
      description:
        "Known for succulent kebabs, creamy butter chicken, Kerala-style parottas, and spicy chicken curries. A bustling local favorite for hearty post-match comfort food.",
    },
    {
      category: "Must-Try Local Foods",
      name: "V. V. Pura Food Street",
      description:
        "A vibrant evening street-food destination offering Akki Roti, traditional paddu, pani puri, and Holige or Obattu served hot with ghee.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Koshy's",
      description:
        "A historic colonial-era landmark cafe offering traditional English breakfast, mutton stew with appam, fish cutlets, and caramel custard in a warm vintage atmosphere.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Sri Chamarajendra Park (Cubbon Park)",
      description:
        "A sprawling 300-acre green lung next to the stadium, featuring bamboo groves, walking tracks, Attara Kacheri, and children's play areas for a peaceful family outing.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Visvesvaraya Industrial & Technological Museum",
      description:
        "An interactive hands-on science museum with galleries covering engines, space, biotechnology, and mechanical exhibits designed to engage children and adults.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Jawaharlal Nehru Planetarium",
      description:
        "A premier astronomical center offering immersive sky-theatre shows about the solar system and universe together with an outdoor science park.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Vidhana Soudha",
      description:
        "The majestic seat of the Karnataka state legislature, showcasing magnificent Neo-Dravidian architecture and brilliant Sunday-evening illumination.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Indira Gandhi Musical Fountain Park",
      description:
        "A family park featuring computerized musical fountain shows, synchronized lighting, large lawns, and a children's play zone.",
    },
  ],

  "Wankhede Stadium": [
    {
      category: "Family Stays",
      name: "New Vasantashram",
      description:
        "A traditional heritage lodging offering extremely budget-friendly private rooms and clean spaces, with secure bedding, a shared lounge, and a central location near historical markets and transit routes.",
    },
    {
      category: "Family Stays",
      name: "Hotel Diplomat",
      description:
        "A comfortable mid-range stay featuring understated rooms, modern hospitality, a welcoming family atmosphere, in-house dining, breakfast, fast Wi-Fi, and personalized services.",
    },
    {
      category: "Family Stays",
      name: "Residency Hotel Fort, Mumbai",
      description:
        "A stylish upscale boutique experience with contemporary rooms, exceptional cleanliness, 24/7 room service, contemporary amenities, an in-house café, and premium family hospitality.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Kyani & Co.",
      description:
        "A historic colonial-era landmark café known for traditional bun maska, Irani chai, Shrewsbury biscuits, and fresh mutton patties in a charming vintage atmosphere.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Samrat",
      description:
        "A spacious family vegetarian destination offering crispy Pudi Masala Dosa, Gujarati thalis, and South Indian tiffins just minutes from the stadium.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Mockingbird Café Bar",
      description:
        "A literature-themed neighborhood café offering wood-fired pizzas, artisanal pastas, loaded potato skins, and specialty hot chocolates.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Foo Town",
      description:
        "A sleek modern Asian restaurant offering delicate dim sums, truffle edamame dumplings, and flavorful Asian small plates.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Nksha",
      description:
        "An elegant fine-dining restaurant offering modern North Indian curries, truffle-infused kulchas, and exquisite dessert platters.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Marine Drive",
      description:
        "A sweeping 3.6-kilometre seaside promenade known as the Queen's Necklace, offering scenic Arabian Sea views and breezy evening walkways.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Gateway Of India Mumbai",
      description:
        "Mumbai's iconic 26-metre historical arch monument overlooking the harbour, offering boat excursions, historic sightseeing, and photo opportunities.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
      description:
        "A premier cultural museum showcasing Indo-Saracenic architecture, historical galleries, natural-history exhibits, and child-friendly educational displays.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Chhatrapati Shivaji Maharaj Terminus",
      description:
        "A UNESCO World Heritage railway terminus featuring striking Victorian Gothic architecture and intricate stone carvings.",
    },
    
  ],

  "Eden Gardens": [
    {
      category: "Family Stays",
      name: "Hotel White House",
      description:
        "A practical budget lodging choice offering clean rooms, essential comfort features, secure rooms, straightforward hospitality, and a central location near public transport.",
    },
    {
      category: "Family Stays",
      name: "Dee Empresa Hotel",
      description:
        "A comfortable mid-range stay with well-maintained air-conditioned rooms, modern amenities, a family-friendly environment, restaurant, Wi-Fi, and business services.",
    },
    {
      category: "Family Stays",
      name: "The LaLiT Great Eastern Kolkata",
      description:
        "A historic luxury hotel with heritage architecture, upscale rooms, award-winning dining, a world-class spa, and close proximity to Eden Gardens.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Flurys",
      description:
        "A legendary 1927 Kolkata institution offering traditional English breakfast, rich plum cakes, creamy hot chocolates, and delicate rum balls.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Peter Cat",
      description:
        "A globally famous Kolkata dining landmark known for iconic Chelo Kebabs, butter-basted kebabs served with butter rice and poached egg, and mixed grills.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Aminia",
      description:
        "A historic culinary favorite serving Kolkata-style Mutton Biryani with potato and boiled egg, paired with rich rezala and authentic Awadhi flavours.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Kusum Rolls",
      description:
        "A bustling street-side counter famous for egg-chicken and double-mutton rolls wrapped in flaky parottas with tangy onions and green chillies.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Balaram Mullick & Radharaman Mullick",
      description:
        "A celebrated Bengali sweetmeat institution known for Baked Rosogolla, Nolen Gur Sandesh, and mango-infused rasmalai.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Maidan & Babughat",
      description:
        "Kolkata's vast green space surrounding Eden Gardens, offering open spaces, horse carriage rides, and peaceful evening walks along the Hooghly River.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Victoria Memorial",
      description:
        "A magnificent white marble monument surrounded by gardens and reflection pools, housing an extensive museum of historical artefacts and royal portraits.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Indian Museum",
      description:
        "The largest and oldest museum in India, featuring galleries of ancient Indian antiques, fossils, armour, and an Egyptian mummies collection.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Prinsep Ghat",
      description:
        "A historic Palladian-style memorial beside the Hooghly River, famous for sunset views, boat rides, and its riverside promenade.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "St. Paul's Cathedral",
      description:
        "A Gothic-style cathedral renowned for striking stained-glass windows, landscaped church grounds, and a peaceful atmosphere.",
    },
  ],

  "Arun Jaitley Stadium": [
    {
      category: "Family Stays",
      name: "FabHotel Rivlet Central Delhi",
      description:
        "A practical budget-oriented hotel with clean comfortable rooms, standard modern amenities, secure bedding, reliable Wi-Fi, and front-desk assistance.",
    },
    {
      category: "Family Stays",
      name: "FabHotel Rivlet Premium",
      description:
        "An upgraded mid-range stay with spacious rooms, contemporary décor, complimentary breakfast, parking, air-conditioned rooms, and room service.",
    },
    {
      category: "Family Stays",
      name: "Bloomrooms @ Janpath",
      description:
        "A stylish modern boutique stay characterized by crisp minimalist design, cleanliness, an in-house café, fast connectivity, and a secure environment.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Karim's",
      description:
        "A historic Mughal-era culinary landmark known for mutton seekh kebabs, nahari, chicken Jahangiri, and ulte tawa ka paratha.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Al Jawahar",
      description:
        "A legendary Old Delhi favourite serving biryani, mutton stew, korma, and phirni with authentic heritage flavours.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Pandit Gaya Prasad Shiv Charan",
      description:
        "One of Old Delhi's legacy breakfast spots, known for crispy Pudi Masala Dosa and bedmi puri with spicy aloo sabzi.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Chaina Ram Sindhi Confectioners",
      description:
        "A century-old heritage sweet shop known for Karachi halwa, hot chole bhature, and rich rabri falooda.",
    },
    {
      category: "Must-Try Local Foods",
      name: "United Coffee House",
      description:
        "A historic elegant institution offering keema naan, chicken Stroganoff, house-blended coffee, and multi-cuisine comfort plates in a vintage colonial setting.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Red Fort (Lal Qila)",
      description:
        "A majestic 17th-century UNESCO World Heritage Mughal fortress built from red sandstone, featuring historical halls, museums, and grand imperial architecture.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Raj Ghat",
      description:
        "A serene landscaped memorial dedicated to Mahatma Gandhi along the Yamuna River, offering a peaceful environment for reflection and walks.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "National Gandhi Museum",
      description:
        "An educational museum near Raj Ghat housing original photographs, personal items, relics, and books chronicling the life and philosophy of Mahatma Gandhi.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Agrasen ki Baoli",
      description:
        "A historically protected 14th-century stepwell featuring unique multi-tiered architectural stonework in the middle of the city.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "National Philatelic Museum",
      description:
        "A quiet, kid-friendly museum showcasing a historic collection of rare Indian postal stamps, designs, and postal-history artefacts.",
    },
  ],

  "Barsapara Cricket Stadium": [
    {
      category: "Family Stays",
      name: "Vip International Hotel",
      description:
        "A practical affordable lodging option providing clean private rooms and essential amenities, secure bedding, courteous service, and easy transit connectivity.",
    },
    {
      category: "Family Stays",
      name: "Click Hotel Guwahati",
      description:
        "A contemporary mid-range stay with stylish air-conditioned rooms, modern comforts, fast Wi-Fi, a multi-cuisine restaurant, secure parking, and dependable service.",
    },
    {
      category: "Family Stays",
      name: "Hotel Gateway Grandeur",
      description:
        "An upscale hospitality experience with spacious rooms, fine-dining options, a wellness spa, top-tier security, sophisticated ambience, and premium family service.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Khorikaa",
      description:
        "A celebrated local restaurant offering authentic Assamese thalis, bamboo-shoot pork or chicken, Khar dishes, and smoked river fish.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Mighty Millet & Café / Heritage Bakeries",
      description:
        "A cozy spot offering local tea-infused pairings, traditional pithas with modern twists, freshly baked goods, artisanal coffee, and casual family snacks.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Paradise Restaurant",
      description:
        "An iconic Guwahati landmark famous for Assamese Duck Curry, pigeon meat curry, and classic non-vegetarian thalis.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Hong's Kitchen",
      description:
        "A neighborhood favourite offering momos, thukpa, pork or chicken chowmein, and flavorful tribal-style broths.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Kamakhya Temple",
      description:
        "An ancient temple on Nilachal Hill featuring striking architecture, panoramic Brahmaputra River views, and a deeply spiritual atmosphere.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Assam State Zoo cum Botanical Garden",
      description:
        "A family-friendly wildlife park across a large green forest tract with tigers, leopards, one-horned rhinoceros, and diverse flora.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Basistha Ashram",
      description:
        "A serene historic holy site in the foothills featuring clear mountain streams, ancient shrines, and peaceful wooded walking trails.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Shrimanta Sankaradeva Kalakshetra",
      description:
        "A sprawling cultural institution and museum complex showcasing Assam's art, heritage, traditional architecture, and theatrical history.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Brahmaputra River Cruise",
      description:
        "A memorable sunset or evening boat cruise offering live folk music, cultural dance performances, and views of the illuminated city skyline.",
    },
  ],

  "MA Chidambaram Stadium": [
    {
      category: "Family Stays",
      name: "Woodlands Inn",
      description:
        "A classic budget property offering clean no-frills private rooms, secure bedding, helpful assistance, a verandah, and exceptional proximity to the stadium.",
    },
    {
      category: "Family Stays",
      name: "Supreme Stay",
      description:
        "A comfortable mid-range stay featuring air-conditioned rooms, polite service, modern family amenities, Wi-Fi, room service, and transport facilities.",
    },
    {
      category: "Family Stays",
      name: "Taj Club House",
      description:
        "A luxury stay featuring a rooftop pool, spa, fine dining, modern rooms, and secure hospitality near the stadium district.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Ratna Café",
      description:
        "A century-old South Indian landmark famous for Sambar Idli, vadas, and traditional vegetarian dining.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Triplicane Ratna Café",
      description:
        "Known for unlimited vegetarian meals served on banana leaves with regional gravies and payasam.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Cascade",
      description:
        "A popular restaurant offering honey chili potatoes, Schezwan fried rice, dim sums, and other Asian favourites.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Dindigul Thalappakatti Restaurant",
      description:
        "Known for Seeraga Samba mutton biryani and Tamil Nadu-style non-vegetarian dishes.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Marina Beach",
      description:
        "Chennai's iconic urban beach featuring an evening promenade, monuments, and local snacks.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "San Thome Basilica",
      description:
        "A neo-Gothic cathedral associated with the tomb of St Thomas and known for its stained-glass interiors.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Government Museum Chennai",
      description:
        "A historic multidisciplinary museum in Egmore featuring South Indian bronzes, archaeology collections, and a children's gallery.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Express Avenue Mall",
      description:
        "A major shopping and entertainment destination with retail stores, food court, and indoor leisure options.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Senate House",
      description:
        "A heritage building of the University of Madras showcasing Indo-Saracenic architecture and historic arches.",
    },
  ],

  "Himachal Pradesh Cricket Association Stadium": [
    {
      category: "Family Stays",
      name: "Hotel Om Palace",
      description:
        "A budget stay with clean rooms, modern comforts, safe surroundings, and convenient proximity to the stadium.",
    },
    {
      category: "Family Stays",
      name: "Hotel Pong View",
      description:
        "A mid-range hotel offering air-conditioned rooms, fireplace, valley views, restaurant, parking, and family-friendly facilities.",
    },
    {
      category: "Family Stays",
      name: "Hotel Inclover",
      description:
        "An upscale four-star stay with comfortable rooms, bonfire facilities, indoor games, security, and scenic surroundings.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Tibetan Kitchen",
      description:
        "A McLeod Ganj favourite offering thukpa, momos, tingmo, and butter tea.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Nick's Italian Kitchen",
      description:
        "Known for pizzas, pastas, fruit crumbles, herbal teas, and rooftop mountain views.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Mantra Café",
      description:
        "A vegetarian café offering pesto panini, cheese pizzas, pancakes, and hot chocolate.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Dharamshala Tea Company Café",
      description:
        "Offers Kangra green tea, local tea blends, quiches, cookies, and a relaxed café setting.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "HPCA Stadium Viewpoint & Surrounds",
      description:
        "A picturesque cricket venue surrounded by spectacular Dhauladhar mountain views.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Dalai Lama Temple Complex",
      description:
        "A peaceful McLeod Ganj complex with prayer wheels, shrines, and a serene spiritual environment.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Bhagsunag Waterfall & Temple",
      description:
        "A scenic waterfall and greenery destination accompanied by the historic Bhagsunag Shiva temple.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "St. John in the Wilderness Church",
      description:
        "A historic 1852 neo-Gothic church set among deodar forests and known for Belgian stained glass.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Naddi Viewpoint",
      description:
        "A scenic viewpoint offering panoramic views of the Dhauladhar range and surrounding valley.",
    },
  ],

  "BRSABVE Cricket Stadium": [
    {
      category: "Family Stays",
      name: "Hotel Vistar Residency",
      description:
        "A budget accommodation in Gomti Nagar Extension with private rooms, clean spaces, direct Shaheed Path connectivity, and convenient stadium access.",
    },
    {
      category: "Family Stays",
      name: "Treebo Premium The Maulshri",
      description:
        "A modern mid-range stay with air-conditioned rooms, Wi-Fi, parking, room service, and good connectivity to the stadium.",
    },
    {
      category: "Family Stays",
      name: "Hyatt Regency Lucknow",
      description:
        "A luxury stay with swimming pool, spa, fine dining, security, and convenient connectivity within Gomti Nagar.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Tunday Kababi",
      description:
        "A legendary Awadhi destination famous for Galouti kebabs and ulte tawa paratha.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Dastarkhwan",
      description:
        "A Hazratganj favourite serving chicken and mutton korma, biryani, shahi tukda, and boti kebabs.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Sharma Ji Ki Chai",
      description:
        "A local tea destination known for chai, bun maska, and samosas.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Chhappan Bhog",
      description:
        "Known for Lucknowi Basket Chaat, khasta kachori, malai makkhan, and rabri.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Netram Sweets",
      description:
        "A historic Aminabad destination offering Poori-Sabzi, jalebi, and sweet lassi.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Dr. Ambedkar Memorial Park",
      description:
        "A grand complex featuring red sandstone, white marble, domes, plazas, and bronze elephant sculptures.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Janeshwar Mishra Park",
      description:
        "A large man-made park with lawns, walking tracks, water bodies, boating, and family recreation facilities.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Bara Imambara & Bhulbhulaiya",
      description:
        "An 18th-century architectural landmark featuring a huge vaulted hall and the famous labyrinth.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Rumi Darwaza",
      description:
        "A 60-foot gateway representing Awadhi architecture and especially attractive when illuminated at night.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Phoenix Palassio",
      description:
        "A European-themed luxury mall featuring retail, indoor gaming, entertainment, and a large food court.",
    },
  ],

  "Maharaja Yadavindra Singh International Cricket Stadium": [
    {
      category: "Family Stays",
      name: "Hotel Brar",
      description:
        "A budget accommodation offering simple private rooms, secure surroundings, and close access to the stadium.",
    },
    {
      category: "Family Stays",
      name: "Hotel The Black Gold",
      description:
        "A mid-range stay with air conditioning, parking, kitchen facilities, Wi-Fi, and convenient Mullanpur corridor access.",
    },
    {
      category: "Family Stays",
      name: "Radisson RED Chandigarh Mohali",
      description:
        "A modern luxury hotel with pool, fitness facilities, dining, high-end security, and ring-road connectivity.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Sindhi Sweets",
      description:
        "A vegetarian destination offering Pudi Masala Dosa, chole bhature, and rich dry-fruit sweets.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Pal Dhaba",
      description:
        "A legendary Chandigarh dhaba serving butter chicken, dal makhani, mutton curry, and tandoori parottas.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Amrit Sweets & Restaurant",
      description:
        "A neighbourhood eatery known for desi ghee jalebis, aloo parathas with white butter, and North Indian thalis.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Gopal Sweets",
      description:
        "A family sweet shop and restaurant offering paneer pakoras, North Indian chaats, rasmalai, and badam milk.",
    },
    {
      category: "Must-Try Local Foods",
      name: "The Zagat Café & Kitchen",
      description:
        "A modern family café offering wood-fired pizzas, pastas, loaded burgers, and continental sizzlers.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Chandigarh Botanical Garden & Nature Park",
      description:
        "A 175-acre green sanctuary near Mullanpur featuring exotic plants, peaceful walking trails, and water bodies.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Sukhna Lake",
      description:
        "A picturesque reservoir offering peaceful walks, family boating experiences, and scenic sunset views.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Rock Garden of Chandigarh",
      description:
        "A renowned sculpture garden created from industrial and urban waste, featuring interlinked courtyards.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Zakir Hussain Rose Garden",
      description:
        "A large botanical rose garden with thousands of rose varieties, lawns, and shaded pathways.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Elante Mall",
      description:
        "A major shopping and entertainment hub featuring international retail brands, a multi-cuisine food court, and family entertainment zones.",
    },
  ],

  "Narendra Modi Stadium": [
    {
      category: "Family Stays",
      name: "Hotel Karnavati Motera",
      description:
        "An affordable lodging option with clean private rooms, standard essentials, secure bedding, polite assistance, and an on-site ATM.",
    },
    {
      category: "Family Stays",
      name: "Biznotel by Pride, Motera",
      description:
        "A contemporary mid-range stay with air-conditioned rooms, modern comforts, Wi-Fi, room service, secure parking, and very close stadium access.",
    },
    {
      category: "Family Stays",
      name: "Ramada by Wyndham Ahmedabad Narendra Modi Stadium",
      description:
        "A luxury stay with upscale rooms, swimming pool, wellness spa, multi-cuisine dining, high-end security, and very close stadium access.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Agashiye",
      description:
        "A heritage Gujarati dining destination serving unlimited royal vegetarian Gujarati thali on traditional silverware on a rooftop terrace.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Gopi Dining Hall",
      description:
        "A beloved vegetarian institution offering Gujarati thalis with farsan, undhiyu, rotlis, dal, and shrikhand.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Manek Chowk",
      description:
        "A lively historic night market known for Chocolate Sandwich, spicy ghughra sandwich, and rabri-kulfi.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Das Khaman House",
      description:
        "A Gujarati street-snack institution serving khaman dhokla, nylon khaman, sev khamani, and patra.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Law Garden Night Market Stalls",
      description:
        "A lively evening destination offering garlic-butter Sev Puri, Ahmedabad-style roadside Chinese fusion, milkshakes, handicrafts, and street food.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Sabarmati Ashram",
      description:
        "Mahatma Gandhi's historic headquarters beside the Sabarmati River, featuring Hriday Kunj, a museum, and peaceful grounds.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Sabarmati Riverfront Promenade",
      description:
        "A landscaped multi-level waterfront walkway featuring parks, walking tracks, boating facilities, and recreational spaces.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Akshardham Temple",
      description:
        "A magnificent pink-sandstone spiritual and cultural campus with carvings, gardens, exhibitions, and an evening water show.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Adalaj Stepwell",
      description:
        "A 15th-century architectural marvel featuring five stories of stone carvings, geometric balconies, and a historic atmosphere.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Science City",
      description:
        "An interactive educational complex featuring an IMAX 3D theatre, aquatic gallery, robotic gallery, and open science parks.",
    },
  ],

  "Rajiv Gandhi International Stadium": [
    {
      category: "Family Stays",
      name: "Townhouse The Luxor",
      description:
        "A budget-friendly stay offering clean functional private rooms, essential amenities, secure bedding, room service access, and road connectivity.",
    },
    {
      category: "Family Stays",
      name: "SVM Grand",
      description:
        "A comfortable mid-range stay with modern rooms, air conditioning, Wi-Fi, secure parking, restaurant, and family-friendly service.",
    },
    {
      category: "Family Stays",
      name: "Hotel Jubilee Park",
      description:
        "An upscale stay with spacious clean rooms, dining options, secure surroundings, excellent guest care, and arterial-road connectivity.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Pista House",
      description:
        "A celebrated Hyderabad institution known for Chicken or Mutton Dum Biryani, haleem during seasonal windows, and baked treats.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Sri Kanya Hotel",
      description:
        "A local favourite offering Andhra meals on banana leaf, Ulavacharu chicken biryani, and crispy fried fish.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Agra Sweets Banjara / Local Tiffin Spots",
      description:
        "A neighbourhood food stop offering Pudi Masala Dosa with podi and ghee, hot kachoris, and North Indian sweets.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Nimrah Café and Bakery",
      description:
        "A nostalgic Irani café destination known for Osmania biscuits, sweet milky Irani chai, and fresh plum cakes.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Chicha's",
      description:
        "A popular Hyderabadi heritage dining destination serving Patthar ka Gosht, Talawa Gosht, and double ka meetha.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Saroornagar Lake",
      description:
        "An expansive urban lake with a landscaped waterfront park, walking tracks, and a calm atmosphere for family outings.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Charminar & Old City Bazaars",
      description:
        "Hyderabad's iconic 16th-century monument surrounded by traditional bangle and pearl markets.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Golconda Fort",
      description:
        "A majestic medieval fortress renowned for acoustic brilliance, grand palaces, fortifications, and panoramic city views.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Birla Mandir",
      description:
        "A white-marble Lord Venkateswara temple on a hillock offering striking architecture and views of Hussain Sagar Lake.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Snow World",
      description:
        "A themed snow park offering sub-zero temperatures, snow slides, alpine-style play areas, and recreational activities for families and children.",
    },
  ],

  "Sawai Mansingh Stadium": [
    {
      category: "Family Stays",
      name: "Treebo Premium Baramasi",
      description:
        "A comfortable budget accommodation with clean private rooms, modern amenities, Wi-Fi, secure surroundings, and central transit access.",
    },
    {
      category: "Family Stays",
      name: "Hotel Arya Niwas",
      description:
        "A peaceful mid-range heritage stay featuring traditional Rajasthani architecture, lawns, vegetarian dining, clean air-conditioned rooms, and secure parking.",
    },
    {
      category: "Family Stays",
      name: "ITC Rajputana, A Luxury Collection Hotel",
      description:
        "A luxury hotel inspired by traditional Rajasthani havelis with grand architecture, upscale rooms, outdoor pool, spa, and fine dining.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Rawat Mishtan Bhandar",
      description:
        "A legendary Jaipur food landmark known for Pyaaz Kachori, mawa kachori, Pudi Masala Dosa, and traditional sweets.",
    },
    {
      category: "Must-Try Local Foods",
      name: "LMB - Laxmi Misthan Bhandar",
      description:
        "A historic Pink City restaurant serving Rajasthani Thali, Dal Baati Churma, ghevar, and paneer gatta curry.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Handi Restaurant",
      description:
        "A celebrated family dining destination offering slow-cooked Laal Maas, chicken tikka butter masala, and tandoori rotis.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Tapri Central",
      description:
        "A popular rooftop café offering kulhad chai, fusion snacks, cheese maggi, bun maska, and Parsi keema pav.",
    },
    {
      category: "Must-Try Local Foods",
      name: "The Forresta Kitchen & Bar",
      description:
        "A family-friendly forest-themed open-air restaurant offering wood-fired pizzas, North Indian curries, and sizzlers.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Albert Hall Museum & Ram Niwas Garden",
      description:
        "Jaipur's historic museum featuring paintings, metalware, an Egyptian mummy, gardens, bird park, and walking tracks.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Birla Mandir & Moti Dungari Ganesh Temple",
      description:
        "A modern white-marble temple complex dedicated to Lord Vishnu and Goddess Lakshmi near the stadium district.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Hawa Mahal & Pink City Bazaars",
      description:
        "The iconic five-storey Palace of Winds with 953 lattice windows, surrounded by Tripolia and Johari Bazaar shopping areas.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "City Palace & Jantar Mantar",
      description:
        "The grand royal residence of the Maharaja of Jaipur paired with Jantar Mantar, the massive 18th-century UNESCO astronomical observatory.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Jal Mahal & Mansagar Lake Promenade",
      description:
        "A scenic Water Palace situated in Mansagar Lake with a lakeside promenade ideal for evening family walks and photographs.",
    },
  ],

  "Shaheed Veer Narayan Singh International Cricket Stadium": [
    {
      category: "Family Stays",
      name: "Hotel O Royal Inn",
      description:
        "A pocket-friendly lodging option with basic private rooms, essential amenities, clean common spaces, secure bedding, and transit access.",
    },
    {
      category: "Family Stays",
      name: "Lemon Tree Hotel, Raipur",
      description:
        "A comfortable mid-range stay with air-conditioned rooms, Wi-Fi, multi-cuisine coffee shop, fitness facilities, and convenient transit connectivity.",
    },
    {
      category: "Family Stays",
      name: "Mayfair Lake Resort",
      description:
        "A luxury lakeside resort with expansive views, upscale rooms, fine dining, spa facilities, secure surroundings, and close proximity to Nava Raipur.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Mamu's Pastry Café",
      description:
        "A popular café offering freshly baked artisanal cakes, chocolate brownies, gourmet coffees, and a relaxed atmosphere.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Babaji Hotel & Restaurant",
      description:
        "A vegetarian destination offering traditional Chhattisgarh thalis with local breads, seasonal vegetables, and regional curries.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Cheif's Kitchen",
      description:
        "Known for Angakar Roti, Faraa, Bafauri, Pudi Masala Dosa, and traditional regional chicken curries.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Vyapar Vihar Street Food Hub",
      description:
        "A lively evening street-food destination offering regional chaat variants, crispy momos, and local street-style rolls.",
    },
    {
      category: "Must-Try Local Foods",
      name: "Nukkad The Café",
      description:
        "A vibrant community café offering loaded cheese fries, thick milkshakes, and wood-fired pizzas.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Nandan Van Jungle Safari",
      description:
        "One of the region's largest man-made jungle safaris, featuring zones for tigers, lions, herbivores, and a large water body.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Purkhouti Muktangan",
      description:
        "A sprawling open-air museum and park showcasing the culture, art, tribal heritage, and traditional lifestyle of Chhattisgarh.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Marine Drive (Teabandh) Raipur",
      description:
        "A scenic waterfront promenade around Teabandh lake featuring walking tracks, musical fountain shows, and snack stalls.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "MM Fun City",
      description:
        "A large water amusement park offering water slides, wave pools, and family entertainment zones.",
    },
    {
      category: "Things to Do Near Stadium",
      name: "Vivekananda Sarovar (Budha Talab)",
      description:
        "A historic central lake featuring a large Swami Vivekananda statue and peaceful landscaped promenade.",
    },
  ],
};

/* =====================================================
   STADIUM FOLDER NAMES
===================================================== */

const stadiumExploreFolders = {
  "Wankhede Stadium": "wankhede",
  "M. Chinnaswamy Stadium": "chinnaswamy",
  "MA Chidambaram Stadium": "m-a-chidambaram",
  "Arun Jaitley Stadium": "arun-jaitley",
  "Eden Gardens": "eden-gardens",
  "Narendra Modi Stadium": "narendra-modi",
  "Rajiv Gandhi International Stadium": "rajiv-gandhi",
  "BRSABVE Cricket Stadium": "ekana",
  "Maharaja Yadavindra Singh International Cricket Stadium":
    "maharaja-yadavindra-singh",
  "Sawai Mansingh Stadium": "sawai-mansingh",
  "Himachal Pradesh Cricket Association Stadium":
    "dharamshala",
  "Barsapara Cricket Stadium": "barsapara",
  "Shaheed Veer Narayan Singh International Cricket Stadium":
    "shaheed-veer-narayana-singh",
};

/* =====================================================
   EXPLORE IMAGES
===================================================== */

const exploreImages = import.meta.glob(
  "/src/ASSETS/explore/*/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const getExploreImages = (stadiumName) => {
  const folder = stadiumExploreFolders[stadiumName];

  if (!folder) {
    return [];
  }

  return Object.entries(exploreImages)
    .filter(([path]) => {
      const normalizedPath = path.replace(/\\/g, "/");

      return normalizedPath.includes(`/explore/${folder}/`);
    })
    .sort(([pathA], [pathB]) => {
      const fileA = pathA.split("/").pop().toLowerCase();
      const fileB = pathB.split("/").pop().toLowerCase();

      return fileA.localeCompare(fileB, undefined, {
        numeric: true,
      });
    })
    .map(([, image]) => image);
};

/* =====================================================
   STADIUMS COMPONENT
===================================================== */

function Stadiums({
  onHome,
  onMatches,
  onTeams,
  onPlayers,
}) {
  const [selectedStadium, setSelectedStadium] =
    useState(null);

  /* =====================================================
     STADIUM INFORMATION VIEW
  ===================================================== */

  if (selectedStadium) {
    const selectedExploreImages =
      getExploreImages(selectedStadium.name);

    const selectedExplorePlaces =
      explorePlaces[selectedStadium.name] || [];

    return (
      <div className="stadiums-page">

        {/* NAVBAR */}

        <nav className="stadiums-navbar">
          <div className="stadiums-nav-links">
            <button
              type="button"
              onClick={onHome}
            >
              Home
            </button>

            <button
              type="button"
              onClick={onMatches}
            >
              Matches
            </button>

            <button
              type="button"
              onClick={onTeams}
            >
              Teams
            </button>

            <button
              type="button"
              onClick={onPlayers}
            >
              Players
            </button>

            <button
              type="button"
              className="stadiums-active"
            >
              Stadiums
            </button>
          </div>
        </nav>

        {/* BACK TO STADIUMS */}

        <div className="stadium-information-back">
          <button
            type="button"
            onClick={() => setSelectedStadium(null)}
          >
            ← Back to Stadiums
          </button>
        </div>

        {/* STADIUM INFORMATION */}

        <section className="stadium-information-page">

          <div className="stadium-information-header">
            <p className="stadiums-small-title">
              IPL & WPL VENUE
            </p>

            <h1>
              {selectedStadium.name}
            </h1>

            <p className="stadium-information-city">
              {selectedStadium.city}
            </p>
          </div>

          {/* IMAGE */}

          <div className="stadium-information-image-wrapper">
            <img
              src={selectedStadium.image}
              alt={selectedStadium.name}
              className="stadium-information-image"
              onError={(e) => {
                e.currentTarget.style.display = "none";

                e.currentTarget.parentElement.classList.add(
                  "stadium-information-image-fallback"
                );
              }}
            />
          </div>

          {/* INFORMATION GRID */}

          <div className="stadium-information-grid">

            {/* ADDRESS */}

            <div className="stadium-information-card">
              <div>
                <h2>
                  Stadium Address
                </h2>

                <p>
                  {selectedStadium.address}
                </p>
              </div>
            </div>

            {/* PARKING */}

            <div className="stadium-information-card">
              <div>
                <h2>
                  Parking
                </h2>

                <p>
                  {selectedStadium.parking}
                </p>
              </div>
            </div>

            {/* PITCH */}

            <div className="stadium-information-card">
              <div>
                <h2>
                  Pitch Information
                </h2>

                <p>
                  {selectedStadium.pitch}
                </p>
              </div>
            </div>

            {/* FACILITIES */}

            <div className="stadium-information-card stadium-facilities-card">
              <div className="stadium-facilities-content">
                <h2>
                  Available Facilities
                </h2>

                <div className="stadium-facilities-list">
                  {selectedStadium.facilities.map(
                    (facility) => (
                      <div
                        className="stadium-facility-item"
                        key={facility}
                      >
                        <span>✓</span>
                        {facility}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              EXPLORE NEARBY
          ================================================= */}

          {selectedExploreImages.length > 0 &&
            selectedExplorePlaces.length > 0 && (
              <section
                style={{
                  width: "100%",
                  marginTop: "50px",
                  padding: "0 10px",
                  boxSizing: "border-box",
                }}
              >

                {/* EXPLORE HEADER */}

                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "35px",
                  }}
                >
                  <p
                    className="stadiums-small-title"
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    EXPLORE NEARBY
                  </p>

                  <h2
                    style={{
                      margin: 0,
                      fontSize: "32px",
                      fontWeight: "700",
                    }}
                  >
                    Places to Visit Near Stadium
                  </h2>

                  <p
                    style={{
                      marginTop: "10px",
                      opacity: 0.8,
                      fontSize: "15px",
                    }}
                  >
                    Explore nearby attractions, food,
                    stays, shopping and entertainment.
                  </p>
                </div>

                {/* CATEGORY SECTIONS */}

                {[
                  "Family Stays",
                  "Must-Try Local Foods",
                  "Things to Do Near Stadium",
                ].map((category) => {

                  const categoryPlaces =
                    selectedExplorePlaces.filter(
                      (place) =>
                        place.category === category
                    );

                  if (categoryPlaces.length === 0) {
                    return null;
                  }

                  return (
                    <div
                      key={category}
                      style={{
                        marginBottom: "45px",
                      }}
                    >

                      <h3
                        style={{
                          margin: "0 0 20px",
                          fontSize: "22px",
                          fontWeight: "700",
                        }}
                      >
                        {category}
                      </h3>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(240px, 1fr))",
                          gap: "24px",
                          width: "100%",
                        }}
                      >

                        {categoryPlaces.map(
                          (place) => {

                            const globalIndex =
                              selectedExplorePlaces.indexOf(
                                place
                              );

                            const image =
                              selectedExploreImages[
                                globalIndex
                              ];

                            return (
                              <div
                                key={`${selectedStadium.name}-${place.name}`}
                                style={{
                                  borderRadius: "16px",
                                  overflow: "hidden",
                                  background: "#111827",
                                  boxShadow:
                                    "0 10px 30px rgba(0,0,0,0.18)",
                                }}
                              >

                                {/* PLACE IMAGE */}

                                <img
                                  src={image}
                                  alt={place.name}
                                  style={{
                                    display: "block",
                                    width: "100%",
                                    height: "220px",
                                    objectFit: "cover",
                                  }}
                                  onError={(e) => {
                                    e.currentTarget.style.display =
                                      "none";
                                  }}
                                />

                                {/* PLACE CONTENT */}

                                <div
                                  style={{
                                    padding:
                                      "18px 18px 20px",
                                  }}
                                >

                                  <p
                                    style={{
                                      margin:
                                        "0 0 8px",
                                      fontSize: "13px",
                                      opacity: 0.65,
                                      fontWeight: "600",
                                      letterSpacing:
                                        "0.5px",
                                    }}
                                  >
                                    {String(
                                      globalIndex + 1
                                    ).padStart(2, "0")}
                                  </p>

                                  <h4
                                    style={{
                                      margin:
                                        "0 0 10px",
                                      fontSize: "18px",
                                      fontWeight: "700",
                                      lineHeight: "1.35",
                                    }}
                                  >
                                    {place.name}
                                  </h4>

                                  <p
                                    style={{
                                      margin: 0,
                                      fontSize: "14px",
                                      lineHeight: "1.65",
                                      opacity: 0.82,
                                    }}
                                  >
                                    {place.description}
                                  </p>

                                </div>
                              </div>
                            );
                          }
                        )}

                      </div>
                    </div>
                  );
                })}

              </section>
            )}

        </section>

        {/* FOOTER */}

        <div className="stadiums-bottom-text">
          Your Match. Your Seat.{" "}
          <span>
            Our Fusion.
          </span>
        </div>
      </div>
    );
  }

  /* =====================================================
     STADIUM LIST VIEW
  ===================================================== */

  return (
    <div className="stadiums-page">

      {/* NAVBAR */}

      <nav className="stadiums-navbar">

        <div
          className="stadiums-logo-section"
          onClick={onHome}
        >
          <img
            src="/cricfusion-logo-transparent.png"
            alt="CricFusion"
          />

          <span>
            CricFusion
          </span>
        </div>

        <div className="stadiums-nav-links">

          <button
            type="button"
            onClick={onHome}
          >
            Home
          </button>

          <button
            type="button"
            className="stadiums-active"
          >
            Stadiums
          </button>

        </div>
      </nav>

      {/* PAGE HEADER */}

      <section className="stadiums-header">

        <p className="stadiums-small-title">
          IPL & WPL VENUES
        </p>

        <h1>
          Cricket <span>Stadiums</span>
        </h1>

        <p className="stadiums-description">
          Explore the iconic stadiums that host IPL and WPL
          matches. Select a stadium to view its venue
          information.
        </p>

        <button
          type="button"
          onClick={onHome}
          className="stadiums-home-button"
        >
          ← Return to Home
        </button>

      </section>

      {/* STADIUM GRID */}

      <section className="stadiums-container">

        <div className="stadiums-grid">

          {stadiums.map(
            (stadium, index) => (

              <div
                className="stadium-card"
                key={stadium.name}
              >

                <div className="stadium-card-image-wrapper">

                  <img
                    src={stadium.image}
                    alt={stadium.name}
                    className="stadium-card-image"
                    onError={(e) => {
                      e.currentTarget.style.display =
                        "none";

                      e.currentTarget.parentElement.classList.add(
                        "stadium-image-fallback"
                      );
                    }}
                  />

                  <div className="stadium-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                </div>

                <div className="stadium-card-content">

                  <p className="stadium-city">
                    {stadium.city}
                  </p>

                  <h2>
                    {stadium.name}
                  </h2>

                  <button
                    type="button"
                    className="stadium-details-button"
                    onClick={() =>
                      setSelectedStadium(stadium)
                    }
                  >
                    View Stadium Details

                    <span>
                      →
                    </span>
                  </button>

                </div>
              </div>
            )
          )}

        </div>
      </section>

      {/* FOOTER TEXT */}

      <div className="stadiums-bottom-text">
        Your Match. Your Seat.{" "}
        <span>
          Our Fusion.
        </span>
      </div>

    </div>
  );
}

export default Stadiums;