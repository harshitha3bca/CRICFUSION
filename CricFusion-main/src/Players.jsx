
import React, { useEffect, useMemo, useState } from "react";
import "./Players.css";

/* =====================================================
   API
===================================================== */

const API_URL = "http://localhost:5000/api";

/* =====================================================
   IPL 2026 PLAYER DATA
===================================================== */

const IPL_PLAYERS = {
  RCB: {
    name: "Royal Challengers Bengaluru",
    shortName: "RCB",
    players: [
      {
        name: "Rajat Patidar",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Virat Kohli",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Devdutt Padikkal",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Phil Salt",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Jitesh Sharma",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Jordan Cox",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Jacob Bethell",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Venkatesh Iyer",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Krunal Pandya",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Bowling All-rounder",
      },
      {
        name: "Tim David",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Power Hitter",
      },
      {
        name: "Romario Shepherd",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace All-rounder",
      },
      {
        name: "Satvik Deswal",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Mangesh Yadav",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Vicky Ostwal",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Kanishk Chouhan",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Bhuvneshwar Kumar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Josh Hazlewood",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Yash Dayal",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Rasikh Dar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Suyash Sharma",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Jacob Duffy",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Abhinandan Singh",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Richard Gleeson",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
    ],
  },

  CSK: {
    name: "Chennai Super Kings",
    shortName: "CSK",
    players: [
      {
        name: "Ruturaj Gaikwad",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "MS Dhoni",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Sanju Samson",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Dewald Brevis",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Sarfaraz Khan",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Kartik Sharma",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Urvil Patel",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Shivam Dube",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Prashant Veer",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "All-rounder",
      },
      {
        name: "Matthew Short",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Aman Khan",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Zak Foulkes",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Macneil Noronha",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Dian Forrester",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Noor Ahmad",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Wrist Spin",
        speciality: "Spin Bowler",
      },
      {
        name: "Rahul Chahar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Matt Henry",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Spencer Johnson",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Akash Madhwal",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Mukesh Choudhary",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Anshul Kamboj",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Gurjapneet Singh",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Shreyas Gopal",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Akeal Hosein",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
    ],
  },

  MI: {
    name: "Mumbai Indians",
    shortName: "MI",
    players: [
      {
        name: "Rohit Sharma",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "Suryakumar Yadav",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Ryan Rickelton",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Quinton de Kock",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Robin Minz",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "N. Tilak Varma",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Danish Malewar",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Hardik Pandya",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Naman Dhir",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Will Jacks",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Corbin Bosch",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Raj Angad Bawa",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Mayank Rawat",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Krish Bhagat",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Mahipal Lomror",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Keshav Maharaj",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Jasprit Bumrah",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Trent Boult",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast Medium",
        speciality: "Swing Bowler",
      },
      {
        name: "Deepak Chahar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Mayank Markande",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Ashwani Kumar",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Raghu Sharma",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Mohammad Izhar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Allah Ghazanfar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Shardul Thakur",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
    ],
  },

  KKR: {
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    players: [
      {
        name: "Ajinkya Rahane",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Rinku Singh",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Angkrish Raghuvanshi",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Manish Pandey",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Rahul Tripathi",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Finn Allen",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Tim Seifert",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Tejasvi Singh",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Luvnith Sisodia",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Cameron Green",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Rachin Ravindra",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Sunil Narine",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Ramandeep Singh",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Anukul Roy",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Sarthak Ranjan",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Daksh Kamra",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "All-rounder",
      },
      {
        name: "Rovman Powell",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Varun Chakaravarthy",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Mystery Spinner",
      },
      {
        name: "Harshit Rana",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Vaibhav Arora",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Blessing Muzarabani",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Kartik Tyagi",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Prashant Solanki",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Navdeep Saini",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Umran Malik",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Saurabh Dubey",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
    ],
  },

  RR: {
    name: "Rajasthan Royals",
    shortName: "RR",
    players: [
      {
        name: "Yashasvi Jaiswal",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Opening Batter",
      },
      {
        name: "Sanju Samson",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Riyan Parag",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Dhruv Jurel",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Shimron Hetmyer",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Shubham Dubey",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Vaibhav Sooryavanshi",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Sam Curran",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Ravindra Jadeja",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Bowling All-rounder",
      },
      {
        name: "Donovan Ferreira",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Jofra Archer",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Sandeep Sharma",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Tushar Deshpande",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Maheesh Theekshana",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Mystery Spinner",
      },
      {
        name: "Wanindu Hasaranga",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Kumar Kartikeya",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Yudhvir Singh",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Kwena Maphaka",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Left-arm Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Nandre Burger",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Left-arm Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Fazalhaq Farooqi",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast Medium",
        speciality: "Swing Bowler",
      },
    ],
  },

  SRH: {
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    players: [
      {
        name: "Travis Head",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "Abhishek Sharma",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Ishan Kishan",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Heinrich Klaasen",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Nitish Kumar Reddy",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Pat Cummins",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowling All-rounder",
      },
      {
        name: "Brydon Carse",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Harshal Patel",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Mohammed Shami",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Fast Bowler",
      },
      {
        name: "Jaydev Unadkat",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Zeeshan Ansari",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Rahul Chahar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Adam Zampa",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Salil Arora",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "RS Ambrish",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
    ],
  },

  DC: {
    name: "Delhi Capitals",
    shortName: "DC",
    players: [
      {
        name: "KL Rahul",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Faf du Plessis",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Abishek Porel",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Karun Nair",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Sameer Rizvi",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Axar Patel",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Bowling All-rounder",
      },
      {
        name: "Ashutosh Sharma",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Vipraj Nigam",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Mitchell Starc",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Kuldeep Yadav",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Chinaman",
        speciality: "Spin Bowler",
      },
      {
        name: "Mukesh Kumar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "T Natarajan",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Yorker Specialist",
      },
      {
        name: "Dushmantha Chameera",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Tristan Stubbs",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Donovan Ferreira",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
    ],
  },

  PBKS: {
    name: "Punjab Kings",
    shortName: "PBKS",
    players: [
      {
        name: "Shreyas Iyer",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Prabhsimran Singh",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Priyansh Arya",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Harnoor Pannu",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Nehal Wadhera",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Shashank Singh",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Finisher",
      },
      {
        name: "Marcus Stoinis",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Marco Jansen",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Azmatullah Omarzai",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Musheer Khan",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Suryansh Shedge",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Cooper Connolly",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Batting All-rounder",
      },
      {
        name: "Mitch Owen",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Harpreet Brar",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Arshdeep Singh",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Yuzvendra Chahal",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Lockie Ferguson",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Xavier Bartlett",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Ben Dwarshuis",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Pravin Dubey",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Vyshak Vijaykumar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Yash Thakur",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Vishal Nishad",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
    ],
  },

  GT: {
    name: "Gujarat Titans",
    shortName: "GT",
    players: [
      {
        name: "Shubman Gill",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "Sai Sudharsan",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Jos Buttler",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Tom Banton",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Kumar Kushagra",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Anuj Rawat",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Glenn Phillips",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Power Hitter",
      },
      {
        name: "Connor Esterhuizen",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Rahul Tewatia",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Finisher",
      },
      {
        name: "Rashid Khan",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Washington Sundar",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Nishant Sindhu",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Jason Holder",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Jayant Yadav",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Mohammed Siraj",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Kagiso Rabada",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Prasidh Krishna",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Ishant Sharma",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Arshad Khan",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Gurnoor Singh Brar",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Manav Suthar",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Kulwant Khejroliya",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Luke Wood",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Left-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Ashok Sharma",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
    ],
  },

  LSG: {
    name: "Lucknow Super Giants",
    shortName: "LSG",
    players: [
      {
        name: "Rishabh Pant",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Nicholas Pooran",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Josh Inglis",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Matthew Breetzke",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Aiden Markram",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Ayush Badoni",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Mitchell Marsh",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Abdul Samad",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Shahbaz Ahamad",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Arshin Kulkarni",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace All-rounder",
      },
      {
        name: "George Linde",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Wanindu Hasaranga",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Mohammad Shami",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast Medium",
        speciality: "Fast Bowler",
      },
      {
        name: "Avesh Khan",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Mayank Yadav",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Anrich Nortje",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Mohsin Khan",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "M. Siddharth",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Digvesh Singh",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Akash Singh",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Prince Yadav",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Arjun Tendulkar",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Naman Tiwari",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Fast Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Akshat Raghuwanshi",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Mukul Choudhary",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
    ],
  },
};

/* =====================================================
   WPL 2026 PLAYER DATA
===================================================== */

const WPL_PLAYERS = {
  MI: {
    name: "Mumbai Indians",
    shortName: "MI",
    players: [
      {
        name: "Harmanpreet Kaur",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Hayley Matthews",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Nat Sciver-Brunt",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Amelia Kerr",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Yastika Bhatia",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Amanjot Kaur",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "G Kamalini",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Nicola Carey",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Rahila Firdous",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Sanskriti Gupta",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Milly Illingworth",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Shabnim Ismail",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Fast",
        speciality: "Fast Bowler",
      },
      {
        name: "Saika Ishaque",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Pooja Vastrakar",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
    ],
  },

  DC: {
    name: "Delhi Capitals",
    shortName: "DC",
    players: [
      {
        name: "Jemimah Rodrigues",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Shafali Verma",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "Annabel Sutherland",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Marizanne Kapp",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Niki Prasad",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "All-rounder",
      },
      {
        name: "Taniyaa Bhatia",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Lucy Hamilton",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Left-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Chinelle Henry",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Jess Jonassen",
        role: "All-rounder",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin All-rounder",
      },
      {
        name: "Minnu Mani",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Titas Sadhu",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Arundhati Reddy",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Shikha Pandey",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
    ],
  },

  RCB: {
    name: "Royal Challengers Bengaluru",
    shortName: "RCB",
    players: [
      {
        name: "Smriti Mandhana",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Opening Batter",
      },
      {
        name: "Richa Ghosh",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Ellyse Perry",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Sophie Devine",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Power Hitter",
      },
      {
        name: "Georgia Wareham",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Grace Harris",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Nadine de Klerk",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace All-rounder",
      },
      {
        name: "Lauren Bell",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Renuka Singh",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
      {
        name: "Shreyanka Patil",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Kanika Ahuja",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Sneh Rana",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Prema Rawat",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
    ],
  },

  UPW: {
    name: "UP Warriorz",
    shortName: "UPW",
    players: [
      {
        name: "Shweta Sehrawat",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Top-order Batter",
      },
      {
        name: "Alyssa Healy",
        role: "Wicketkeeper-Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Tahlia McGrath",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Batting All-rounder",
      },
      {
        name: "Grace Harris",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Power Hitter",
      },
      {
        name: "Deepti Sharma",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Spin All-rounder",
      },
      {
        name: "Harleen Deol",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Deandra Dottin",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Power Hitter",
      },
      {
        name: "Sophie Ecclestone",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Kranti Gaud",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Rajeshwari Gayakwad",
        role: "Bowler",
        batting: "Left-hand Bat",
        bowling: "Slow Left-arm Orthodox",
        speciality: "Spin Bowler",
      },
      {
        name: "Asha Sobhana",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Leg Break",
        speciality: "Spin Bowler",
      },
      {
        name: "Lauren Bell",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
    ],
  },

  GG: {
    name: "Gujarat Giants",
    shortName: "GG",
    players: [
      {
        name: "Ashleigh Gardner",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Batting All-rounder",
      },
      {
        name: "Beth Mooney",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Laura Wolvaardt",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Opening Batter",
      },
      {
        name: "Phoebe Litchfield",
        role: "Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Top-order Batter",
      },
      {
        name: "Sophie Devine",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Power Hitter",
      },
      {
        name: "Yastika Bhatia",
        role: "Wicketkeeper-Batter",
        batting: "Left-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Wicketkeeper Batter",
      },
      {
        name: "Kanika Ahuja",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Off Break",
        speciality: "Middle-order Batter",
      },
      {
        name: "Bharti Fulmali",
        role: "Batter",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Middle-order Batter",
      },
      {
        name: "Deandra Dottin",
        role: "All-rounder",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Power Hitter",
      },
      {
        name: "Titas Sadhu",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Kashvee Gautam",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Pace Bowler",
      },
      {
        name: "Jintimani Kalita",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium",
        speciality: "Pace Bowler",
      },
      {
        name: "Meghna Singh",
        role: "Bowler",
        batting: "Right-hand Bat",
        bowling: "Right-arm Medium Fast",
        speciality: "Swing Bowler",
      },
    ],
  },
};

/* =====================================================
   TEAM LOGOS
===================================================== */

const TEAM_LOGOS = {
  IPL: {
    RCB: "/assets/teams/rcb.png",
    CSK: "/assets/teams/csk.png",
    MI: "/assets/teams/mi.png",
    KKR: "/assets/teams/kkr.png",
    RR: "/assets/teams/rr.png",
    SRH: "/assets/teams/srh.png",
    DC: "/assets/teams/dc.png",
    PBKS: "/assets/teams/pbks.png",
    GT: "/assets/teams/gt.png",
    LSG: "/assets/teams/lsg.png",
  },

  WPL: {
    MI: "/assets/teams/mi-wpl.png",
    DC: "/assets/teams/dc-wpl.png",
    RCB: "/assets/teams/rcb-wpl.png",
    UPW: "/assets/teams/upw-wpl.png",
    GG: "/assets/teams/gg-wpl.png",
  },
};

/* =====================================================
   PLAYER CARD
===================================================== */

function PlayerCard({ player, index }) {
  const initials = player.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="player-card">
      <div className="player-card-glow"></div>

      <div className="player-number">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="player-avatar">
        <span>{initials}</span>
      </div>

      <div className="player-main">
        <h2>{player.name}</h2>

        <div className="player-role">
          {player.role}
        </div>

        <div className="player-info-grid">
          <div className="player-info">
            <span>Batting Style</span>
            <strong>{player.batting}</strong>
          </div>

          <div className="player-info">
            <span>Bowling Style</span>
            <strong>{player.bowling}</strong>
          </div>

          <div className="player-info player-speciality">
            <span>Specialisation</span>
            <strong>{player.speciality}</strong>
          </div>
        </div>
      </div>
    </article>
  );
}

/* =====================================================
   PLAYERS PAGE
===================================================== */

function Players({
  onHome,
  onTeams,
  onMatches,
  onStadiums,
  selectedTeam = null,
}) {
  const initialLeague =
    selectedTeam?.league || "IPL";

  const initialTeam =
    selectedTeam?.shortName || null;

  const [activeLeague, setActiveLeague] =
    useState(initialLeague);

  const [selectedTeamCode, setSelectedTeamCode] =
    useState(initialTeam);

  const [searchTerm, setSearchTerm] =
    useState("");

  /* =====================================================
     DATABASE TEAM / PLAYER STATE
  ===================================================== */

  const [dbTeams, setDbTeams] = useState([]);
  const [dbPlayers, setDbPlayers] = useState([]);
  const [playersLoading, setPlayersLoading] = useState(false);

  /* =====================================================
     LOAD TEAMS FROM DATABASE
  ===================================================== */

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const response = await fetch(
          `${API_URL}/teams`
        );

        if (!response.ok) {
          throw new Error(
            "Failed to load teams"
          );
        }

        const data = await response.json();

        /* =================================================
           SUPPORT ALL COMMON TEAM RESPONSE FORMATS
        ================================================= */

        const teams = Array.isArray(data)
          ? data
          : data.teams ||
            data.data ||
            [];

        setDbTeams(teams);
      } catch (error) {
        console.warn(
          "Unable to load teams from backend:",
          error
        );

        setDbTeams([]);
      }
    };

    loadTeams();
  }, []);

  const playerData =
    activeLeague === "IPL"
      ? IPL_PLAYERS
      : WPL_PLAYERS;

  const teamCodes =
    Object.keys(playerData);

  const currentTeam =
    selectedTeamCode &&
    playerData[selectedTeamCode]
      ? playerData[selectedTeamCode]
      : null;

  /* =====================================================
     FIND DATABASE TEAM AND LOAD DATABASE PLAYERS
  ===================================================== */

  useEffect(() => {
    const loadDatabasePlayers = async () => {
      if (
        !selectedTeamCode ||
        !activeLeague
      ) {
        setDbPlayers([]);
        return;
      }

      try {
        setPlayersLoading(true);

        const team = dbTeams.find(
          (item) =>
            item.shortName?.toUpperCase() ===
              selectedTeamCode.toUpperCase() &&
            item.tournamentType?.toUpperCase() ===
              activeLeague.toUpperCase()
        );

        if (!team?._id) {
          setDbPlayers([]);
          return;
        }

        const response = await fetch(
          `${API_URL}/players/team/${team._id}`
        );

        if (!response.ok) {
          throw new Error(
            "Failed to load database players"
          );
        }

        const data = await response.json();

        /* =================================================
           SUPPORT ALL COMMON PLAYER RESPONSE FORMATS
        ================================================= */

        const players = Array.isArray(data)
          ? data
          : data.players ||
            data.data ||
            [];

        const normalizedPlayers =
          players.map(
            (player) => ({
              id: player._id,

              name: player.name,

              role: player.role,

              batting:
                player.battingStyle || "",

              bowling:
                player.bowlingStyle || "",

              speciality:
                player.speciality || "",

              isDatabasePlayer: true,
            })
          );

        setDbPlayers(normalizedPlayers);
      } catch (error) {
        console.warn(
          "Unable to load database players:",
          error
        );

        setDbPlayers([]);
      } finally {
        setPlayersLoading(false);
      }
    };

    loadDatabasePlayers();
  }, [
    dbTeams,
    selectedTeamCode,
    activeLeague,
  ]);

  /* =====================================================
     MERGE STATIC + DATABASE PLAYERS
  ===================================================== */

  const mergedPlayers = useMemo(() => {
    if (!currentTeam) {
      return [];
    }

    const staticPlayers =
      currentTeam.players || [];

    const additionalPlayers =
      dbPlayers.filter(
        (dbPlayer) =>
          !staticPlayers.some(
            (staticPlayer) =>
              staticPlayer.name
                ?.trim()
                .toLowerCase() ===
              dbPlayer.name
                ?.trim()
                .toLowerCase()
          )
      );

    return [
      ...staticPlayers,
      ...additionalPlayers,
    ];
  }, [
    currentTeam,
    dbPlayers,
  ]);

  /* =====================================================
     FILTER PLAYERS
  ===================================================== */

  const filteredPlayers = useMemo(() => {
    if (!currentTeam) return [];

    const search =
      searchTerm.trim().toLowerCase();

    if (!search) {
      return mergedPlayers;
    }

    return mergedPlayers.filter(
      (player) =>
        player.name
          .toLowerCase()
          .includes(search) ||
        player.role
          .toLowerCase()
          .includes(search) ||
        player.batting
          .toLowerCase()
          .includes(search) ||
        player.bowling
          .toLowerCase()
          .includes(search) ||
        player.speciality
          .toLowerCase()
          .includes(search)
    );
  }, [
    currentTeam,
    mergedPlayers,
    searchTerm,
  ]);

  const handleLeagueChange = (league) => {
    setActiveLeague(league);
    setSearchTerm("");
    setSelectedTeamCode(null);
    setDbPlayers([]);
  };

  const handleTeamChange = (teamCode) => {
    setSelectedTeamCode(teamCode);
    setSearchTerm("");
    setDbPlayers([]);
  };

  return (
    <div className="players-page">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="players-navbar">

        <button
          type="button"
          className="players-logo"
          onClick={onHome}
        >
          <img
            src="/cricfusion-logo-transparent.png"
            alt="CricFusion"
          />

          <span>
            Cric<span>Fusion</span>
          </span>
        </button>

        <div className="players-nav-links">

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
            className="active"
          >
            Players
          </button>

          <button
            type="button"
            onClick={onStadiums}
          >
            Stadiums
          </button>

        </div>
      </nav>

      {/* =================================================
          HEADER
      ================================================= */}

      <section className="players-header">

        <span className="players-label">
          CRICFUSION • PLAYERS
        </span>

        <h1>
          IPL & WPL{" "}
          <span>Players</span>
        </h1>

        <p>
          Explore player roles, batting styles,
          bowling styles and specialisations.
        </p>

      </section>

      {/* =================================================
          LEAGUE SWITCH
      ================================================= */}

      <div className="players-league-switch">

        <button
          type="button"
          className={
            activeLeague === "IPL"
              ? "selected"
              : ""
          }
          onClick={() =>
            handleLeagueChange("IPL")
          }
        >
          IPL 2026
        </button>

        <button
          type="button"
          className={
            activeLeague === "WPL"
              ? "selected"
              : ""
          }
          onClick={() =>
            handleLeagueChange("WPL")
          }
        >
          WPL 2026
        </button>

      </div>

      {/* =================================================
          TEAM SELECTOR
      ================================================= */}

      <section className="player-team-selector">

        <div className="selector-heading">
          <span>Select Team</span>

          <strong>
            {activeLeague} Teams
          </strong>
        </div>

        <div className="player-team-buttons">

          {teamCodes.map((teamCode) => {

            const team =
              playerData[teamCode];

            return (
              <button
                type="button"
                key={teamCode}
                className={
                  selectedTeamCode === teamCode
                    ? "team-select-btn selected"
                    : "team-select-btn"
                }
                onClick={() =>
                  handleTeamChange(teamCode)
                }
              >

                <div className="team-select-logo">

                  <img
                    src={
                      TEAM_LOGOS[
                        activeLeague
                      ][teamCode]
                    }
                    alt={team.name}
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />

                </div>

                <div>
                  <strong>
                    {team.shortName}
                  </strong>

                  <span>
                    {team.name}
                  </span>
                </div>

              </button>
            );
          })}

        </div>
      </section>

      {/* =================================================
          SELECTED TEAM
      ================================================= */}

      {currentTeam && (
        <>
          <section className="selected-team-header">

            <div className="selected-team-logo">

              <img
                src={
                  TEAM_LOGOS[
                    activeLeague
                  ][selectedTeamCode]
                }
                alt={currentTeam.name}
                onError={(event) => {
                  event.currentTarget.style.display =
                    "none";
                }}
              />

            </div>

            <div className="selected-team-title">

              <span>
                {activeLeague} 2026
              </span>

              <h2>
                {currentTeam.name}
              </h2>

              <p>
                {mergedPlayers.length} players
                • Complete player profiles
              </p>

            </div>

          </section>

          {/* =================================================
              SEARCH
          ================================================= */}

          <div className="players-search">

            <span className="search-symbol">
              ⌕
            </span>

            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value
                )
              }
              placeholder="Search player, role or speciality..."
            />

            {searchTerm && (
              <button
                type="button"
                className="clear-player-search"
                onClick={() =>
                  setSearchTerm("")
                }
              >
                ×
              </button>
            )}

          </div>

          {/* =================================================
              PLAYER COUNT
          ================================================= */}

          <div className="players-count">

            <span>
              {currentTeam.shortName}
            </span>

            <strong>
              {filteredPlayers.length} Players
            </strong>

          </div>

          {/* =================================================
              PLAYER GRID
          ================================================= */}

          <main className="players-container">

            {playersLoading &&
            dbPlayers.length === 0 ? (
              <div className="no-players">
                <h2>
                  Loading players...
                </h2>

                <p>
                  Fetching the latest team
                  player details.
                </p>
              </div>
            ) : filteredPlayers.length === 0 ? (

              <div className="no-players">

                <h2>
                  No players found
                </h2>

                <p>
                  Try searching with another
                  player name or role.
                </p>

              </div>

            ) : (

              <div className="players-grid">

                {filteredPlayers.map(
                  (player, index) => (
                    <PlayerCard
                      key={
                        player.id ||
                        player.name
                      }
                      player={player}
                      index={index}
                    />
                  )
                )}

              </div>

            )}

          </main>
        </>
      )}

      {!currentTeam && (
        <section className="players-empty-state">

          <div className="empty-icon">
            CF
          </div>

          <h2>
            Select a team
          </h2>

          <p>
            Choose an IPL or WPL team above
            to view its complete player details.
          </p>

        </section>
      )}

      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="players-footer-text">
        <span>YOUR TEAM.</span>
        <strong>YOUR PLAYERS.</strong>
        <span>OUR FUSION.</span>
      </div>

    </div>
  );
}

export default Players;
