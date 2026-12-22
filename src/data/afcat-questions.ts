export type AfcatQuestion = {
  id: number;
  topic: string;
  source: string;
  number: number;
  kind: "PYQ" | "Practice";
  question: string;
  options: string[];
};

export const AFCAT_QUESTIONS: AfcatQuestion[] = [
  {
    "id": 1,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 1,
    "kind": "PYQ",
    "question": "The difference between compound interest and simple interest accrued on an amount at the end of 3rd year at a rate of 10% is 77.5 rupees. What is amount?",
    "options": [
      "2600",
      "2500",
      "2800",
      "2950"
    ]
  },
  {
    "id": 2,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 2,
    "kind": "PYQ",
    "question": "A person sells two horses for rupees 1200/ each. On the first at a profit of 20% and second at a loss of 20%. The overall profit/loss in percentage is__ ?",
    "options": [
      "4% loss",
      "4% profit",
      "5% loss",
      "5% profit"
    ]
  },
  {
    "id": 3,
    "topic": "Average",
    "source": "2018 II",
    "number": 3,
    "kind": "PYQ",
    "question": "The average of 5/16 and 3/8 is__?",
    "options": [
      "0.5425",
      "0.2585",
      "0.3475",
      "0.4385"
    ]
  },
  {
    "id": 4,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Efficiency of A, B and C is in the ratio 4:5:6. What is the ratio of the time in which they complete the work?",
    "options": [
      "5:4:3",
      "15:12:10",
      "15:10:12",
      "10:12:15"
    ]
  },
  {
    "id": 5,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Someone purchase 5 dozen of egg in ` 100. Out of which 20% eggs were found broken. At what rate he should sell eggs so that he gets 10% profit?",
    "options": [
      "2.29",
      "3.25",
      "2.75",
      "3.75"
    ]
  },
  {
    "id": 6,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 6,
    "kind": "PYQ",
    "question": "A bank give 16% interest per annum compounded semi annually. What interest a man get on amount of ` 10000 in 2 years?",
    "options": [
      "12665",
      "13205",
      "14515",
      "13605"
    ]
  },
  {
    "id": 7,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Find the value of 0.0081 + 0.0064 ?",
    "options": [
      "0.27",
      "0.7",
      "0.17",
      "0.4"
    ]
  },
  {
    "id": 8,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 8,
    "kind": "PYQ",
    "question": "16 0.18 Find the value of 216 × 16 ?",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ]
  },
  {
    "id": 9,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 9,
    "kind": "PYQ",
    "question": "If there is 25% increase in the cost of sugar by what % consumption should be decreased in order to maintain expenditure?",
    "options": [
      "25%",
      "20%",
      "32.5%",
      "15%"
    ]
  },
  {
    "id": 10,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Average marks of a class are 70. If average marks of fail students are 40 and pass students are 80 marks. Find percentage of pass students?",
    "options": [
      "25%",
      "50%",
      "65%",
      "75%"
    ]
  },
  {
    "id": 11,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 11,
    "kind": "PYQ",
    "question": "The population of a village increase 5% per annum. It's population at the end of 2016 was 1852200. What was its population in 2014?",
    "options": [
      "1680000",
      "1640000",
      "1720000",
      "1560000"
    ]
  },
  {
    "id": 12,
    "topic": "Mixture and Alligation",
    "source": "2018 II",
    "number": 12,
    "kind": "PYQ",
    "question": "250 ml of mixture contains milk and water in the ratio of 7:2. How much more milk must be added to get a new mixture containing milk and water in the ratio of 4:1?",
    "options": [
      "50 ml",
      "42 ml",
      "28 ml",
      "32 ml"
    ]
  },
  {
    "id": 13,
    "topic": "Problems on Ages",
    "source": "2018 II",
    "number": 13,
    "kind": "PYQ",
    "question": "The average age of 25 students is 16years. If a teacher is added the average age becomes 18 years. What is the age of teacher?",
    "options": [
      "68 years",
      "62 years",
      "64 years",
      "70 years"
    ]
  },
  {
    "id": 14,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 14,
    "kind": "PYQ",
    "question": "A and B can do a piece of work in 10 days. B and C can do it in 12 days. A and C can do it in 15 days. How long will A take to do it alone?",
    "options": [
      "20 days",
      "24 days",
      "30 days",
      "40 days"
    ]
  },
  {
    "id": 15,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 15,
    "kind": "PYQ",
    "question": "If 3(a +8) = 27 (2a +1) , then find 'a'?",
    "options": [
      "1",
      "0",
      "–1",
      "0.5"
    ]
  },
  {
    "id": 16,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2018 II",
    "number": 16,
    "kind": "PYQ",
    "question": "A bus started its journey from Pune and reached Mumbai in 44 minutes at its average speed of 50 km/hr. If the average speed of the bus is increased by 5km/hour, how much time will it take to cover the same distance?",
    "options": [
      "40 minutes",
      "38minutes",
      "36 minutes",
      "31minutes"
    ]
  },
  {
    "id": 17,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 17,
    "kind": "PYQ",
    "question": "The price of onions has been increased by 50% in order to keep the expenditure on onions the same, the percentage of reduction in consumption has to be. 1 3",
    "options": [
      "50%",
      "33",
      "33%",
      "30%"
    ]
  },
  {
    "id": 18,
    "topic": "Number System and Divisibility",
    "source": "2019 II",
    "number": 1,
    "kind": "PYQ",
    "question": "In an examination, a student was asked to find 3 of a certain 14 3 of it. His answer was 150 4 more than the correct answer. Find the number.",
    "options": [
      "180",
      "280",
      "380",
      "480"
    ]
  },
  {
    "id": 19,
    "topic": "Number System and Divisibility",
    "source": "2019 II",
    "number": 2,
    "kind": "PYQ",
    "question": "The whole number which is a multiple of every number is",
    "options": [
      "0",
      "1",
      "There is no such number",
      "None of these"
    ]
  },
  {
    "id": 20,
    "topic": "HCF and LCM",
    "source": "2019 II",
    "number": 3,
    "kind": "PYQ",
    "question": "Highest common factor of 42 and 162 is ___.",
    "options": [
      "6",
      "4",
      "12",
      "2"
    ]
  },
  {
    "id": 21,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 4,
    "kind": "PYQ",
    "question": "The ratio between two numbers is 3 : 4. If each number is increased by 6 the ratio becomes 4 : 5. The difference between the numbers is",
    "options": [
      "1",
      "3",
      "6",
      "8"
    ]
  },
  {
    "id": 22,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 5,
    "kind": "PYQ",
    "question": "The population of a town is 145530. If it increases at the rate of 5% per annum, what was it 2 yr ago?",
    "options": [
      "132000",
      "142000",
      "136000",
      "139000"
    ]
  },
  {
    "id": 23,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 6,
    "kind": "PYQ",
    "question": "Gabbar kidnapped Basanti and placed him a tunnel which has a length of 500 m. He tied her from 200 m distance from rarer side. Veeru heroically saved Basanti and at the same time a train was approaching the tunnel. They ran at a speed of 10m/s to the nearer end and missed the collision very closely. Find the speed of the train (in km/hr).",
    "options": [
      "25",
      "70",
      "90",
      "80"
    ]
  },
  {
    "id": 24,
    "topic": "Number System and Divisibility",
    "source": "2019 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Marshall, Randy and Roger have some coins. Marshall’s 5 times coin is equal with Randy’s 8 times coin. Marshall’s 8 times coin is equal with Roger’s 5 times coin. Find the minimum coin the three have in total.",
    "options": [
      "21",
      "129",
      "90",
      "None of these"
    ]
  },
  {
    "id": 25,
    "topic": "Simple and Compound Interest",
    "source": "2019 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Someone borrowed 7000 at some interest rate for 3 years and after 3 years he again borrowed 3000 with same rate . If he end up giving simple interest of 4615 after 8 years then what was his interest rate?",
    "options": [
      "6.5%",
      "7.2%",
      "7.8%",
      "None of these"
    ]
  },
  {
    "id": 26,
    "topic": "Boats and Streams",
    "source": "2019 II",
    "number": 11,
    "kind": "PYQ",
    "question": "A boat takes 22 hours to go downstream from point A to point B then to point C (which is midway between A and B), find the distance between A and B if speed of boat in still water is 16 km/hr and that of stream is 4 km/hr ?",
    "options": [
      "200 km",
      "120 km",
      "240 km",
      "None of these"
    ]
  },
  {
    "id": 27,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 12,
    "kind": "PYQ",
    "question": "A man earns a commission at 10%. When he sells product of value more than 20k, he earns bonus of extra 5% on the excess of sales above 20000, if he earned 2600 total commission, find bonus amount?",
    "options": [
      "400",
      "200",
      "600",
      "800"
    ]
  },
  {
    "id": 28,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Alok’s office is 100 km from his home. Once he started late from his home by 1 hour. He increased his speed by 5kph and reached office on time, find his changed speed.",
    "options": [
      "18 kmph",
      "20 kmph",
      "24 kmph",
      "None of these"
    ]
  },
  {
    "id": 29,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 14,
    "kind": "PYQ",
    "question": "A man daily goes to temple which is 4km away from his home at a speed of 4kph. Once he decided to take his dog with him . The dog reached the temple and returned back to his owner then turn back again and ran towards temple, this goes on and on. Find the distance covered by dog in the direction of temple if the speed of dog is 8kph.",
    "options": [
      "5.5 km",
      "6 km",
      "6.5 km",
      "None of these"
    ]
  },
  {
    "id": 30,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 15,
    "kind": "PYQ",
    "question": "A train has 7 compartments and two compartments have not same number of passengers. Average number of passengers is 15. And no compartment has number of passengers more than the average number of passenger. except compartments 7th. Find the least number of passengers in 7th compartment.",
    "options": [
      "30",
      "32",
      "35",
      "None of these"
    ]
  },
  {
    "id": 31,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 17,
    "kind": "PYQ",
    "question": "6 boys and 3 men can do 5 times the work done by 1 man and 1 boy in an hour. Calculate the ratio of work done by men and boy?",
    "options": [
      "2:1",
      "1:2",
      "2:3",
      "None of these"
    ]
  },
  {
    "id": 32,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 18,
    "kind": "PYQ",
    "question": "A can finish a work in 20 days. A works for 5 days and leave, then B finish the remaining work in 10 days. How much time will be required to do the work if both A and B work together?",
    "options": [
      "7 days",
      "8 days",
      "8.5 days",
      "9 days"
    ]
  },
  {
    "id": 33,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 1,
    "kind": "PYQ",
    "question": "Car A is travelling at 60 kmph towards northwest creating an angle 420 to north and Car B is travelling towards South West at 80 kmph creating an angle 480 degree to South. Both are started from same point. Find distance between A and B after one hour?",
    "options": [
      "100 km",
      "120 km",
      "150 km",
      "90 km"
    ]
  },
  {
    "id": 34,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 2,
    "kind": "PYQ",
    "question": "Average age of n students who promoted in class VIII is Y years. Three more students included in class whose ages are Y-1, Y-2 and Y+3 years. Find their average age when they promoted in class Xth.",
    "options": [
      "Y",
      "Y-3",
      "Y+2",
      "Y+5"
    ]
  },
  {
    "id": 35,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 3,
    "kind": "PYQ",
    "question": "Difference between two stations X and Y is 500 km one train starting from X move toward Y with 20 km/h and another train move toward X from Y with the speed 30km/h. What is the distance of the point where both train cross each other from point X.",
    "options": [
      "400 km",
      "200 km",
      "300 km",
      "100 km"
    ]
  },
  {
    "id": 36,
    "topic": "Average",
    "source": "2019 I",
    "number": 4,
    "kind": "PYQ",
    "question": "The average monthly rainfall is 2.7inch, the average of first 7 months rainfall is 1.1 less than the average of yearly rainfall and rainfall of other four months is 20.3 what is the average rainfall of the last month?",
    "options": [
      "0.9",
      "10",
      "2.1",
      "1.3"
    ]
  },
  {
    "id": 37,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 I",
    "number": 5,
    "kind": "PYQ",
    "question": "X, Y and Z have some monkey in the ratio 4:3:8. If 2 monkey run away from X and 4 monkey run away Z than the ratio become 3:3:8 how many monkey they initially had?",
    "options": [
      "10",
      "20",
      "40",
      "30"
    ]
  },
  {
    "id": 38,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 6,
    "kind": "PYQ",
    "question": "A is 5 times efficient as of B. A completes a piece of work in 60 days less than B, how many time will they take individually?",
    "options": [
      "15 days,75 days",
      "13 days, 65 days",
      "15 days, 60 days",
      "17 days, 85 days"
    ]
  },
  {
    "id": 39,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 7,
    "kind": "PYQ",
    "question": "A man bought watch and pen-drive at 1564 each. And one sold for 23% profit and other sold for 23% loss. What is overall profit or loss?",
    "options": [
      "0%",
      "23%",
      "46%",
      "0%"
    ]
  },
  {
    "id": 40,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 8,
    "kind": "PYQ",
    "question": "While selling, a businessman allows 40% discount on the marked price and there is a loss of 30%. If it is sold at the marked price, profit per cent will be –",
    "options": [
      "10%",
      "20%",
      "16.68%",
      "16.25%"
    ]
  },
  {
    "id": 41,
    "topic": "Average",
    "source": "2019 I",
    "number": 9,
    "kind": "PYQ",
    "question": "The average salary of all the staff in an office of a corporate house is Rs. 5,000. The average salary of the officers is Rs. 14,000 and that of the rest is Rs. 4,000. If the total number of staff is 500, the number of officers is–",
    "options": [
      "10",
      "15",
      "25",
      "50"
    ]
  },
  {
    "id": 42,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 10,
    "kind": "PYQ",
    "question": "60% of the cost price of an article is equal to 50% of its selling price. Then the percentage of profit or loss on the cost price is2 % profit 3",
    "options": [
      "20% loss",
      "16",
      "20% profit",
      "10% loss"
    ]
  },
  {
    "id": 43,
    "topic": "Average",
    "source": "2019 I",
    "number": 11,
    "kind": "PYQ",
    "question": "There are in all, 10 balls; some of them are red and the others white. The average cost of all balls is Rs. 28. If the average cost of red balls is Rs. 25 and that of white balls is Rs. 30, the number of white balls is:",
    "options": [
      "3",
      "5",
      "6",
      "7"
    ]
  },
  {
    "id": 44,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 12,
    "kind": "PYQ",
    "question": "Either 8 men or 17 women can paint a house in 33 days. The number of days required to paint three such houses by 12 men and 24 women working at the same rate is :",
    "options": [
      "44",
      "43",
      "34",
      "66"
    ]
  },
  {
    "id": 45,
    "topic": "Number System and Divisibility",
    "source": "2019 I",
    "number": 16,
    "kind": "PYQ",
    "question": "5 : 125 : : 7 : ? 1",
    "options": [
      "343",
      "512 2 -2",
      "243",
      "729"
    ]
  },
  {
    "id": 46,
    "topic": "Mixture and Alligation",
    "source": "2019 I",
    "number": 17,
    "kind": "PYQ",
    "question": "An alloy contains copper, zinc and nickel in the ratio of 5 : 3 : 2. The quantity of nickel in kg that must be added to 100 kg of this alloy to have the new ratio 5 : 3 : 3 is",
    "options": [
      "8",
      "10",
      "12",
      "15"
    ]
  },
  {
    "id": 47,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 18,
    "kind": "PYQ",
    "question": "The ratio of the ages of Ram and Rahim 10 years ago was 1 : 3. The ratio of their ages five years hence will be 2 : 3. Then the ratio of their present ages is",
    "options": [
      "1 : 2",
      "3 : 5",
      "3 : 4",
      "2 : 5"
    ]
  },
  {
    "id": 48,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 1,
    "kind": "PYQ",
    "question": "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is?",
    "options": [
      "15",
      "16",
      "18",
      "25"
    ]
  },
  {
    "id": 49,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 2,
    "kind": "PYQ",
    "question": "In a certain store, the profit is 320% of the cost. If the cost increases by 25% but the selling price remains constant, approximately what percentage of the selling price is the profit?",
    "options": [
      "30%",
      "70%",
      "100%",
      "250%"
    ]
  },
  {
    "id": 50,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 3,
    "kind": "PYQ",
    "question": "If A = x% of y and B = y% of x, then which of the following is true?",
    "options": [
      "A is smaller than B.",
      "A is greater than B",
      "None of these",
      "If x is smaller than y, then A is greater than B."
    ]
  },
  {
    "id": 51,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 4,
    "kind": "PYQ",
    "question": "If 20% of a = b, then b% of 20 is the same as:",
    "options": [
      "4% of a",
      "5% of a",
      "20% of a",
      "None of these"
    ]
  },
  {
    "id": 52,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 5,
    "kind": "PYQ",
    "question": "Seats for Mathematics, Physics and Biology in a school are in the ratio 5 : 7 : 8. There is a proposal to increase these seats by 40%, 50% and 75% respectively. What will be the ratio of increased seats?",
    "options": [
      "2 : 3 : 4",
      "6 : 7 : 8",
      "6 : 8 : 9",
      "None of these"
    ]
  },
  {
    "id": 53,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 6,
    "kind": "PYQ",
    "question": "Salaries of Ravi and Sumit are in the ratio 2 : 3. If the salary of each is increased by Rs. 4000, the new ratio becomes 40 : 57. What is Sumit’s salary?",
    "options": [
      "Rs. 17,000",
      "Rs. 20,000",
      "Rs. 25,500",
      "Rs. 38,000"
    ]
  },
  {
    "id": 54,
    "topic": "Mixture and Alligation",
    "source": "2020 I",
    "number": 7,
    "kind": "PYQ",
    "question": "In a mixture 60 litres, the ratio of milk and water 2 : 1. If this ratio is to be 1 : 2, then the quantity of water to be further added is:",
    "options": [
      "20 litres",
      "30 litres",
      "40 litres",
      "60 litres"
    ]
  },
  {
    "id": 55,
    "topic": "Simple and Compound Interest",
    "source": "2020 I",
    "number": 8,
    "kind": "PYQ",
    "question": "There is 60% increase in an amount in 6 years at simple interest. What will be the compound interest of Rs. 12,000 after 3 years at the same rate?",
    "options": [
      "2160",
      "3120",
      "3972",
      "6240"
    ]
  },
  {
    "id": 56,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 9,
    "kind": "PYQ",
    "question": "The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?",
    "options": [
      "4 years",
      "5 years",
      "8 years",
      "10 years"
    ]
  },
  {
    "id": 57,
    "topic": "Average",
    "source": "2020 I",
    "number": 11,
    "kind": "PYQ",
    "question": "180° 11. The average weight of 8 person’s increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What might be the weight of the new person?",
    "options": [
      "76kg",
      "76.5kg",
      "85kg",
      "Data inadequate"
    ]
  },
  {
    "id": 58,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 12,
    "kind": "PYQ",
    "question": "Present ages of Sameer and Anand are in the ratio of 5 : 4 respectively. Three years hence, the ratio of their ages will become 11 : 9 respectively. What is Anand’s present age in years?",
    "options": [
      "24 years",
      "27 years",
      "40 years",
      "Cannot be determined"
    ]
  },
  {
    "id": 59,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 13,
    "kind": "PYQ",
    "question": "If a - b = 3 and a2 + b2 = 29, find the value of ab.",
    "options": [
      "10",
      "12",
      "15",
      "18"
    ]
  },
  {
    "id": 60,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2020 I",
    "number": 16,
    "kind": "PYQ",
    "question": "A man complete a journey in 10 hours. He travels first half of the journey at the rate of 21 km/hr and second half at the rate of 24 km/hr. Find the total journey in km.",
    "options": [
      "220km",
      "224km",
      "245km",
      "278km"
    ]
  },
  {
    "id": 61,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 18,
    "kind": "PYQ",
    "question": "1× 0.1× 0.1 + 0.02 × 0.02 × 0.02 18. The value of is? 0.2 × 0.2 × 0.2 + 0.04 × 0.04 × 0.04",
    "options": [
      "0.0125",
      "25",
      "0.25",
      "0.125"
    ]
  },
  {
    "id": 62,
    "topic": "Mensuration",
    "source": "2020 I",
    "number": 19,
    "kind": "PYQ",
    "question": "The ratio between the perimeter and the breadth of a rectangle is 5 : 1. If the area of the rectangle is 216 sq. cm, what is the length of the rectangle?",
    "options": [
      "24",
      "18",
      "16",
      "None of these"
    ]
  },
  {
    "id": 63,
    "topic": "Percentage",
    "source": "2021",
    "number": 1,
    "kind": "PYQ",
    "question": "10 siblings out of which A′s pocket money 30% of total and he spends 20% of it and saves Rs. 144. What is B’s savings if he spends 50% and his pocket money is 20% of total?",
    "options": [
      "Rs. 60",
      "Rs. 50",
      "Rs. 120",
      "Rs. 80"
    ]
  },
  {
    "id": 64,
    "topic": "Time and Work",
    "source": "2021",
    "number": 3,
    "kind": "PYQ",
    "question": "X + 2Y If X takes 12 days to complete a task alone and Y takes 10 days to do the same task. They together work for 5 days then how much work in percent is left?",
    "options": [
      "7.3%",
      "8.33%",
      "9.5%",
      "10.36%"
    ]
  },
  {
    "id": 65,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 4,
    "kind": "PYQ",
    "question": "A person travels from A to B with 20 kmph speed and returns from B to A with 30 kmph speed then average speed of this person.",
    "options": [
      "25 km/h",
      "24 km/h",
      "5 km/h",
      "None of these"
    ]
  },
  {
    "id": 66,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 5,
    "kind": "PYQ",
    "question": "If A : B = 3/4 and B : C = 7/9 then A : B : C =?",
    "options": [
      "3 : 7 : 9",
      "3 : 4 : 9",
      "21 : 28 : 38",
      "None of these"
    ]
  },
  {
    "id": 67,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 6,
    "kind": "PYQ",
    "question": "If certain sum of money becomes 7 times in 20 years, then rate of simple interest is:",
    "options": [
      "28%",
      "25%",
      "30%",
      "None of these"
    ]
  },
  {
    "id": 68,
    "topic": "Time and Work",
    "source": "2021",
    "number": 7,
    "kind": "PYQ",
    "question": "A and B can do a work in 15 days and 10 days respectively. After working together for 2 days B left. In how many days whole work will be completed.",
    "options": [
      "12",
      "10",
      "8",
      "None of these"
    ]
  },
  {
    "id": 69,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 8,
    "kind": "PYQ",
    "question": "A fly started going at 10pm from A to B at 45 kmph while a mosquito started going towards B at 60 kmph at 10:30pm. Both meet at mid-point of A and B. What is the distance of meeting point from A?",
    "options": [
      "180 km",
      "90 km",
      "80 km",
      "None of these"
    ]
  },
  {
    "id": 70,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 10,
    "kind": "PYQ",
    "question": "Jai traveling from Delhi to Ladakh and its distance is 375 Kms. He beats Riya (She is also traveling to Ladakh) by 50 kms or 10 hours. How much time Jai take to reach Ladakh?",
    "options": [
      "75 hr",
      "80 hr",
      "60 hr",
      "None of these"
    ]
  },
  {
    "id": 71,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 11,
    "kind": "PYQ",
    "question": "Some amount of money becomes 1331 in 3 years at rate of 10%, find the principal amount.",
    "options": [
      "1000",
      "1200",
      "900",
      "None of these"
    ]
  },
  {
    "id": 72,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 12,
    "kind": "PYQ",
    "question": "A man purchased an article at Rs. 12345, he sold it at 7% loss. Next time he sold the same article and get overall 12% gain. Find the price at which he sold the article second time.",
    "options": [
      "15712",
      "17612",
      "16172",
      "None of these"
    ]
  },
  {
    "id": 73,
    "topic": "Percentage",
    "source": "2021",
    "number": 13,
    "kind": "PYQ",
    "question": "60% of the total students are girls. 85% of boys get scholarship and 92.5% girls get scholarship. Number of students who don’t get scholarship are 525. Find half of the total students who get the scholarship.",
    "options": [
      "2250",
      "1860",
      "2500",
      "2850"
    ]
  },
  {
    "id": 74,
    "topic": "Average",
    "source": "2021",
    "number": 14,
    "kind": "PYQ",
    "question": "Average weight of a, b and c is 40, average weight of a & b is 45 and average weight of b and c is 35 then find weight of b.",
    "options": [
      "90 kg",
      "40 kg",
      "70 kg",
      "None of these"
    ]
  },
  {
    "id": 75,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 15,
    "kind": "PYQ",
    "question": "If X and Y are two fractions and X is thrice of Y and multiplication of X and Y is 25/12, then Y is:",
    "options": [
      "5/6",
      "6/5",
      "5/8",
      "None of these"
    ]
  },
  {
    "id": 76,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 16,
    "kind": "PYQ",
    "question": "A person deposits Rs. 2400, for 11 years and bank rate was 5% for 3 years 6% for 4 years, 6.5% for rest years find total SI.",
    "options": [
      "` 1650",
      "` 1600",
      "` 1560",
      "None of these"
    ]
  },
  {
    "id": 77,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 17,
    "kind": "PYQ",
    "question": "A shopkeeper gets a loss of 28 (4/7)% on CP, find percentage loss on SP. 200%",
    "options": [
      "30%",
      "3",
      "40%",
      "None of these"
    ]
  },
  {
    "id": 78,
    "topic": "Time and Work",
    "source": "2021",
    "number": 18,
    "kind": "PYQ",
    "question": "2021-2 Solved Paper 2021 18. If A, B and C can do a work in 20, 30 and 60 days respectively then when will a complete the work if he is supported by b and c on every third day.",
    "options": [
      "15 days",
      "18 days",
      "21 days",
      "None of these"
    ]
  },
  {
    "id": 79,
    "topic": "Number System and Divisibility",
    "source": "2021",
    "number": 20,
    "kind": "PYQ",
    "question": "which satisfies the same conditions of placement of the dots as in question figure Problem Figure 22. Red Blood Cells : Erythrocytes :: White Blood Cells : ?",
    "options": [
      "Thrombocytes",
      "Lymphocytes",
      "Monocytes",
      "Leucocytes"
    ]
  },
  {
    "id": 80,
    "topic": "Profit, Loss and Discount",
    "source": "2022 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A milkman makes 20% profit by selling milk mixed with water at `8 per litre. If the cost price of pure milk is `10 per litre then the ratio of milk and water in the given mixture?",
    "options": [
      "2 : 1",
      "2 : 3",
      "3 : 4",
      "4 : 5"
    ]
  },
  {
    "id": 81,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The ratio of efficiencies of X and Y for doing a certain work is 5 : 9. Working together, they can complete a work in 15 2 days. X alone will complete 66 % of the 3 same work in?",
    "options": [
      "23 days",
      "27 days",
      "28 days",
      "35 days"
    ]
  },
  {
    "id": 82,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Value of the expression 37. A train 100 metre long, moving at a speed of 50 km per hour, crosses another train 120 metre long coming from the opposite direction in 6 seconds. What is the speed of the second train?",
    "options": [
      "82 kmph",
      "75 kmph",
      "79 kmph",
      "88 kmph"
    ]
  },
  {
    "id": 83,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 38,
    "kind": "PYQ",
    "question": "A train leaves Meerut at 5 a.m. and reaches Delhi at 9 a.m. Another train leaves Delhi at 7a.m. and reaches Meerut at 10:30 a.m. At what time do the two trains cross each other?",
    "options": [
      "2 hour 48 min",
      "4 hour 58 min",
      "2 hour 56 min",
      "3 hour 15 min"
    ]
  },
  {
    "id": 84,
    "topic": "Number System and Divisibility",
    "source": "2022 II",
    "number": 44,
    "kind": "PYQ",
    "question": "A container contains 40 litres of milk. From this container, 4 litres of milk were taken out and replaced by water. This process was repeated further two times. How much milk is now contained by the container?",
    "options": [
      "29.16 l",
      "27 l",
      "25.54 l",
      "30.5 l"
    ]
  },
  {
    "id": 85,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2022 II",
    "number": 47,
    "kind": "PYQ",
    "question": "18 47. 94 is divided into two parts in such a way that the fifth part of the first and the eighth part of the second are in the ratio 3:4. The first part is:",
    "options": [
      "50",
      "45",
      "64",
      "30"
    ]
  },
  {
    "id": 86,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 49,
    "kind": "PYQ",
    "question": "1 lakh books can be printed by machine P in 8 hours, one lakh books by machine Q in 10 hours, and one lakh books by machine R in 12 hours.The machines begin operating at 9 A.M in the morning. Machine P closes at 11 A.M in the morning, and the other two machines finish their work. What time will the work (print 1 lakh books) be completed approximately?",
    "options": [
      "2 P.M",
      "4 P.M",
      "5 P.M",
      "1 P.M"
    ]
  },
  {
    "id": 87,
    "topic": "Clocks",
    "source": "2022 II",
    "number": 50,
    "kind": "PYQ",
    "question": "At what time between 3 o’clock and 4 o’clock, both the hands of a clock will coincide with each other? 1",
    "options": [
      "3hour min 5",
      "3 hour 16 4 min 11",
      "3 hour 15 min",
      "None of the above"
    ]
  },
  {
    "id": 88,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A container contains 20 litres mixture in which there is 10% sulphuric acid. How much sulphuric acid is to be added to make the solution to contain 20% sulphuric acid?",
    "options": [
      "2 liter",
      "1 liter",
      "3.5 liter",
      "2.5 liter"
    ]
  },
  {
    "id": 89,
    "topic": "Mensuration",
    "source": "2023 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The area of the circular base of the tent house is 462 m2, and its height is 7 3 m. Then find the area (in m2) of cloth required to cover the curved surface area of the conical tent.",
    "options": [
      "462 3",
      "308 3",
      "334 3",
      "306"
    ]
  },
  {
    "id": 90,
    "topic": "Simple and Compound Interest",
    "source": "2023 II",
    "number": 33,
    "kind": "PYQ",
    "question": "A sum becomes 7 times in 6 years at compound interest. In how many years the same sum will become 10 times?",
    "options": [
      "6",
      "10",
      "9",
      "7"
    ]
  },
  {
    "id": 91,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 34,
    "kind": "PYQ",
    "question": "If the difference between C.I. and S.I. for 2 years at 10% per annum equals 50. What is the sum of money?",
    "options": [
      "` 2000",
      "` 1000",
      "` 2000",
      "` 5000"
    ]
  },
  {
    "id": 92,
    "topic": "Algebra, Indices and Surds",
    "source": "2023 II",
    "number": 35,
    "kind": "PYQ",
    "question": "64(2n – 1) = (1024)3, then the value of n is:",
    "options": [
      "6",
      "5",
      "3",
      "7"
    ]
  },
  {
    "id": 93,
    "topic": "Problems on Ages",
    "source": "2023 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Average age of 12 students of a school is 23 years. The average age of students and their mathematics and science teacher is 35 years. If the age of science teacher is 15 years more than the age of mathematics teacher, then what is the age of mathematics teacher?",
    "options": [
      "98.5 years",
      "101.5 years",
      "100 years",
      "99.5 years"
    ]
  },
  {
    "id": 94,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2023 II",
    "number": 46,
    "kind": "PYQ",
    "question": "49000 is divided among A, B and C in such a way that the share of A is the sum of B 2 and of B’s share, and the share of B is 5 3 of the total share of A and C. What is 7 the share of C?",
    "options": [
      "` 21000",
      "` 20000",
      "` 13720",
      "` 14700"
    ]
  },
  {
    "id": 95,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2024 II",
    "number": 34,
    "kind": "PYQ",
    "question": "A train covers a certain distance in 45 minutes. If its speed is reduced by 5 km/hr, it takes 3 minutes more to cover the same distance. The distance (in km ) is:",
    "options": [
      "50",
      "70",
      "60",
      "80"
    ]
  },
  {
    "id": 96,
    "topic": "Number System and Divisibility",
    "source": "2024 II",
    "number": 36,
    "kind": "PYQ",
    "question": "There are 4 semi-circular gardens on each side of a square-shaped pond with each side 21 m. The cost of fencing the entire plot at the rate of `12.50 per meter is",
    "options": [
      "`1650",
      "`1750",
      "`1800",
      "`1900"
    ]
  },
  {
    "id": 97,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Two equal amounts were borrowed at 5% and 4% simple interest. The total interest after years amounted to `405. What was the total amount borrowed ?",
    "options": [
      "`1075",
      "`1100",
      "`1125",
      "`1150"
    ]
  },
  {
    "id": 98,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 44,
    "kind": "PYQ",
    "question": "A is 50% more efficient as B. In one day, C can do half of the work done by A and B together. If C alone can do the work in 40 days, then A, B, and C together can do the work in how many days? 44 43",
    "options": [
      "days",
      "days 3 3",
      "40 days 3",
      "50"
    ]
  },
  {
    "id": 99,
    "topic": "Percentage",
    "source": "2024 II",
    "number": 47,
    "kind": "PYQ",
    "question": "12 47. When the price of an item was reduced by 20%, its sales increased by x%. If there is an increase of 25% in the receipt of the revenue, then the value of x is :",
    "options": [
      "56.25%",
      "53.84%",
      "61.5%",
      "55.75%"
    ]
  },
  {
    "id": 100,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 48,
    "kind": "PYQ",
    "question": "A can finish the work in 25 days while B can finish the work in 16 days. If A started the work alone and B joined him after 5 days. Find out the total time taken to finish the work.",
    "options": [
      "10 days",
      "13 days",
      "15 days",
      "17 days"
    ]
  },
  {
    "id": 101,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 49,
    "kind": "PYQ",
    "question": "A cow is tied by a rope of 42 feet length. If it grazes 154 sq feet per day then how much days it will take to grave the area fully?",
    "options": [
      "27 Days",
      "32 Days",
      "40 Days",
      "36 Days"
    ]
  },
  {
    "id": 102,
    "topic": "Simple and Compound Interest",
    "source": "2025 II Shift 1",
    "number": 56,
    "kind": "PYQ",
    "question": "If the simple interest (SI) on a sum of money for 2 years at a rate of 5% per annum is ` 6000, what will be the compound interest (CI) on the same sum, at the same rate and time?",
    "options": [
      "`6150",
      "`6000",
      "`5250",
      "`3150"
    ]
  },
  {
    "id": 103,
    "topic": "Number System and Divisibility",
    "source": "2025 II Shift 1",
    "number": 57,
    "kind": "PYQ",
    "question": "1234567891011121314151617181920 divided by 16 then remainder is?",
    "options": [
      "4",
      "2",
      "6",
      "0"
    ]
  },
  {
    "id": 104,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 60,
    "kind": "PYQ",
    "question": "A person travels a certain distance at 3 km/ hr and reaches 15 minutes late. If he travels at 4 km/hr, he reaches 15 minutes earlier. The distance he has to travel is",
    "options": [
      "4.5 km",
      "6 km",
      "7.2 km",
      "12 km"
    ]
  },
  {
    "id": 105,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 61,
    "kind": "PYQ",
    "question": "A rectangular sheet has a length of 30 cm and a breadth of 15 cm. A margin of 2.5 cm from the length side and 1.5 cm from the breadth side is cut out on all sides. What percentage of the original area is left for writing?",
    "options": [
      "66.66%",
      "50%",
      "80%",
      "75%"
    ]
  },
  {
    "id": 106,
    "topic": "Percentage",
    "source": "2025 II Shift 1",
    "number": 62,
    "kind": "PYQ",
    "question": "Ram and Shyam weight ratio is 6 : 5. After 2 months Ram’s weight increases by 20% and overall average weight increase by 15%. By what percentage is Shyam’s weight increased?",
    "options": [
      "12%",
      "9%",
      "10%",
      "15%"
    ]
  },
  {
    "id": 107,
    "topic": "Mixture and Alligation",
    "source": "2025 II Shift 1",
    "number": 63,
    "kind": "PYQ",
    "question": "2 mixtures of milk and water are given. One is 8 litre has 2 litre water while another mixture is 14 litre with ratio of milk and water 6 : 1. After mixing both find ratio of water to milk in a new mixture.",
    "options": [
      "2 : 9",
      "2 : 7",
      "5 : 7",
      "7 : 5"
    ]
  },
  {
    "id": 108,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 64,
    "kind": "PYQ",
    "question": "P calculates his profit % on cost price while Q calculates his profit % on the selling price. They find that the difference in their profits is `600. If the selling price of both the men are the same, Q gets 50% profit and P gets 40% profit. Find their selling price.",
    "options": [
      "`3600",
      "`2500",
      "`2000",
      "`2800"
    ]
  },
  {
    "id": 109,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 65,
    "kind": "PYQ",
    "question": "8 years ago a family of 5 members had an average age of 25 years. Since then, two children have been born with an age difference of 4 years. Currently, the average age of the family remains the same. What is the age of the youngest child?",
    "options": [
      "6 years",
      "3 years",
      "2 years",
      "5 years"
    ]
  },
  {
    "id": 110,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 66,
    "kind": "PYQ",
    "question": "A truck travelling at 70 kilometres per hour uses 30% more diesel to travel a certain distance than it does when it travels at the speed of 50 kilometres per hour. If the truck can travel 19.5 kilometres on a litre of diesel at 50 kilometres per hour, then how far can the truck travel on 10 litres of diesel at a speed of 70 kilometres per hour? 4",
    "options": [
      "150 km",
      "250 km",
      "200 km",
      "300 km"
    ]
  },
  {
    "id": 111,
    "topic": "Clocks",
    "source": "2025 II Shift 1",
    "number": 67,
    "kind": "PYQ",
    "question": "At what time between 2 and 3 o’clock will the minute hand be exactly 1 minute space ahead of the hour hand?",
    "options": [
      "2:12",
      "2:15",
      "2:13",
      "2:14"
    ]
  },
  {
    "id": 112,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 68,
    "kind": "PYQ",
    "question": "Suppose, C1, C2, C3, C4, and C5 are five companies. The profits made by C1, C2 and C3 are in the ratio 9 : 10 : 8 while the profits made by C2, C4 and C5 are in the ratio 18 : 19 : 20. If C5 has made a profit of `19 crore more than C1, then the total profit (in `.) made by all five companies is",
    "options": [
      "441 cr",
      "444 cr",
      "438 cr",
      "435 cr"
    ]
  },
  {
    "id": 113,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 69,
    "kind": "PYQ",
    "question": "15 years ago the average age of a family of 4 members was 40 years, and during 15 years 2 children born but the average age remain same. If the older child is 8 years older than younger one then find the ratio of ages of both child.",
    "options": [
      "7:3",
      "8:5",
      "5:3",
      "3:2"
    ]
  },
  {
    "id": 114,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 26,
    "kind": "Practice",
    "question": "465 coins consists of 1 rupee, 50 paise and 25 paise coins. Their values are in the ratio 5: 3 : 1. The number of each type of coins respectively is",
    "options": [
      "155, 186, 124",
      "154, 187, 124",
      "154, 185, 126",
      "150, 140, 175"
    ]
  },
  {
    "id": 115,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 27,
    "kind": "Practice",
    "question": "A car covers four successive 6 km stretches at speeds of 25 kmph, 50 kmph, 75 kmph and 150 kmph respectively. Its average speed over this distance is",
    "options": [
      "25 kmph",
      "50 kmph",
      "75 kmph",
      "150 kmph"
    ]
  },
  {
    "id": 116,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 1",
    "number": 28,
    "kind": "Practice",
    "question": "Kabir buys an article with 25% discount on its marked price. He makes a profit of 10% by selling it at ` 660. The marked price is",
    "options": [
      "` 600",
      "` 685",
      "` 700",
      "` 800"
    ]
  },
  {
    "id": 117,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 29,
    "kind": "Practice",
    "question": "In a class of 250 students, 75.8% took French and 49.4% took Latin. How many students took both French and Latin ?",
    "options": [
      "189.0",
      "123.0",
      "63.0",
      "90.0"
    ]
  },
  {
    "id": 118,
    "topic": "Problems on Ages",
    "source": "Practice Set 1",
    "number": 31,
    "kind": "Practice",
    "question": "days 2 2 31. In a family, a couple has a son and daughter. The age of the father is three times that of his daughter and the age of the son is half of his mother. The wife is nine years younger to her husband and the brother is seven years older than his sister. What is the age of the mother ?",
    "options": [
      "40 years",
      "45 years",
      "50 years",
      "60 years"
    ]
  },
  {
    "id": 119,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 32,
    "kind": "Practice",
    "question": "The monthly income of Komal and Asha are in the ratio of 4 : 3. Their monthly expenses are in the ratio of 3 : 2. However, both save ` 600 per month. What is their total monthly income ?",
    "options": [
      "` 8,400",
      "` 5,600",
      "` 4,200",
      "` 2,800"
    ]
  },
  {
    "id": 120,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 33,
    "kind": "Practice",
    "question": "A worker reaches his factory 3 minutes late if his speed from his house to the factory is 5 km/hr If he walks at a speed of 6 km/hr, then he reaches the factory 7 minutes early. The distance of the factory from his house is",
    "options": [
      "4 km",
      "5 km",
      "22",
      "6 km"
    ]
  },
  {
    "id": 121,
    "topic": "Mensuration",
    "source": "Practice Set 1",
    "number": 35,
    "kind": "Practice",
    "question": "A gardener increased the area of his rectangular garden by increasing its length by 40% and decreasing its width by 20%. The area of the new garden",
    "options": [
      "has increased by 20%.",
      "has increased by 12%.",
      "has increased by 8%.",
      "is exactly the same as the old area."
    ]
  },
  {
    "id": 122,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 36,
    "kind": "Practice",
    "question": "There are two candidates Bhiku and Mhatre for an election. Bhiku gets 65 % of the total valid votes. If the total votes were 6,000, what is the number of valid votes that the other candidate Mhatre gets if 25 % of the total votes were declared invalid ?",
    "options": [
      "1575",
      "1625",
      "1675",
      "1525"
    ]
  },
  {
    "id": 123,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 37,
    "kind": "Practice",
    "question": "A sum of `5,000 lent on simple interest amounts to ` 5,700 in two years. If the rate of interest is increased by four percentage, then what would the sum amount to in the same period ?",
    "options": [
      "` 5,980",
      "` 6,100",
      "` 5,900",
      "` 6,300"
    ]
  },
  {
    "id": 124,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 38,
    "kind": "Practice",
    "question": "Mira’s expenditure and savings are in the ratio 3 : 2. Her income increases by 10%. Her expenditure also increases by 12%. By how much % do her savings increase ?",
    "options": [
      "7%",
      "9%",
      "10%",
      "13%"
    ]
  },
  {
    "id": 125,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 39,
    "kind": "Practice",
    "question": "The difference between the simple interest and the compound interest compounded annually at the rate of 12% per annum on Rs 5000 for two years will be :",
    "options": [
      "` 47.50",
      "` 63",
      "` 45",
      "` 72"
    ]
  },
  {
    "id": 126,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 40,
    "kind": "Practice",
    "question": "A pipe can fill a cistern in 6 hours. Due to a leak in its bottom, it is filled in 7 hours. When the cistern is full, in how much time will it be emptied by the leak ?",
    "options": [
      "42 hours",
      "40 hours",
      "43 hours",
      "45 hours"
    ]
  },
  {
    "id": 127,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 41,
    "kind": "Practice",
    "question": "A man in a train notices that he can count 21 telephone posts in one minute. If they are known to be 50 metres apart, then at what speed is the train travelling ?",
    "options": [
      "45 km/h",
      "60 km/h",
      "63 km/h",
      "65 km/h"
    ]
  },
  {
    "id": 128,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 42,
    "kind": "Practice",
    "question": "A and B run a 5 km race on a round course of 400 m. If their speeds be in the ratio 5 : 4, how often does the winner pass the other?",
    "options": [
      "4 1 times 2",
      "2 3 times 4",
      "3 1 times 2",
      "2"
    ]
  },
  {
    "id": 129,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 43,
    "kind": "Practice",
    "question": "1 times 2 43. Which of the following pair of fractions adds up to a number greater than 5 ?",
    "options": [
      "13 11 , 5 6",
      "11 8 , 4 3",
      "7 11 , 3 5",
      "5 3"
    ]
  },
  {
    "id": 130,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 44,
    "kind": "Practice",
    "question": ", 3 4 44. If the fractions 9 2 8 5 , , , are arranged in ascending 13 3 11 7 order, then the correct sequence is :",
    "options": [
      "9 2 8 5 , , , 13 3 11 7",
      "2 9 5 8 , , , 3 13 7 11",
      "2 8 5 9 , , , 3 11 7 13",
      "5 8 2 9"
    ]
  },
  {
    "id": 131,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 45,
    "kind": "Practice",
    "question": ", , , 7 11 3 13 45. A cistern has three pipes, A, B and C. The pipes A and B can fill it in 4 and 5 hours respectively and pipe C can empty it in 2 hours. If the pipes are opened in an order at 1, 2 and 3 A.M., when will the cistern be empty?",
    "options": [
      "3 P.M.",
      "4 P.M.",
      "7 P.M.",
      "5 P.M."
    ]
  },
  {
    "id": 132,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 28,
    "kind": "Practice",
    "question": "After having spent 35% of the money on machinery, 40% on raw material and 10% on staff, a person is left with ` 60,000. The total amount of money spent on machinery and raw material is :",
    "options": [
      "`1,76,000",
      "` 1,70,000",
      "` 3,00,000",
      "` 3,40,000"
    ]
  },
  {
    "id": 133,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 29,
    "kind": "Practice",
    "question": "An aeroplane travels distances 2500 km, 1200km and 500km at the rate of 500 km/hr, 400 km/hr, and 250 km/hr, respectively. The average speed is",
    "options": [
      "420 km/hr",
      "405 km/hr",
      "410 km/hr",
      "575 km/hr"
    ]
  },
  {
    "id": 134,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 30,
    "kind": "Practice",
    "question": "The population of a village is 10,000. If the population increases by 10% in the first year, by 20% in the second year and due to mass exodus, it decreases by 5 % in the third year, what will be its population after 3 years ?",
    "options": [
      "13,860",
      "11,540",
      "12,860",
      "12,540"
    ]
  },
  {
    "id": 135,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 31,
    "kind": "Practice",
    "question": "A plane left 30 min later than its scheduled time to reach its destination 1500 km away. In order to reach in time it increa ses its speed by 250 km/h. What is its original speed ?",
    "options": [
      "1000 km/h",
      "750 km/h",
      "600 km/h",
      "800 km/h"
    ]
  },
  {
    "id": 136,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 2",
    "number": 34,
    "kind": "Practice",
    "question": "A cistern has a leak which would empty it in 8 hours. A tap is turned on which admits 6 litres a minute into the cistern and it is now emptied in 12 hours. The cistern can hold",
    "options": [
      "7860 litres",
      "6840 litres",
      "8640 litres",
      "None of these"
    ]
  },
  {
    "id": 137,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 35,
    "kind": "Practice",
    "question": "% % b a In a class, the average score of girls in an examination is 73 and that of boys is 71. The average score of the whole class is 71.8. The percentage of the girls in the class is :",
    "options": [
      "60%",
      "40%",
      "1.8%",
      "18%"
    ]
  },
  {
    "id": 138,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 26,
    "kind": "Practice",
    "question": "The prize money of ` 1,800 is divided among 3 students A, B and C in such a way that 4 times the share of A is equal to 6 times the share of B, which is equal to 3 times the share of C. Then A’s share is",
    "options": [
      "` 400",
      "` 600",
      "` 700",
      "` 800"
    ]
  },
  {
    "id": 139,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 27,
    "kind": "Practice",
    "question": "The average of 5 consecutive numbers is n. If the next two numbers are also included, the average of the 7 numbers will",
    "options": [
      "increase by 2",
      "increase by 1",
      "remain the same",
      "increase by 1.4"
    ]
  },
  {
    "id": 140,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 28,
    "kind": "Practice",
    "question": "The compound interest on a certain sum for two years is ` 618, whereas the simple interest on the same sum at the same rate for two years is ` 600. The rate of interest per annum is",
    "options": [
      "18%",
      "9%",
      "6%",
      "3%"
    ]
  },
  {
    "id": 141,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 29,
    "kind": "Practice",
    "question": "If the numerator and the denominator of a proper fraction are increased by the same quantity, then the resulting fraction is :",
    "options": [
      "always greater than the original fraction",
      "always less than the original fraction",
      "always equal to the original fraction",
      "None of these"
    ]
  },
  {
    "id": 142,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 30,
    "kind": "Practice",
    "question": "Out of 40 boys in a class, average weight of 30 is 60 kg and the average weight of the remaining is 56 kg. The average weight (in kilogram) of the whole class is",
    "options": [
      "58.5",
      "58",
      "57",
      "59"
    ]
  },
  {
    "id": 143,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 31,
    "kind": "Practice",
    "question": "1 31. A CD was sold at a profit of 12 % . If it had been sold at a 2 profit of 15%, it would have gained him ` 10 more. The cost prices of CD is (in `)",
    "options": [
      "450",
      "500",
      "400",
      "550"
    ]
  },
  {
    "id": 144,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 32,
    "kind": "Practice",
    "question": "Mr. X’s salary is increased by 20%. On the increase, the tax rate is 10% higher. The percentage increase in his tax liability is :",
    "options": [
      "20",
      "22",
      "23",
      "cannot be determined"
    ]
  },
  {
    "id": 145,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 3",
    "number": 33,
    "kind": "Practice",
    "question": "Half the girls and one-third of the boys of a college reside in the hostel. What fractional part of the student body is hostle dwellers if the total number of girls in the college is 100 and is 1 of the total student strength ? 4",
    "options": [
      "3 5",
      "5 8",
      "2 5",
      "None of these"
    ]
  },
  {
    "id": 146,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 35,
    "kind": "Practice",
    "question": "A man sells an article at 5% profit. If he had bought it at 5% less and sold it for ` 1 less, he would have gained 10%. The cost price of the article is :",
    "options": [
      "` 200",
      "` 150",
      "` 240",
      "` 280"
    ]
  },
  {
    "id": 147,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 36,
    "kind": "Practice",
    "question": "A bag contains ` 216 in the form of one rupee, 50 paise and 25 paise coins in the ratio of 2 : 3 : 4. The number of 50 paise coins is :",
    "options": [
      "96",
      "144",
      "114",
      "141"
    ]
  },
  {
    "id": 148,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 37,
    "kind": "Practice",
    "question": "A can do 50% more work as B can do in the same time. B alone can do a piece of work in 20 hours. A, with help of B, can finish the same work in how many hours ?",
    "options": [
      "12 Hours",
      "8 Hours 1",
      "13 1 Hours",
      "5 Hours"
    ]
  },
  {
    "id": 149,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 3",
    "number": 38,
    "kind": "Practice",
    "question": "2 3 38. Anil calculated that it will take 45 minutes to cover a distance of 60 km by his car. How long will it take to cover the same distance if the speed of his car is reduced by 15 km/hr?",
    "options": [
      "36 min",
      "55.38 min",
      "48 min",
      "40 min"
    ]
  },
  {
    "id": 150,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 39,
    "kind": "Practice",
    "question": "A trader has a weighing balance that shows 1,200 gm for a kilogram. He further marks up his cost price by 10%. Then the net profit percentage is",
    "options": [
      "32%",
      "23%",
      "31.75%",
      "23.5%"
    ]
  },
  {
    "id": 151,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 3",
    "number": 40,
    "kind": "Practice",
    "question": "` 6500 were divided equally among a certain number of persons. Had there been 15 more persons each would have got ` 30 less. Find the original number of persons.",
    "options": [
      "45",
      "50",
      "55",
      "48"
    ]
  },
  {
    "id": 152,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 3",
    "number": 41,
    "kind": "Practice",
    "question": "A number of friends decided to go on a picnic and planned to spend ` 96 on eatables. Four of them, did not turn up. As a consequence, the remaining ones had to contribute ` 4 each extra. The number of those who attended the picnic was ?",
    "options": [
      "8",
      "16",
      "12",
      "24"
    ]
  },
  {
    "id": 153,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 42,
    "kind": "Practice",
    "question": "Ravi’s salary is 150% of Amit’s salary. Amit’s salary is 80% of Ram’s salary. What is the ratio of Ram’s salary to Ravi’s salary ?",
    "options": [
      "1 : 2",
      "2 : 3",
      "5 : 6",
      "6 : 5"
    ]
  },
  {
    "id": 154,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 43,
    "kind": "Practice",
    "question": "` 5,887 is divided between Shyam and Ram, such that Shyam’s share at the end of 9 years is equal to Ram’s share at the end of 11 years, compounded annually at the rate of 5%. The share of Shyam is",
    "options": [
      "` 2,088",
      "` 2,000",
      "` 3,087",
      "None of these"
    ]
  },
  {
    "id": 155,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 44,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 6000. The average salary of an officer is ` 15000 while that of a worker is ` 4000 per month. If there are a total 600 employees in the organisation, find the number of Workers.",
    "options": [
      "491",
      "320",
      "400",
      "432"
    ]
  },
  {
    "id": 156,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 45,
    "kind": "Practice",
    "question": "A car owner buys petrol at ` 7.50, ` 8.00 and ` 8.50 per litre for three successive years. What approximately is his average cost per litre of petrol if he spends ` 4000 each year ?",
    "options": [
      "` 8",
      "` 9",
      "` 7.98",
      "` 8.50"
    ]
  },
  {
    "id": 157,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 4",
    "number": 26,
    "kind": "Practice",
    "question": "A student was asked to divide a number by 6 and add 12 to the quotient. He, however, first added 12 to the number and then divided it by 6, getting 112 as the answer. The correct answer should have been :",
    "options": [
      "122",
      "118",
      "114",
      "124"
    ]
  },
  {
    "id": 158,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 4",
    "number": 27,
    "kind": "Practice",
    "question": "One-fourth of Nikhil’s money is equal to one-sixth of Yogesh’s money. If both together have Rs 600, what is the difference between their amounts ?",
    "options": [
      "` 160",
      "` 240",
      "` 200",
      "` 120"
    ]
  },
  {
    "id": 159,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 28,
    "kind": "Practice",
    "question": "Ram spends 20% of his monthly income on his household expenditure, 15% of the rest on books, 30% of the rest on clothes and saves the rest. On counting, he comes to know that he has finally saved ` 9,520. Find his monthly income.",
    "options": [
      "` 15,000",
      "` 10,000",
      "` 20,000",
      "None of these"
    ]
  },
  {
    "id": 160,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 29,
    "kind": "Practice",
    "question": "The price of petrol is increased by 25%. How much per cent must a car owner reduce his consumption of petrol so as not to increase his expenditure on petrol ?",
    "options": [
      "50%",
      "30%",
      "25%",
      "20%"
    ]
  },
  {
    "id": 161,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 30,
    "kind": "Practice",
    "question": "If books bought at prices ranging from ` 150 to ` 300 are sold at prices ranging from ` 250 to ` 350, what is the greatest possible profit that might be made in selling 15 books ?",
    "options": [
      "` 3,000",
      "Cannot be determined",
      "` 750",
      "` 4,250"
    ]
  },
  {
    "id": 162,
    "topic": "Average",
    "source": "Practice Set 4",
    "number": 31,
    "kind": "Practice",
    "question": "The average of 30 numbers is 40 and that of other 40 numbers is 30. The average of all the numbers is",
    "options": [
      "34.5",
      "34 2 7",
      "35",
      "34"
    ]
  },
  {
    "id": 163,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 32,
    "kind": "Practice",
    "question": "A man sold two articles at ` 375 each. On one, he gains 25% and on the other, he loses 25%. The gain or loss% on the whole transaction is :",
    "options": [
      "6%",
      "1 4 % 6",
      "7%",
      "1"
    ]
  },
  {
    "id": 164,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 33,
    "kind": "Practice",
    "question": "R and S start walking each other at 10 AM at the speeds of 3 km/hr and 4 km/hr respectively. They were initially 17.5 km apart. At what time do they meet ?",
    "options": [
      "2 : 30 PM",
      "11 : 30 AM",
      "1 : 30 PM",
      "12 : 30 PM"
    ]
  },
  {
    "id": 165,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 34,
    "kind": "Practice",
    "question": "The length and breadth of a square are increased by 30% and 20% respectively. The area of the rectangle so formed exceeds the area of the square by:",
    "options": [
      "46%",
      "66%",
      "42%",
      "56%"
    ]
  },
  {
    "id": 166,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 35,
    "kind": "Practice",
    "question": "The average weight of 12 crewmen in a boat is increased by 1 kg, when one of the crewmen whose weight is 55 kg is 3 replaced by a new man. What is the weight of that new men ?",
    "options": [
      "58",
      "60",
      "57",
      "59"
    ]
  },
  {
    "id": 167,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 4",
    "number": 36,
    "kind": "Practice",
    "question": "A sum of ` 8,000 lent on simple interest amounts to ` 8,800 in two years. If the rate of interest is decreased by two percentage, then what would the sum amount to in the same period ?",
    "options": [
      "` 8,680",
      "` 8,480",
      "` 8,280",
      "` 8,340"
    ]
  },
  {
    "id": 168,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 37,
    "kind": "Practice",
    "question": "Two trains are 2 km apart and their lengths are 200 m and 300 m. They are approaching towards each other with a speed of 20 m/s and 30 m/s, respectively. After how much time will they cross each other ?",
    "options": [
      "50 s",
      "100 s",
      "25/3 s",
      "150 s"
    ]
  },
  {
    "id": 169,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 38,
    "kind": "Practice",
    "question": "When the price of a radio was reduced by 20%, its sale increased by 80%. What was the net effect on the sale?",
    "options": [
      "44% increase",
      "44% decrease",
      "66% increase",
      "75% increase"
    ]
  },
  {
    "id": 170,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 39,
    "kind": "Practice",
    "question": "Deepak and Sanjeet run a 10 km race on a round course of 200 m. If their speeds be in the ratio 5 : 4, how often does the winner pass the other ?",
    "options": [
      "8 times",
      "12 times",
      "14 times",
      "10 times"
    ]
  },
  {
    "id": 171,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 4",
    "number": 40,
    "kind": "Practice",
    "question": "Two pipes P and Q would fill a cistern in 24 and 32 minutes, respectively. Both pipes are kept open. When should the first pipe be turned off so that the cistern may be just filled in 16 minutes ?",
    "options": [
      "After 10 minutes",
      "After 12 minutes",
      "After 14 minutes",
      "None of these"
    ]
  },
  {
    "id": 172,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 41,
    "kind": "Practice",
    "question": "If the length of a certain rectangle is decreased by 4 cm and the width is increased by 3 cm, a square with the same area as the original rectangle would result. The perimeter of the original rectangle (in centimetres) is :",
    "options": [
      "44",
      "46",
      "48",
      "50"
    ]
  },
  {
    "id": 173,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 42,
    "kind": "Practice",
    "question": "A, B, C together earn ` 1450 and spend 60%, 65% and 70% of their salaries respectively. If their savings are in the ratio 14 : 21 : 15, the salary of B is",
    "options": [
      "` 500",
      "` 600",
      "` 450",
      "` 750"
    ]
  },
  {
    "id": 174,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 43,
    "kind": "Practice",
    "question": "Rahul can row a certain distance downstream in 6 hours and return the same distance in 9 hours. If the speed of Rahul in still water is 12 km/hr, find the speed of the stream.",
    "options": [
      "2 km/hr",
      "2.4 km/hr",
      "3 km/hr",
      "Data inadequate"
    ]
  },
  {
    "id": 175,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 27,
    "kind": "Practice",
    "question": "A shopkeeper marks an article at a price which gives a profit of 25%. After allowing certain discount, the profit reduces 26. If 3x – 1 to 12 % . The discount percent is 2",
    "options": [
      "12%",
      "12.5%",
      "10%",
      "20%"
    ]
  },
  {
    "id": 176,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 5",
    "number": 28,
    "kind": "Practice",
    "question": "The smallest positive integer which when multiplied by 392, gives a perfect square is",
    "options": [
      "2",
      "3",
      "5",
      "7"
    ]
  },
  {
    "id": 177,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 5",
    "number": 30,
    "kind": "Practice",
    "question": "9 Out of a group of swans, 7/2 times the square root of the number is playing on the shore of the pond. The two remaining are inside the pond. What is the total number of swans?",
    "options": [
      "10",
      "14",
      "12",
      "16"
    ]
  },
  {
    "id": 178,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 32,
    "kind": "Practice",
    "question": "The length of the ractangular field is increased by 25%. By what per cent must the width be reduced so that the area in each case remains the same?",
    "options": [
      "15%",
      "17%",
      "18%",
      "20%"
    ]
  },
  {
    "id": 179,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 33,
    "kind": "Practice",
    "question": "A machine is sold at a profit of 10%. Had it been sold for `40 less, there would have been a loss of 10%. What was the cost price ?",
    "options": [
      "` 320",
      "` 200",
      "` 225",
      "` 250"
    ]
  },
  {
    "id": 180,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 5",
    "number": 34,
    "kind": "Practice",
    "question": "A train 100 metres long moving at a speed of 50 km/hr. crosses a train 120 metres long coming from opposite direction in 6 sec. The speed of the second train is",
    "options": [
      "60 km/hr.",
      "82 km/hr.",
      "70 km/hr.",
      "74 km/hr."
    ]
  },
  {
    "id": 181,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 35,
    "kind": "Practice",
    "question": "A shopkeeper marks up his goods to gain 35%. But he allows 10% discount for cash payment. His profit on the cash transaction in percentage, is",
    "options": [
      "13 1 2",
      "25",
      "21 1 2",
      "31"
    ]
  },
  {
    "id": 182,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 36,
    "kind": "Practice",
    "question": "1 2 1 rd of it at 10% 3 loss. At what per cent of profit must he sell the remaining rice so that he can make 10% profit on the whole ?",
    "options": [
      "20%",
      "15%",
      "10%",
      "None of these"
    ]
  },
  {
    "id": 183,
    "topic": "Time and Work",
    "source": "Practice Set 5",
    "number": 37,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 3000. The average salary of an officer is ` 10,000 while that of a worker is ` 2000 per month. If there are total 400 employees in the organisation, find the number of officers.",
    "options": [
      "60",
      "50",
      "80",
      "40"
    ]
  },
  {
    "id": 184,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 38,
    "kind": "Practice",
    "question": "A man gains 10% by selling a certain article for a certain price. If he sells it at double the price, then the profit made is:",
    "options": [
      "120%",
      "60%",
      "100%",
      "80%"
    ]
  },
  {
    "id": 185,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 39,
    "kind": "Practice",
    "question": "A 4 cm cube is cut into 1 cm cubes. Find the percentage decrease in surface area.",
    "options": [
      "200%",
      "94%",
      "400%",
      "300%"
    ]
  },
  {
    "id": 186,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 5",
    "number": 40,
    "kind": "Practice",
    "question": "In what time will ` 500 give ` 50 as interest at the rate of 5% per annum on simple interest ?",
    "options": [
      "2 years",
      "3 years",
      "4 years",
      "5 years"
    ]
  },
  {
    "id": 187,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 41,
    "kind": "Practice",
    "question": "Dhiraj purchased 150 kg of rice. He sold 41. What is the missing figure in the expression given below ? 16 16 * 9 9 9 ´ - ´ + ´ =1 7 7 7 7 7 7",
    "options": [
      "1",
      "7",
      "4.57",
      "32"
    ]
  },
  {
    "id": 188,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 5",
    "number": 42,
    "kind": "Practice",
    "question": "If the ratio of boys to girls in a class is B and the ratio of girls to boys is G, then 3 (B + G) is :",
    "options": [
      "equal to 3",
      "less than 3 1",
      "more than 3",
      "less than"
    ]
  },
  {
    "id": 189,
    "topic": "Mixture and Alligation",
    "source": "Practice Set 5",
    "number": 43,
    "kind": "Practice",
    "question": "3 In a mixture of 45 litres, the ratio of milk and water is 4 : 1. How much water must be added to make the mixture ratio 3:2?",
    "options": [
      "72 litres",
      "24 litres",
      "15 litres",
      "1.5 litres"
    ]
  },
  {
    "id": 190,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 5",
    "number": 44,
    "kind": "Practice",
    "question": "Two men starting from the same place walk at the rate of 5 km/h and 5.5 km/h respectively. What time will they take to be 8.5 km apart, if they walk in the same direction?",
    "options": [
      "16 h",
      "8 h 30 min",
      "4h / 5min",
      "17 h"
    ]
  }
];
