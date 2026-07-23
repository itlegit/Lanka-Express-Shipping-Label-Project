import React, { useState, useEffect } from 'react';
import axios from 'axios';


const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda",
  "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh",
  "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina",
  "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
  "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros",
  "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica",
  "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
  "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany",
  "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras",
  "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica",
  "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia",
  "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar",
  "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius",
  "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique",
  "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger",
  "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine",
  "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar",
  "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines",
  "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles",
  "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa",
  "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
  "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga",
  "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu",
  "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

const COUNTRY_CODES = [
  {
    "code": "AF",
    "name": "Afghanistan",
    "dial": "+93",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AX",
    "name": "Aland Islands",
    "dial": "+358",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AL",
    "name": "Albania",
    "dial": "+355",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DZ",
    "name": "Algeria",
    "dial": "+213",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AS",
    "name": "AmericanSamoa",
    "dial": "+1684",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AD",
    "name": "Andorra",
    "dial": "+376",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AO",
    "name": "Angola",
    "dial": "+244",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AI",
    "name": "Anguilla",
    "dial": "+1264",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AQ",
    "name": "Antarctica",
    "dial": "+672",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AG",
    "name": "Antigua and Barbuda",
    "dial": "+1268",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AR",
    "name": "Argentina",
    "dial": "+54",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AM",
    "name": "Armenia",
    "dial": "+374",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AW",
    "name": "Aruba",
    "dial": "+297",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AU",
    "name": "Australia",
    "dial": "+61",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "AT",
    "name": "Austria",
    "dial": "+43",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AZ",
    "name": "Azerbaijan",
    "dial": "+994",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BS",
    "name": "Bahamas",
    "dial": "+1242",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BH",
    "name": "Bahrain",
    "dial": "+973",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BD",
    "name": "Bangladesh",
    "dial": "+880",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BB",
    "name": "Barbados",
    "dial": "+1246",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BY",
    "name": "Belarus",
    "dial": "+375",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BE",
    "name": "Belgium",
    "dial": "+32",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "BZ",
    "name": "Belize",
    "dial": "+501",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BJ",
    "name": "Benin",
    "dial": "+229",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BM",
    "name": "Bermuda",
    "dial": "+1441",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BT",
    "name": "Bhutan",
    "dial": "+975",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BO",
    "name": "Bolivia, Plurinational State of",
    "dial": "+591",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BA",
    "name": "Bosnia and Herzegovina",
    "dial": "+387",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BW",
    "name": "Botswana",
    "dial": "+267",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BR",
    "name": "Brazil",
    "dial": "+55",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IO",
    "name": "British Indian Ocean Territory",
    "dial": "+246",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BN",
    "name": "Brunei Darussalam",
    "dial": "+673",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BG",
    "name": "Bulgaria",
    "dial": "+359",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BF",
    "name": "Burkina Faso",
    "dial": "+226",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BI",
    "name": "Burundi",
    "dial": "+257",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KH",
    "name": "Cambodia",
    "dial": "+855",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CM",
    "name": "Cameroon",
    "dial": "+237",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CA",
    "name": "Canada",
    "dial": "+1",
    "minLen": 10,
    "maxLen": 10
  },
  {
    "code": "CV",
    "name": "Cape Verde",
    "dial": "+238",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KY",
    "name": "Cayman Islands",
    "dial": "+345",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CF",
    "name": "Central African Republic",
    "dial": "+236",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TD",
    "name": "Chad",
    "dial": "+235",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CL",
    "name": "Chile",
    "dial": "+56",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CN",
    "name": "China",
    "dial": "+86",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CX",
    "name": "Christmas Island",
    "dial": "+61",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CC",
    "name": "Cocos (Keeling) Islands",
    "dial": "+61",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CO",
    "name": "Colombia",
    "dial": "+57",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KM",
    "name": "Comoros",
    "dial": "+269",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CG",
    "name": "Congo",
    "dial": "+242",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CD",
    "name": "Congo, The Democratic Republic of the Congo",
    "dial": "+243",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CK",
    "name": "Cook Islands",
    "dial": "+682",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CR",
    "name": "Costa Rica",
    "dial": "+506",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CI",
    "name": "Cote d'Ivoire",
    "dial": "+225",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "HR",
    "name": "Croatia",
    "dial": "+385",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CU",
    "name": "Cuba",
    "dial": "+53",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CY",
    "name": "Cyprus",
    "dial": "+357",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CZ",
    "name": "Czech Republic",
    "dial": "+420",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DK",
    "name": "Denmark",
    "dial": "+45",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DJ",
    "name": "Djibouti",
    "dial": "+253",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DM",
    "name": "Dominica",
    "dial": "+1767",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DO",
    "name": "Dominican Republic",
    "dial": "+1849",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "EC",
    "name": "Ecuador",
    "dial": "+593",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "EG",
    "name": "Egypt",
    "dial": "+20",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SV",
    "name": "El Salvador",
    "dial": "+503",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GQ",
    "name": "Equatorial Guinea",
    "dial": "+240",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ER",
    "name": "Eritrea",
    "dial": "+291",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "EE",
    "name": "Estonia",
    "dial": "+372",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ET",
    "name": "Ethiopia",
    "dial": "+251",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FK",
    "name": "Falkland Islands (Malvinas)",
    "dial": "+500",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FO",
    "name": "Faroe Islands",
    "dial": "+298",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FJ",
    "name": "Fiji",
    "dial": "+679",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FI",
    "name": "Finland",
    "dial": "+358",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FR",
    "name": "France",
    "dial": "+33",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "GF",
    "name": "French Guiana",
    "dial": "+594",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PF",
    "name": "French Polynesia",
    "dial": "+689",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GA",
    "name": "Gabon",
    "dial": "+241",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GM",
    "name": "Gambia",
    "dial": "+220",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GE",
    "name": "Georgia",
    "dial": "+995",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "DE",
    "name": "Germany",
    "dial": "+49",
    "minLen": 10,
    "maxLen": 11
  },
  {
    "code": "GH",
    "name": "Ghana",
    "dial": "+233",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GI",
    "name": "Gibraltar",
    "dial": "+350",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GR",
    "name": "Greece",
    "dial": "+30",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GL",
    "name": "Greenland",
    "dial": "+299",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GD",
    "name": "Grenada",
    "dial": "+1473",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GP",
    "name": "Guadeloupe",
    "dial": "+590",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GU",
    "name": "Guam",
    "dial": "+1671",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GT",
    "name": "Guatemala",
    "dial": "+502",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GG",
    "name": "Guernsey",
    "dial": "+44",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GN",
    "name": "Guinea",
    "dial": "+224",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GW",
    "name": "Guinea-Bissau",
    "dial": "+245",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GY",
    "name": "Guyana",
    "dial": "+595",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "HT",
    "name": "Haiti",
    "dial": "+509",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VA",
    "name": "Holy See (Vatican City State)",
    "dial": "+379",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "HN",
    "name": "Honduras",
    "dial": "+504",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "HK",
    "name": "Hong Kong",
    "dial": "+852",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "HU",
    "name": "Hungary",
    "dial": "+36",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IS",
    "name": "Iceland",
    "dial": "+354",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IN",
    "name": "India",
    "dial": "+91",
    "minLen": 10,
    "maxLen": 10
  },
  {
    "code": "ID",
    "name": "Indonesia",
    "dial": "+62",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IR",
    "name": "Iran, Islamic Republic of Persian Gulf",
    "dial": "+98",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IQ",
    "name": "Iraq",
    "dial": "+964",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IE",
    "name": "Ireland",
    "dial": "+353",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IM",
    "name": "Isle of Man",
    "dial": "+44",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IL",
    "name": "Israel",
    "dial": "+972",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "IT",
    "name": "Italy",
    "dial": "+39",
    "minLen": 9,
    "maxLen": 10
  },
  {
    "code": "JM",
    "name": "Jamaica",
    "dial": "+1876",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "JP",
    "name": "Japan",
    "dial": "+81",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "JE",
    "name": "Jersey",
    "dial": "+44",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "JO",
    "name": "Jordan",
    "dial": "+962",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KZ",
    "name": "Kazakhstan",
    "dial": "+77",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KE",
    "name": "Kenya",
    "dial": "+254",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KI",
    "name": "Kiribati",
    "dial": "+686",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KP",
    "name": "Korea, Democratic People's Republic of Korea",
    "dial": "+850",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KR",
    "name": "Korea, Republic of South Korea",
    "dial": "+82",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KW",
    "name": "Kuwait",
    "dial": "+965",
    "minLen": 8,
    "maxLen": 8
  },
  {
    "code": "KG",
    "name": "Kyrgyzstan",
    "dial": "+996",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LA",
    "name": "Laos",
    "dial": "+856",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LV",
    "name": "Latvia",
    "dial": "+371",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LB",
    "name": "Lebanon",
    "dial": "+961",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LS",
    "name": "Lesotho",
    "dial": "+266",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LR",
    "name": "Liberia",
    "dial": "+231",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LY",
    "name": "Libyan Arab Jamahiriya",
    "dial": "+218",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LI",
    "name": "Liechtenstein",
    "dial": "+423",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LT",
    "name": "Lithuania",
    "dial": "+370",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LU",
    "name": "Luxembourg",
    "dial": "+352",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MO",
    "name": "Macao",
    "dial": "+853",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MK",
    "name": "Macedonia",
    "dial": "+389",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MG",
    "name": "Madagascar",
    "dial": "+261",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MW",
    "name": "Malawi",
    "dial": "+265",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MY",
    "name": "Malaysia",
    "dial": "+60",
    "minLen": 9,
    "maxLen": 10
  },
  {
    "code": "MV",
    "name": "Maldives",
    "dial": "+960",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ML",
    "name": "Mali",
    "dial": "+223",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MT",
    "name": "Malta",
    "dial": "+356",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MH",
    "name": "Marshall Islands",
    "dial": "+692",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MQ",
    "name": "Martinique",
    "dial": "+596",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MR",
    "name": "Mauritania",
    "dial": "+222",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MU",
    "name": "Mauritius",
    "dial": "+230",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "YT",
    "name": "Mayotte",
    "dial": "+262",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MX",
    "name": "Mexico",
    "dial": "+52",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "FM",
    "name": "Micronesia, Federated States of Micronesia",
    "dial": "+691",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MD",
    "name": "Moldova",
    "dial": "+373",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MC",
    "name": "Monaco",
    "dial": "+377",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MN",
    "name": "Mongolia",
    "dial": "+976",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ME",
    "name": "Montenegro",
    "dial": "+382",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MS",
    "name": "Montserrat",
    "dial": "+1664",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MA",
    "name": "Morocco",
    "dial": "+212",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MZ",
    "name": "Mozambique",
    "dial": "+258",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MM",
    "name": "Myanmar",
    "dial": "+95",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NA",
    "name": "Namibia",
    "dial": "+264",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NR",
    "name": "Nauru",
    "dial": "+674",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NP",
    "name": "Nepal",
    "dial": "+977",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NL",
    "name": "Netherlands",
    "dial": "+31",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "AN",
    "name": "Netherlands Antilles",
    "dial": "+599",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NC",
    "name": "New Caledonia",
    "dial": "+687",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NZ",
    "name": "New Zealand",
    "dial": "+64",
    "minLen": 8,
    "maxLen": 10
  },
  {
    "code": "NI",
    "name": "Nicaragua",
    "dial": "+505",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NE",
    "name": "Niger",
    "dial": "+227",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NG",
    "name": "Nigeria",
    "dial": "+234",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NU",
    "name": "Niue",
    "dial": "+683",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NF",
    "name": "Norfolk Island",
    "dial": "+672",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MP",
    "name": "Northern Mariana Islands",
    "dial": "+1670",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "NO",
    "name": "Norway",
    "dial": "+47",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "OM",
    "name": "Oman",
    "dial": "+968",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PK",
    "name": "Pakistan",
    "dial": "+92",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PW",
    "name": "Palau",
    "dial": "+680",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PS",
    "name": "Palestinian Territory, Occupied",
    "dial": "+970",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PA",
    "name": "Panama",
    "dial": "+507",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PG",
    "name": "Papua New Guinea",
    "dial": "+675",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PY",
    "name": "Paraguay",
    "dial": "+595",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PE",
    "name": "Peru",
    "dial": "+51",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PH",
    "name": "Philippines",
    "dial": "+63",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PN",
    "name": "Pitcairn",
    "dial": "+872",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PL",
    "name": "Poland",
    "dial": "+48",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PT",
    "name": "Portugal",
    "dial": "+351",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PR",
    "name": "Puerto Rico",
    "dial": "+1939",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "QA",
    "name": "Qatar",
    "dial": "+974",
    "minLen": 8,
    "maxLen": 8
  },
  {
    "code": "RE",
    "name": "Reunion",
    "dial": "+262",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "RO",
    "name": "Romania",
    "dial": "+40",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "RU",
    "name": "Russia",
    "dial": "+7",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "RW",
    "name": "Rwanda",
    "dial": "+250",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "BL",
    "name": "Saint Barthelemy",
    "dial": "+590",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SH",
    "name": "Saint Helena, Ascension and Tristan Da Cunha",
    "dial": "+290",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "KN",
    "name": "Saint Kitts and Nevis",
    "dial": "+1869",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "LC",
    "name": "Saint Lucia",
    "dial": "+1758",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "MF",
    "name": "Saint Martin",
    "dial": "+590",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "PM",
    "name": "Saint Pierre and Miquelon",
    "dial": "+508",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VC",
    "name": "Saint Vincent and the Grenadines",
    "dial": "+1784",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "WS",
    "name": "Samoa",
    "dial": "+685",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SM",
    "name": "San Marino",
    "dial": "+378",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ST",
    "name": "Sao Tome and Principe",
    "dial": "+239",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SA",
    "name": "Saudi Arabia",
    "dial": "+966",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "SN",
    "name": "Senegal",
    "dial": "+221",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "RS",
    "name": "Serbia",
    "dial": "+381",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SC",
    "name": "Seychelles",
    "dial": "+248",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SL",
    "name": "Sierra Leone",
    "dial": "+232",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SG",
    "name": "Singapore",
    "dial": "+65",
    "minLen": 8,
    "maxLen": 8
  },
  {
    "code": "SK",
    "name": "Slovakia",
    "dial": "+421",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SI",
    "name": "Slovenia",
    "dial": "+386",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SB",
    "name": "Solomon Islands",
    "dial": "+677",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SO",
    "name": "Somalia",
    "dial": "+252",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ZA",
    "name": "South Africa",
    "dial": "+27",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "GS",
    "name": "South Georgia and the South Sandwich Islands",
    "dial": "+500",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SS",
    "name": "South Sudan",
    "dial": "+211",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ES",
    "name": "Spain",
    "dial": "+34",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "LK",
    "name": "Sri Lanka",
    "dial": "+94",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "SD",
    "name": "Sudan",
    "dial": "+249",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SR",
    "name": "Suriname",
    "dial": "+597",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SJ",
    "name": "Svalbard and Jan Mayen",
    "dial": "+47",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SZ",
    "name": "Swaziland",
    "dial": "+268",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "SE",
    "name": "Sweden",
    "dial": "+46",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "CH",
    "name": "Switzerland",
    "dial": "+41",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "SY",
    "name": "Syrian Arab Republic",
    "dial": "+963",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TW",
    "name": "Taiwan",
    "dial": "+886",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TJ",
    "name": "Tajikistan",
    "dial": "+992",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TZ",
    "name": "Tanzania, United Republic of Tanzania",
    "dial": "+255",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TH",
    "name": "Thailand",
    "dial": "+66",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TL",
    "name": "Timor-Leste",
    "dial": "+670",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TG",
    "name": "Togo",
    "dial": "+228",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TK",
    "name": "Tokelau",
    "dial": "+690",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TO",
    "name": "Tonga",
    "dial": "+676",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TT",
    "name": "Trinidad and Tobago",
    "dial": "+1868",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TN",
    "name": "Tunisia",
    "dial": "+216",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TR",
    "name": "Turkey",
    "dial": "+90",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TM",
    "name": "Turkmenistan",
    "dial": "+993",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TC",
    "name": "Turks and Caicos Islands",
    "dial": "+1649",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "TV",
    "name": "Tuvalu",
    "dial": "+688",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "UG",
    "name": "Uganda",
    "dial": "+256",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "UA",
    "name": "Ukraine",
    "dial": "+380",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "AE",
    "name": "United Arab Emirates",
    "dial": "+971",
    "minLen": 9,
    "maxLen": 9
  },
  {
    "code": "GB",
    "name": "United Kingdom",
    "dial": "+44",
    "minLen": 10,
    "maxLen": 10
  },
  {
    "code": "US",
    "name": "United States",
    "dial": "+1",
    "minLen": 10,
    "maxLen": 10
  },
  {
    "code": "UY",
    "name": "Uruguay",
    "dial": "+598",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "UZ",
    "name": "Uzbekistan",
    "dial": "+998",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VU",
    "name": "Vanuatu",
    "dial": "+678",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VE",
    "name": "Venezuela, Bolivarian Republic of Venezuela",
    "dial": "+58",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VN",
    "name": "Vietnam",
    "dial": "+84",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VG",
    "name": "Virgin Islands, British",
    "dial": "+1284",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "VI",
    "name": "Virgin Islands, U.S.",
    "dial": "+1340",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "WF",
    "name": "Wallis and Futuna",
    "dial": "+681",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "YE",
    "name": "Yemen",
    "dial": "+967",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ZM",
    "name": "Zambia",
    "dial": "+260",
    "minLen": 5,
    "maxLen": 15
  },
  {
    "code": "ZW",
    "name": "Zimbabwe",
    "dial": "+263",
    "minLen": 5,
    "maxLen": 15
  }
];

function CustomSelect({ value, onChange, options, placeholder = "Select option", style = {}, disabled = false, showSearch = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const selectedOption = options.find(opt => opt.value === value);

  const filteredOptions = showSearch
    ? options.filter(opt => {
      const textToSearch = typeof opt.label === 'string'
        ? opt.label
        : (opt.searchText || opt.value || '');
      return textToSearch.toLowerCase().includes(searchQuery.toLowerCase());
    })
    : options;

  return (
    <div
      className="autocomplete-container"
      tabIndex={disabled ? -1 : 0}
      style={{ position: 'relative', width: '100%', outline: 'none', ...style }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false);
          setSearchQuery('');
        }
      }}
    >
      <div
        className="select-trigger"
        onClick={() => {
          if (!disabled) {
            setIsOpen(!isOpen);
            if (!isOpen) setSearchQuery('');
          }
        }}
        style={{
          padding: '11px 14px',
          border: '1px solid #d1d5db',
          borderRadius: 'var(--radius)',
          fontSize: '14px',
          color: disabled ? '#9ca3af' : (selectedOption ? 'var(--text-main)' : 'var(--text-muted)'),
          backgroundColor: disabled ? '#f3f4f6' : '#fafafa',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          userSelect: 'none'
        }}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        {!disabled && <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>▼</span>}
      </div>
      {isOpen && !disabled && (
        <div
          className="autocomplete-dropdown"
          onMouseDown={e => {
            const isInput = e.target.tagName === 'INPUT';
            if (!isInput) {
              e.preventDefault();
            }
          }}
          style={{
            maxHeight: '250px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {showSearch && (
            <div style={{ padding: '6px', position: 'sticky', top: 0, backgroundColor: '#ffffff', borderBottom: '1px solid #f3f4f6', zIndex: 1 }}>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '6px 10px',
                  fontSize: '13px',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          )}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {filteredOptions.map(opt => (
              <div
                key={opt.value}
                className="dropdown-item"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                  setSearchQuery('');
                }}
                style={{
                  fontWeight: opt.value === value ? '600' : 'normal'
                }}
              >
                {opt.label}
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div style={{ padding: '10px', fontSize: '13px', color: '#9ca3af', textAlign: 'center' }}>
                No matches found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


// async function depositTO(){
//     const res = await axios.get(
//   'https://lankaexpressprintrecipt-20113900930.development.catalystserverless.eu/depositTo',
//   {
//     headers: { 'Content-Type': 'application/json' }
//   }
// );

// console.log(res);
// return res;

// }

// depositTO();

function AddressPopover({ addresses, onSelect, onAddAddress, onClose }) {
  return (
    <div
      className="address-popover"
      style={{
        position: 'absolute',
        top: '40px',
        right: '10px',
        backgroundColor: '#ffffff',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        width: '320px',
        maxHeight: '280px',
        overflowY: 'auto',
        zIndex: 50,
        padding: '8px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f3f4f6', paddingBottom: '6px', marginBottom: '6px' }}>
        <span style={{ fontWeight: '600', fontSize: '13px', color: 'var(--primary-color)' }}>Select Address</span>
        <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold' }}>✕</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {addresses.map((addr, idx) => (
          <div
            key={addr.address_id || idx}
            onClick={() => onSelect(addr)}
            style={{
              padding: '8px',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              fontSize: '12px',
              border: '1px solid #f3f4f6',
              textAlign: 'left'
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{addr.attention}</div>
            <div style={{ color: '#4b5563' }}>{addr.address} {addr.street2}</div>
            <div style={{ color: '#4b5563' }}>{addr.city}, {addr.country}</div>
            {addr.phone && <div style={{ color: '#6b7280' }}>Phone: {addr.phone}</div>}
          </div>
        ))}
        {addresses.length === 0 && (
          <div style={{ padding: '12px', textAlign: 'center', fontSize: '12px', color: '#6b7280' }}>
            No addresses found
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onAddAddress}
        style={{
          width: '100%',
          marginTop: '8px',
          padding: '8px',
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          border: '1px dashed #bfdbfe',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px',
          fontWeight: '600',
          textAlign: 'center'
        }}
      >
        ＋ New Address
      </button>
    </div>
  );
}

const getApiUrl = (path) => {
  if (window.location.hostname.includes('onslate.eu') || window.location.hostname.includes('catalystserverless.eu') || window.location.hostname.includes('lankaexpresslogi.com')) {
    const isDev = window.location.hostname.includes('vkwkhcdl') || window.location.hostname.includes('development') || window.location.hostname.includes('erp-booking') || window.location.hostname.includes('dev-erp');
    const domain = isDev
      ? 'https://lankaexpressprintrecipt-20113900930.development.catalystserverless.eu'
      : 'https://lankaexpressprintrecipt-20113900930.catalystserverless.eu';

    // Strip function prefix to match the API Gateway routes
    if (path.startsWith('/server/lanka_express_print_recipt_function')) {
      return `${domain}${path.replace('/server/lanka_express_print_recipt_function', '')}`;
    }
    if (path.startsWith('/server/lanka_express_invoice_api/invoices-pdf') ||
      path.startsWith('/server/lanka_express_invoice_api/salesperson/check-or-create') ||
      path.startsWith('/server/lanka_express_invoice_api/customers-addresses')) {
      return `${domain}${path.replace('/server/lanka_express_invoice_api', '')}`;
    }
    return `${domain}${path}`;
  }
  return path;
};

const calculateSourceOfSupply = (locationName) => {
  if (!locationName) return '—';
  const name = locationName.trim();
  const lowerName = name.toLowerCase();

  if (
    lowerName.includes('napoli cavour') ||
    lowerName.includes('bucurești') ||
    lowerName.includes('bucuresti') ||
    lowerName.includes('paris') ||
    lowerName.includes('warehouse rome') ||
    lowerName.includes('agents')
  ) {
    return '';
  }

  if (lowerName.includes('wembley')) {
    return 'England';
  }

  if (
    lowerName.includes('milano') ||
    lowerName.includes('agostino') ||
    lowerName.includes('zara') ||
    lowerName.includes('pastuer') ||
    lowerName.includes('pasteur')
  ) {
    return 'Ml';
  }

  if (name.length >= 3) {
    return name.charAt(0).toUpperCase() + name.charAt(2).toLowerCase();
  } else if (name.length > 0) {
    return name.charAt(0).toUpperCase();
  }
  return '—';
};

export default function App({ user }) {
  // State for metadata dropdowns
  const [metadata, setMetadata] = useState({
    customers: [],
    items: [],
    locations: [],
    salespersons: [],
    branches: [],
    pricelist: [],
    currencies: [],
    serviceTypes: [],
    series: [],
    collectFroms: [],
    depositAccounts: [],
    deposit_to: []
  });

  const [authChecking, setAuthChecking] = useState(!user);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [metaError, setMetaError] = useState(null);

  const [errors, setErrors] = useState({});
  const [custErrors, setCustErrors] = useState({});
  const [billingPhoneCode, setBillingPhoneCode] = useState('IT');
  const [billingPhoneNum, setBillingPhoneNum] = useState('');
  const [shippingPhoneCode, setShippingPhoneCode] = useState('LK');
  const [shippingPhoneNum, setShippingPhoneNum] = useState('');
  const [addressPhoneCode, setAddressPhoneCode] = useState('IT');
  const [addressPhoneNum, setAddressPhoneNum] = useState('');
  const [addrErrors, setAddrErrors] = useState({});

  // Selected state
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [customerAddresses, setCustomerAddresses] = useState([]);
  const [selectedBillingAddress, setSelectedBillingAddress] = useState(null);
  const [selectedShippingAddress, setSelectedShippingAddress] = useState(null);
  const [showBillingPopover, setShowBillingPopover] = useState(false);
  const [showShippingPopover, setShowShippingPopover] = useState(false);
  const [showAddAddressModal, setShowAddAddressModal] = useState(null);
  const [submittingAddress, setSubmittingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    attention: '',
    address: '',
    street2: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: '',
    fax: ''
  });

  // Modal states
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [submittingCustomer, setSubmittingCustomer] = useState(false);
  const [showSalesPersonModal, setShowSalesPersonModal] = useState(false);
  const [submittingSalesPerson, setSubmittingSalesPerson] = useState(false);
  const [newSalesPerson, setNewSalesPerson] = useState({
    sales_person: '',
    email_id: '',
    role_type: ''
  });
  const [salesPersonErrors, setSalesPersonErrors] = useState({});
  const [salesPersonSuccess, setSalesPersonSuccess] = useState(false);
  const [salesPersonApiError, setSalesPersonApiError] = useState(null);
  const [customerSuccess, setCustomerSuccess] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    customer_name: '',
    currency_code: 'EUR',
    billing_attention: '',
    billing_address: '',
    billing_street2: '',
    billing_city: '',
    billing_state: '',
    billing_zip: '',
    billing_country: '',
    billing_phone: '',
    billing_fax: '',
    shipping_attention: '',
    shipping_address: '',
    shipping_street2: '',
    shipping_city: '',
    shipping_state: '',
    shipping_zip: '',
    shipping_country: '',
    shipping_phone: '',
    shipping_fax: '',
    cf_id_type: '',
    cf_id_no: ''
  });

  // Invoice form state
  const [bookingNo, setBookingNo] = useState(() => `BK-${Math.floor(100000 + Math.random() * 900000)}`);
  const [currency, setCurrency] = useState('EUR');
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentTerms, setPaymentTerms] = useState('0');
  const [dueDate, setDueDate] = useState('');
  const [location, setLocation] = useState('');
  const [warehouseLabel, setWarehouseLabel] = useState('—');
  const [sourceOfSupply, setSourceOfSupply] = useState('—');
  const [salesperson, setSalesperson] = useState('');
  const [shipDate, setShipDate] = useState('');
  const [branchCollection, setBranchCollection] = useState('');
  const [collectFrom, setCollectFrom] = useState('Branch');
  const [promoCode, setPromoCode] = useState('');
  const [lifeInsurance, setLifeInsurance] = useState('No');
  const [itemsValue, setItemsValue] = useState('');
  const [idType, setIdType] = useState('');
  const [idNo, setIdNo] = useState('');
  const [noteField, setNoteField] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [openUrl, setOpenUrl] = useState('');
  const [eachBoxWeight, setEachBoxWeight] = useState('');
  const [actualWeight, setActualWeight] = useState(0);
  const [numBoxes, setNumBoxes] = useState(0);

  //payment mode state 
  const [paymentRows, setPaymentRows] = useState([
    {
      paymentMode: null,
      depositTo: null,
      amountReceived: "",
      paymentDate: ""
    }
  ]);

  const addPaymentRow = () => {
    setPaymentRows(prev => [
      ...prev,
      {
        paymentMode: null,
        depositTo: null,
        amountReceived: "",
        paymentDate: ""
      }
    ]);
  };

  const handlePaymentRowChange = (index, field, value) => {
    const updatedRows = [...paymentRows];
    updatedRows[index][field] = value;
    setPaymentRows(updatedRows);
  };

  const removePaymentRow = (index) => {
    setPaymentRows((prev) => prev.filter((_, i) => i !== index));
  };

  // Line items state
  const [lineItems, setLineItems] = useState([
    { id: Date.now(), item_id: '', name: '', quantity: 1, rate: 0, discount: 0, amount: 0, search: '', showDropdown: false }
  ]);

  // Adjustments & Totals
  const [shippingCharge, setShippingCharge] = useState(0);
  const [adjustment, setAdjustment] = useState(0);
  const [isPaymentReceived, setIsPaymentReceived] = useState(false);
  const [paymentMode, setPaymentMode] = useState('');
  const [depositTo, setDepositTo] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [termsConditions, setTermsConditions] = useState('');

  // Submit / Success state
  const [submitting, setSubmitting] = useState(false);
  const [createdInvoice, setCreatedInvoice] = useState(null);
  const [printingLabel, setPrintingLabel] = useState(false);
  const [booksApiError, setBooksApiError] = useState(null);

  const [currentUser, setCurrentUser] = useState(user || null);
  const [isSalespersonDisabled, setIsSalespersonDisabled] = useState(false);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  const getErrorMessage = (err) => {
    if (!err) return '';
    if (typeof err === 'string') return err;
    if (err.message) return err.message;
    if (err.error) {
      if (typeof err.error === 'string') return err.error;
      if (err.error.message) return err.error.message;
    }
    return JSON.stringify(err);
  };

  useEffect(() => {
    if (user) return;
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isLocal) {
      setCurrentUser({ first_name: 'Local', last_name: 'Dev', role_name: 'App Administrator', email_address: 'admin@lankaexpresslogi.com' });
      setAuthChecking(false);
      return;
    }

    let checkCount = 0;
    const checkAuth = () => {
      if (window.catalyst && window.catalyst.auth) {
        window.catalyst.auth.isUserAuthenticated()
          .then(res => {
            const user = res.content || res;
            const hasError = user && (user.error_code || user.message === 'Pattern not matched');
            const isValidUser = user && typeof user === 'object' && (user.first_name || user.email_address || user.email_id || user.email);

            if (res.status === false || res.status === 'failure' || hasError || !isValidUser) {
              window.location.href = '/__catalyst/auth/login';
            } else {
              setCurrentUser(user);
              setAuthChecking(false);
            }
          })
          .catch(() => {
            window.location.href = '/__catalyst/auth/login';
          });
      } else {
        checkCount++;
        if (checkCount < 100) {
          setTimeout(checkAuth, 50);
        } else {
          window.location.href = '/__catalyst/auth/login';
        }
      }
    };

    checkAuth();
  }, []);



  useEffect(() => {
    if (!currentUser || authChecking) return;

    setLoading(true);
    fetch(getApiUrl('/server/lanka_express_invoice_api/metadata'))
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        const locations = data.locations || [];
        const series = data.series || [];
        setMetadata({
          customers: data.customers || [],
          items: data.items || [],
          locations: locations,
          salespersons: data.salespersons || [],
          branches: data.branches || [],
          pricelist: data.pricelist || [],
          currencies: data.currencies || [],
          serviceTypes: data.serviceTypes || [],
          series: series,
          collectFroms: data.collectFroms || [],
          depositAccounts: data.depositAccounts || [],
          deposit_to: data.deposit_to || []

        });
        setFilteredCustomers(data.customers || []);
        const milanoLoc = locations.find(l => l.location === 'Milano Warehouse');
        if (milanoLoc) {
          setLocation(milanoLoc.ROWID);
          setWarehouseLabel(milanoLoc.location);
          setSourceOfSupply(calculateSourceOfSupply(milanoLoc.location));
          const milanoSeries = series.find(s => String(s.location_row_id) === String(milanoLoc.ROWID));
          if (milanoSeries) {
            setBookingNo(milanoSeries.series_name);
          } else {
            setBookingNo('Default Transaction Series');
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching metadata:', err);
        setMetaError(err.message);
        setLoading(false);
      });
  }, [currentUser, authChecking]);

  useEffect(() => {
    if (selectedCustomer && customerSearch === selectedCustomer.customer_name) {
      return;
    }
    const delayDebounceFn = setTimeout(() => {
      fetch(getApiUrl(`/server/lanka_express_invoice_api/customers/search?q=${encodeURIComponent(customerSearch)}`))
        .then(res => res.json())
        .then(data => {
          setFilteredCustomers(Array.isArray(data) ? data : []);
        })
        .catch(err => {
          console.error(err);
          setFilteredCustomers([]);
        });
    }, 650);

    return () => clearTimeout(delayDebounceFn);
  }, [customerSearch, selectedCustomer]);

  // Calculate Due Date based on terms
  useEffect(() => {
    if (!bookingDate) return;
    const date = new Date(bookingDate);
    date.setDate(date.getDate() + parseInt(paymentTerms));
    setDueDate(date.toISOString().split('T')[0]);
  }, [bookingDate, paymentTerms]);

  // Handle Box Weight calculation
  useEffect(() => {
    let weightSum = 0;
    let boxCount = 0;
    if (eachBoxWeight) {
      const parts = eachBoxWeight.split('+').map(p => p.trim());
      parts.forEach(p => {
        const val = parseFloat(p);
        if (!isNaN(val)) {
          weightSum += val;
          boxCount += 1;
        }
      });
    }
    setActualWeight(weightSum);
    setNumBoxes(boxCount);
  }, [eachBoxWeight]);

  const generateBookingNumber = () => {
    setBookingNo(`BK-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleLocationChange = (val) => {
    setLocation(val);
    const locObj = metadata.locations.find(l => l.ROWID === val);
    if (locObj) {
      setWarehouseLabel(locObj.location);
      setSourceOfSupply(calculateSourceOfSupply(locObj.location));
      const matched = metadata.series.find(s => String(s.location_row_id) === String(val));
      if (matched) {
        setBookingNo(matched.series_name);
      } else {
        setBookingNo('Default Transaction Series');
      }
    } else {
      setWarehouseLabel('—');
      setSourceOfSupply('—');
      setBookingNo('');
    }
  };

  const getCurrencySymbol = (code) => {
    const symbols = { EUR: '€', RON: 'RON', GBP: '£', USD: '$' };
    return symbols[code] || code;
  };

  const handleSelectCustomer = (cust) => {
    setSelectedCustomer(cust);
    setCustomerSearch(cust.customer_name);
    setShowCustomerDropdown(false);

    setIdType(cust.cf_id_type || '');
    setIdNo(cust.cf_id_no || '');

    setCurrency(cust.currency_code || 'EUR');

    const defaultBilling = {
      address_id: 'default_billing',
      attention: cust.billing_attention || cust.customer_name || '',
      address: cust.billing_address || '',
      street2: cust.billing_street2 || '',
      city: cust.billing_city || '',
      state: cust.billing_state || '',
      zip: cust.billing_zip || '',
      country: cust.billing_country || '',
      phone: cust.billing_phone || '',
      fax: cust.billing_fax || ''
    };
    const defaultShipping = {
      address_id: 'default_shipping',
      attention: cust.shipping_attention || cust.customer_name || '',
      address: cust.shipping_address || '',
      street2: cust.shipping_street2 || '',
      city: cust.shipping_city || '',
      state: cust.shipping_state || '',
      zip: cust.shipping_zip || '',
      country: cust.shipping_country || '',
      phone: cust.shipping_phone || '',
      fax: cust.shipping_fax || ''
    };

    const combined = [];
    if (cust.billing_address) combined.push(defaultBilling);
    if (cust.shipping_address) combined.push(defaultShipping);

    setCustomerAddresses(combined);
    setSelectedBillingAddress(cust.billing_address ? defaultBilling : null);
    setSelectedShippingAddress(cust.shipping_address ? defaultShipping : null);
  };

  const loadZohoAddresses = async (customerIdVal) => {
    if (!customerIdVal) return;
    try {
      const res = await fetch(getApiUrl(`/server/lanka_express_invoice_api/customers-addresses?customer_id=${customerIdVal}`));
      const data = await res.json();
      const addrs = Array.isArray(data) ? data : [];

      const defaultBilling = {
        address_id: 'default_billing',
        attention: selectedCustomer.billing_attention || selectedCustomer.customer_name || '',
        address: selectedCustomer.billing_address || '',
        street2: selectedCustomer.billing_street2 || '',
        city: selectedCustomer.billing_city || '',
        state: selectedCustomer.billing_state || '',
        zip: selectedCustomer.billing_zip || '',
        country: selectedCustomer.billing_country || '',
        phone: selectedCustomer.billing_phone || '',
        fax: selectedCustomer.billing_fax || ''
      };
      const defaultShipping = {
        address_id: 'default_shipping',
        attention: selectedCustomer.shipping_attention || selectedCustomer.customer_name || '',
        address: selectedCustomer.shipping_address || '',
        street2: selectedCustomer.shipping_street2 || '',
        city: selectedCustomer.shipping_city || '',
        state: selectedCustomer.shipping_state || '',
        zip: selectedCustomer.shipping_zip || '',
        country: selectedCustomer.shipping_country || '',
        phone: selectedCustomer.shipping_phone || '',
        fax: selectedCustomer.shipping_fax || ''
      };

      const combined = [];
      const billingExists = addrs.some(a => a.address === selectedCustomer.billing_address && a.city === selectedCustomer.billing_city);
      if (selectedCustomer.billing_address && !billingExists) {
        combined.push(defaultBilling);
      }
      const shippingExists = addrs.some(a => a.address === selectedCustomer.shipping_address && a.city === selectedCustomer.shipping_city);
      if (selectedCustomer.shipping_address && !shippingExists) {
        combined.push(defaultShipping);
      }

      addrs.forEach(a => {
        combined.push(a);
      });

      setCustomerAddresses(combined);
    } catch (err) {
      console.error("Error loading addresses:", err);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    const newErrors = {};
    if (!newAddress.attention?.trim()) {
      newErrors.attention = 'Attention / Name is required';
    }
    if (!newAddress.address?.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!newAddress.city?.trim()) {
      newErrors.city = 'City is required';
    }
    if (!newAddress.country?.trim()) {
      newErrors.country = 'Country is required';
    }

    if (addressPhoneNum.trim()) {
      const selectedCountry = COUNTRY_CODES.find(c => c.code === addressPhoneCode);
      const min = selectedCountry ? selectedCountry.minLen : 5;
      const max = selectedCountry ? selectedCountry.maxLen : 15;
      const length = addressPhoneNum.length;
      if (length < min || length > max) {
        newErrors.phone = `Phone must be ${min === max ? `${min} digits` : `between ${min} and ${max} digits`} (Current: ${length} digits)`;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setAddrErrors(newErrors);
      return;
    }
    setAddrErrors({});

    setSubmittingAddress(true);
    const customerIdVal = selectedCustomer.ROWID;
    const addressCountry = COUNTRY_CODES.find(c => c.code === addressPhoneCode);
    const payload = {
      ...newAddress,
      phone: addressPhoneNum.trim() ? `${addressCountry ? addressCountry.dial : ''}${addressPhoneNum.trim()}` : ''
    };
    try {
      const res = await fetch(getApiUrl(`/server/lanka_express_invoice_api/customers-addresses?customer_id=${customerIdVal}`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.ROWID || data.address_id) {
        setCustomerAddresses(prev => [...prev, data]);
        if (showAddAddressModal === 'billing') {
          setSelectedBillingAddress(data);
        } else if (showAddAddressModal === 'shipping') {
          setSelectedShippingAddress(data);
        }
        setShowAddAddressModal(null);
        setAddressPhoneCode('IT');
        setAddressPhoneNum('');
        setAddrErrors({});
        setNewAddress({
          attention: '',
          address: '',
          street2: '',
          city: '',
          state: '',
          zip: '',
          country: '',
          phone: '',
          fax: ''
        });
        showToast('Address added successfully!');
      } else {
        setBooksApiError(data.error);
      }
    } catch (err) {
      console.error(err);
      setBooksApiError(err.message);
    }
    setSubmittingAddress(false);
  };

  const getItemRate = (itemId, curr = currency) => {
    const itemObj = metadata.items.find(i => i.item_id === itemId);
    if (!itemObj) return 0;

    if (curr === 'RON' || curr === 'GBP') {
      const match = metadata.pricelist.find(p => p.item_id === itemId && p.currency_code === curr && p.state && p.state.toLowerCase() === 'active');
      if (match) return parseFloat(match.pricelist_rate);
    }
    return parseFloat(itemObj.item_selling_price) || 0;
  };

  useEffect(() => {
    const updated = lineItems.map(item => {
      if (!item.item_id) return item;
      const rate = getItemRate(item.item_id, currency);
      const amount = item.quantity * rate * (1 - item.discount / 100);
      return { ...item, rate, amount };
    });
    setLineItems(updated);
  }, [currency]);

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!newCustomer.customer_name?.trim()) {
      newErrors.customer_name = 'Customer Name is required';
    }
    if (!newCustomer.currency_code?.trim()) {
      newErrors.currency_code = 'Currency Code is required';
    }
    if (!newCustomer.cf_id_type?.trim()) {
      newErrors.cf_id_type = 'ID Type is required';
    }
    if (!newCustomer.cf_id_no?.trim()) {
      newErrors.cf_id_no = 'ID No is required';
    }
    if (!newCustomer.billing_city?.trim()) {
      newErrors.billing_city = 'Billing City is required';
    }
    if (!newCustomer.shipping_city?.trim()) {
      newErrors.shipping_city = 'Shipping City is required';
    }

    if (billingPhoneNum.trim()) {
      const selectedCountry = COUNTRY_CODES.find(c => c.code === billingPhoneCode);
      const min = selectedCountry ? selectedCountry.minLen : 5;
      const max = selectedCountry ? selectedCountry.maxLen : 15;
      const length = billingPhoneNum.length;
      if (length < min || length > max) {
        newErrors.billing_phone = `Billing Phone must be ${min === max ? `${min} digits` : `between ${min} and ${max} digits`} (Current: ${length} digits)`;
      }
    }

    if (shippingPhoneNum.trim()) {
      const selectedCountry = COUNTRY_CODES.find(c => c.code === shippingPhoneCode);
      const min = selectedCountry ? selectedCountry.minLen : 5;
      const max = selectedCountry ? selectedCountry.maxLen : 15;
      const length = shippingPhoneNum.length;
      if (length < min || length > max) {
        newErrors.shipping_phone = `Shipping Phone must be ${min === max ? `${min} digits` : `between ${min} and ${max} digits`} (Current: ${length} digits)`;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setCustErrors(newErrors);
      return;
    }
    setCustErrors({});
    setSubmittingCustomer(true);

    const billingCountry = COUNTRY_CODES.find(c => c.code === billingPhoneCode);
    const shippingCountry = COUNTRY_CODES.find(c => c.code === shippingPhoneCode);
    const payload = {
      ...newCustomer,
      billing_phone: billingPhoneNum.trim() ? `${billingCountry ? billingCountry.dial : ''}${billingPhoneNum.trim()}` : '',
      shipping_phone: shippingPhoneNum.trim() ? `${shippingCountry ? shippingCountry.dial : ''}${shippingPhoneNum.trim()}` : ''
    };

    try {
      const res = await fetch(getApiUrl('/server/lanka_express_invoice_api/customers'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.ROWID || data.customer_id) {
        setMetadata(prev => ({
          ...prev,
          customers: [...prev.customers, data]
        }));
        handleSelectCustomer(data);
        setCustomerSuccess(true);
      } else {
        setBooksApiError(data.error);
      }
    } catch (err) {
      console.error(err);
      setBooksApiError(err.message);
    }
    setSubmittingCustomer(false);
  };

  const handleAddSalesPerson = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!newSalesPerson.sales_person?.trim()) {
      newErrors.sales_person = 'Sales Person Name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setSalesPersonErrors(newErrors);
      return;
    }
    setSalesPersonErrors({});
    setSubmittingSalesPerson(true);
    setSalesPersonApiError(null);

    const payload = {
      first_name: newSalesPerson.sales_person.trim(),
      last_name: '',
      email_id: newSalesPerson.email_id || '',
      role_name: 'Sales Person'
    };

    try {
      const res = await fetch(getApiUrl('/server/lanka_express_invoice_api/salesperson/check-or-create'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      const sp = data.salesperson;
      if (sp && sp.ROWID) {
        setMetadata(prev => ({
          ...prev,
          salespersons: [...prev.salespersons, sp]
        }));
        setSalesperson(sp.ROWID);
        setSalesPersonSuccess(true);
        setNewSalesPerson({ sales_person: '', email_id: '', role_type: '' });
      } else {
        setSalesPersonApiError(data.error || 'Failed to add Sales Person');
      }
    } catch (err) {
      console.error(err);
      setSalesPersonApiError(err.message);
    }
    setSubmittingSalesPerson(false);
  };

  // Line item CRUD
  const addLineItemRow = () => {
    setLineItems([...lineItems, { id: Date.now(), item_id: '', name: '', quantity: 1, rate: 0, discount: 0, amount: 0, search: '', showDropdown: false }]);
  };

  const removeLineItemRow = (id) => {
    if (lineItems.length === 1) return;
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const updateLineItem = (id, field, value) => {
    const updated = lineItems.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };

        if (field === 'item_id') {
          const itemObj = metadata.items.find(i => i.item_id === value);
          updatedItem.name = itemObj ? itemObj.item_name : '';
          updatedItem.rate = getItemRate(value);
        }

        // Recalculate amount
        const rate = field === 'rate' ? parseFloat(value) || 0 : updatedItem.rate;
        const qty = field === 'quantity' ? parseFloat(value) || 0 : updatedItem.quantity;
        const disc = field === 'discount' ? parseFloat(value) || 0 : updatedItem.discount;
        updatedItem.amount = qty * rate * (1 - disc / 100);
        return updatedItem;
      }
      return item;
    });
    setLineItems(updated);
  };

  // Totals calculations
  const subTotal = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const grandTotal = subTotal + parseFloat(shippingCharge || 0) + parseFloat(adjustment || 0);

  const handleSubmitInvoice = async () => {
    const newErrors = {};
    if (!selectedCustomer) newErrors.customer = 'Customer Name is required';
    if (!shipDate) newErrors.shipDate = 'Ship Date is required';
    if (!branchCollection) newErrors.branchCollection = 'Branch Collection is required';
    if (!serviceType) newErrors.serviceType = 'Service Type is required';
    if (!bookingNo) newErrors.bookingNo = 'Invoice # is required';
    if (isPaymentReceived) {
      if (isPaymentReceived) {
        const rowErrors = paymentRows.some(row =>
          !row.paymentMode || !row.depositTo || !row.amountReceived || !row.paymentDate
        );
        if (rowErrors) {
          newErrors.paymentMode = 'Please fill Payment Mode, Deposit To, Amount Received and Payment Date for all payment rows';
        }
      }
    }

    if (!eachBoxWeight) {
      newErrors.eachBoxWeight = 'Each Box Weight is required';
    } else {
      const weightRegex = /^\d+(\.\d+)?(\s*\+\s*\d+(\.\d+)?)*$/;
      if (!weightRegex.test(eachBoxWeight)) {
        newErrors.eachBoxWeight = "Invalid format. Use numbers/floats separated by '+', e.g. 10.2+23+44";
      }
    }

    if (isPaymentReceived) {
      const totalPaid = paymentRows.reduce((sum, row) => sum + (parseFloat(row.amountReceived) || 0), 0);
      if (totalPaid > grandTotal) {
        newErrors.paymentAmount = `Total payment amount (${getCurrencySymbol(currency)} ${totalPaid.toFixed(2)}) cannot exceed invoice total (${getCurrencySymbol(currency)} ${grandTotal.toFixed(2)})`;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    if (lineItems.some(i => !i.item_id)) {
      showToast('Please select an item for all rows');
      return;
    }

    const selectedSeries = metadata.series.find(s => s.series_name === bookingNo);

    setSubmitting(true);
    const paymentsPayload = isPaymentReceived
      ? paymentRows.map(row => ({
        payment_mode: row.paymentMode,
        deposit_to: row.depositTo,
        amount_received: parseFloat(row.amountReceived) || 0,
        payment_date: row.paymentDate
      }))
      : [];

    const invoicePayload = {
      customer_id: selectedCustomer.customer_id || selectedCustomer.ROWID,
      invoice_number: bookingNo,
      billing_address_id: selectedBillingAddress ? selectedBillingAddress.address_id : '',
      shipping_address_id: selectedShippingAddress ? selectedShippingAddress.address_id : '',
      autonumbergenerationgroup_id: selectedSeries ? selectedSeries.autonumbergenerationgroup_id : '',
      date: bookingDate,
      due_date: dueDate,
      notes: customerNotes,
      terms: termsConditions,
      salesperson_name: salesperson ? metadata.salespersons.find(s => s.ROWID === salesperson)?.sales_person : '',
      currency_code: currency,
      location: warehouseLabel,
      branch_collection: branchCollection ? metadata.branches.find(b => b.ROWID === branchCollection)?.branch_name : '',
      eachBoxWeight,
      id_type: idType,
      id_no: idNo,
      service_type: serviceType,
      promo_code: promoCode,
      life_insurance: lifeInsurance,
      items_value: itemsValue,
      collect_from: collectFrom,
      open_url: openUrl,
      shipping_charge: shippingCharge,
      adjustment: adjustment,
      is_payment_received: isPaymentReceived,
      payments: paymentsPayload,
      items: lineItems.map(i => ({
        item_id: i.item_id,
        name: i.name,
        rate: i.rate,
        quantity: i.quantity,
        discount: i.discount
      }))
    };

    try {
      const res = await fetch(getApiUrl('/server/lanka_express_invoice_api/invoices'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoicePayload)
      });
      const result = await res.json();
      if (result.status === 'success') {
        setCreatedInvoice(result.invoice);
        showToast('Invoice created successfully in Zoho Books!');
      } else {
        setBooksApiError(result.error);
      }
    } catch (err) {
      console.error(err);
      setBooksApiError(err.message);
    }
    setSubmitting(false);
  };

  const handlePrintLabel = () => {
    if (!createdInvoice) return;
    setPrintingLabel(true);

    // Call existing print receipt function route
    fetch(getApiUrl('/server/lanka_express_print_recipt_function/smartbrowz_pdf'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tracking_number: createdInvoice.invoice_number,
        ship_date: createdInvoice.date,
        weight: eachBoxWeight,
        from: selectedCustomer.customer_name,
        to: createdInvoice.shipping_address?.attention || 'Sri Lanka',
        qrValue: createdInvoice.invoice_number
      })
    })
      .then(res => res.json())
      .then(data => {
        setPrintingLabel(false);
        if (data.file_url) {
          window.open(data.file_url, '_blank');
        } else {
          showToast('Failed to retrieve receipt PDF');
        }
      })
      .catch(err => {
        setPrintingLabel(false);
        console.error(err);
        showToast('Error generating PDF receipt');
      });
  };

  const handlePrintInvoice = () => {
    if (!createdInvoice) return;
    window.open(getApiUrl(`/server/lanka_express_invoice_api/invoices-pdf/${createdInvoice.invoice_id}`), '_blank');
  };

  if (authChecking || loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (createdInvoice) {
    return (
      <div className="app-container" style={{ textAlign: 'center', paddingTop: '100px' }}>
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ color: 'var(--success-color)', marginBottom: '16px' }}>✓ Invoice Created Successfully</h2>
          <p style={{ marginBottom: '8px' }}><strong>Invoice Number:</strong> {createdInvoice.invoice_number}</p>
          <p style={{ marginBottom: '8px' }}><strong>Total:</strong> {createdInvoice.currency_symbol} {createdInvoice.total}</p>
          <p style={{ marginBottom: '24px' }}><strong>Customer:</strong> {createdInvoice.customer_name}</p>

          {printingLabel ? (
            <div style={{ padding: '0 20px' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--navy-color)', marginBottom: '8px' }}>
                Processing Labels...
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar-fill" />
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={handlePrintLabel} style={{ flex: '1 1 auto', minWidth: '130px', justifyContent: 'center' }}>
                Label Print
              </button>
              <button className="btn btn-primary" onClick={handlePrintInvoice} style={{ backgroundColor: 'var(--navy-color)', flex: '1 1 auto', minWidth: '130px', justifyContent: 'center' }}>
                Invoice Print
              </button>
              <button className="btn btn-secondary" onClick={() => window.location.reload()} style={{ flex: '1 1 auto', minWidth: '220px', justifyContent: 'center' }}>
                Create Another Booking
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {toast && <div className="alert-toast">{toast}</div>}

      <div className="header">
        <h1 className="header-title" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src="/logo-header.webp"
            alt="Lanka Express"
            style={{ height: '45px', objectFit: 'contain' }}
          />
          <span style={{ paddingTop: '15px' }}>Booking Dashboard</span>
        </h1>
        {currentUser && (
          <div className="header-user-info">
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Logged in as: <strong>{currentUser.first_name}</strong> ({currentUser.role_details?.role_name || ''})
            </span>
            <button
              onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                const targetUrl = window.location.origin + '/__catalyst/auth/login';
                window.catalyst.auth.signOut(targetUrl);
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#c00000',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Customer Information Card */}
      <div className="card">
        <div className="section-title">Customer Information</div>

        <div className="form-grid">
          <div className="form-group autocomplete-container">
            <label>Customer Name <span className="required">*</span></label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search or Select Customer"
                value={customerSearch}
                onChange={(e) => {
                  setCustomerSearch(e.target.value);
                  setShowCustomerDropdown(true);
                }}
                onFocus={() => setShowCustomerDropdown(true)}
                onBlur={() => setTimeout(() => setShowCustomerDropdown(false), 200)}
                style={{ paddingRight: '36px' }}
              />
              <button
                type="button"
                onClick={() => {
                  setBillingPhoneCode('IT');
                  setBillingPhoneNum('');
                  setShippingPhoneCode('LK');
                  setShippingPhoneNum('');
                  setCustErrors({});
                  setShowCustomerModal(true);
                }}
                title="Add New Customer"
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'var(--navy-color)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--navy-color)'}
              >
                ＋
              </button>
            </div>
            {showCustomerDropdown && (
              <div className="autocomplete-dropdown" onMouseDown={e => e.preventDefault()}>
                {filteredCustomers.map(c => (
                  <div
                    key={c.ROWID}
                    className="dropdown-item"
                    onClick={() => handleSelectCustomer(c)}
                  >
                    <strong>{c.customer_name}</strong> - {c.billing_country || 'No Country'}
                  </div>
                ))}
              </div>
            )}
            {errors.customer && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.customer}</span>
            )}
          </div>

          <div className="form-group">
            <label>Select Currency</label>
            <CustomSelect
              value={currency}
              onChange={val => setCurrency(val)}
              options={metadata.currencies.length === 0 ? [{ value: 'EUR', label: 'EUR' }] : metadata.currencies.map(curr => ({ value: curr, label: curr }))}
              placeholder="EUR"
              showSearch={true}
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <CustomSelect
              value={location}
              onChange={val => handleLocationChange(val)}
              options={metadata.locations.map(loc => ({ value: loc.ROWID, label: loc.location }))}
              placeholder="— Select Location —"
              showSearch={true}
            />
            {sourceOfSupply && sourceOfSupply !== '—' && (
              <small style={{ marginTop: '4px', color: 'var(--text-muted)' }}>Source of Supply: {sourceOfSupply}</small>
            )}
          </div>
        </div>

        {selectedCustomer && (
          <div className="address-grid">
            <div className="address-box" style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div className="address-title" style={{ margin: 0 }}>Billing Address</div>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !showBillingPopover;
                    setShowBillingPopover(nextVal);
                    setShowShippingPopover(false);
                    if (nextVal) {
                      loadZohoAddresses(selectedCustomer.ROWID);
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    color: 'var(--primary-color)'
                  }}
                >
                  ✏️
                </button>
              </div>
              {selectedBillingAddress ? (
                <>
                  <p><strong>{selectedBillingAddress.attention}</strong></p>
                  <p>{selectedBillingAddress.address} {selectedBillingAddress.street2}</p>
                  <p>{selectedBillingAddress.city}{selectedBillingAddress.state ? `, ${selectedBillingAddress.state}` : ''} {selectedBillingAddress.zip}</p>
                  <p>{selectedBillingAddress.country}</p>
                  <p>Phone: {selectedBillingAddress.phone}</p>
                </>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No Billing Address</p>
              )}

              {showBillingPopover && (
                <AddressPopover
                  addresses={customerAddresses}
                  onSelect={(addr) => {
                    setSelectedBillingAddress(addr);
                    setShowBillingPopover(false);
                  }}
                  onAddAddress={() => {
                    setAddressPhoneCode('IT');
                    setAddressPhoneNum('');
                    setAddrErrors({});
                    setShowAddAddressModal('billing');
                  }}
                  onClose={() => setShowBillingPopover(false)}
                />
              )}
            </div>

            <div className="address-box" style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div className="address-title" style={{ margin: 0 }}>Shipping Address</div>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !showShippingPopover;
                    setShowShippingPopover(nextVal);
                    setShowBillingPopover(false);
                    if (nextVal) {
                      loadZohoAddresses(selectedCustomer.ROWID);
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    color: 'var(--primary-color)'
                  }}
                >
                  ✏️
                </button>
              </div>
              {selectedShippingAddress ? (
                <>
                  <p><strong>{selectedShippingAddress.attention}</strong></p>
                  <p>{selectedShippingAddress.address} {selectedShippingAddress.street2}</p>
                  <p>{selectedShippingAddress.city}{selectedShippingAddress.state ? `, ${selectedShippingAddress.state}` : ''} {selectedShippingAddress.zip}</p>
                  <p>{selectedShippingAddress.country}</p>
                  <p>Phone: {selectedShippingAddress.phone}</p>
                </>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No Shipping Address</p>
              )}

              {showShippingPopover && (
                <AddressPopover
                  addresses={customerAddresses}
                  onSelect={(addr) => {
                    setSelectedShippingAddress(addr);
                    setShowShippingPopover(false);
                  }}
                  onAddAddress={() => {
                    setAddressPhoneCode('IT');
                    setAddressPhoneNum('');
                    setAddrErrors({});
                    setShowAddAddressModal('shipping');
                  }}
                  onClose={() => setShowShippingPopover(false)}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Invoice Meta details */}
      <div className="card">
        <div className="section-title">Invoice Details</div>
        <div className="form-grid">
          <div className="form-group span-2">
            <label>Invoice #<span className='required'>*</span></label>
            <div className="invoice-input-group">
              <div className="invoice-input-select">
                <CustomSelect
                  value={bookingNo}
                  onChange={val => setBookingNo(val)}
                  options={metadata.series.filter(s => !s.location_row_id || String(s.location_row_id) === 'null' || String(s.location_row_id) === String(location)).map(s => ({ value: s.series_name, label: s.series_name }))}
                  placeholder="— Select Invoice Series —"
                  showSearch={true}
                />
              </div>
              <div className="invoice-input-preview">
                <input
                  type="text"
                  value={metadata.series.find(s => s.series_name === bookingNo)?.next_value || ''}
                  readOnly
                  placeholder="Auto Generated"
                  style={{ backgroundColor: '#f3f4f6', color: '#374151', cursor: 'not-allowed', border: '1px solid #d1d5db' }}
                />
              </div>
            </div>
            {errors.bookingNo && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.bookingNo}</span>
            )}
          </div>

          <div className="form-group">
            <label>Booking Date</label>
            <input type="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Terms</label>
            <CustomSelect
              value={paymentTerms}
              onChange={val => setPaymentTerms(val)}
              options={[
                { value: '120', label: 'Due end of next month' },
                { value: '150', label: 'Due end of the month' },
                { value: '0', label: 'Due on Receipt' },
                { value: '15', label: 'Net 15' },
                { value: '30', label: 'Net 30' },
                { value: '45', label: 'Net 45' },
                { value: '60', label: 'Net 60' },
                { value: 'custom', label: 'Custom' }
              ]}
              placeholder="Due on Receipt"
              showSearch={true}
            />
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Salesperson</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <CustomSelect
                  value={salesperson}
                  onChange={val => setSalesperson(val)}
                  options={metadata.salespersons.map(s => ({ value: s.ROWID, label: s.sales_person }))}
                  placeholder="Select Salesperson"
                  disabled={isSalespersonDisabled}
                  showSearch={true}
                />
              </div>
              {!isSalespersonDisabled && (
                <button
                  type="button"
                  onClick={() => {
                    setNewSalesPerson({ sales_person: '', email_id: '', role_type: '' });
                    setSalesPersonErrors({});
                    setShowSalesPersonModal(true);
                  }}
                  title="Add New Sales Person"
                  style={{
                    background: 'var(--navy-color)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '4px',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    flexShrink: 0,
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--navy-color)'}
                >
                  ＋
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Shipment details */}
      <div className="card">
        <div className="section-title">Shipment Details</div>
        <div className="form-grid">
          <div className="form-group">
            <label>Ship Date <span className="required">*</span></label>
            <input type="date" value={shipDate} onChange={e => setShipDate(e.target.value)} />
            {errors.shipDate && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.shipDate}</span>
            )}
          </div>

          <div className="form-group">
            <label>Branch Collection <span className="required">*</span></label>
            <CustomSelect
              value={branchCollection}
              onChange={val => setBranchCollection(val)}
              options={metadata.branches.map(b => ({ value: b.ROWID, label: b.branch_name }))}
              placeholder="— Select Branch —"
              showSearch={true}
            />
            {errors.branchCollection && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.branchCollection}</span>
            )}
          </div>

          <div className="form-group">
            <label>Collect From</label>
            <CustomSelect
              value={collectFrom}
              onChange={val => setCollectFrom(val)}
              options={metadata.collectFroms.map(cf => ({ value: cf.collect_from, label: cf.collect_from }))}
              placeholder="— Select Collect From —"
              showSearch={true}
            />
          </div>

          <div className="form-group">
            <label>Each Box Weight <span className='required'>*</span></label>
            <input
              type="text"
              placeholder="e.g. 1 + 2 + 3 + 4"
              value={eachBoxWeight}
              onChange={e => setEachBoxWeight(e.target.value)}
            />
            {errors.eachBoxWeight && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.eachBoxWeight}</span>
            )}
          </div>

          <div className="form-group">
            <label>Actual Weight (kg)</label>
            <input type="number" value={actualWeight} readOnly />
          </div>

          <div className="form-group">
            <label>Number of Boxes</label>
            <input type="number" value={numBoxes} readOnly />
          </div>

          <div className="form-group">
            <label>Promo Code</label>
            <input type="text" value={promoCode} onChange={e => setPromoCode(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Life Insurance</label>
            <CustomSelect
              value={lifeInsurance}
              onChange={val => setLifeInsurance(val)}
              options={[
                { value: 'No', label: 'No' },
                { value: 'Yes', label: 'Yes' }
              ]}
              placeholder="No"
            />
          </div>

          <div className="form-group">
            <label>Items Value</label>
            <input type="number" value={itemsValue} onChange={e => setItemsValue(e.target.value)} />
          </div>



          <div className="form-group">
            <label>Service Type <span className="required">*</span></label>
            <CustomSelect
              value={serviceType}
              onChange={val => setServiceType(val)}
              options={metadata.serviceTypes.map(st => ({ value: st.service_type, label: st.service_type }))}
              placeholder="— Select Service Type —"
              showSearch={true}
            />
            {errors.serviceType && (
              <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.serviceType}</span>
            )}
          </div>


        </div>
      </div>

      {/* Items Table Card */}
      <div className="card">
        <div className="section-title">Line Items</div>
        <div className="warehouse-bar" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '12px' }}>
          Warehouse Location: <strong>{warehouseLabel}</strong>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Item Details</th>
                <th>Quantity</th>
                <th>Rate ({getCurrencySymbol(currency)})</th>
                <th>Discount (%)</th>
                <th>Amount ({getCurrencySymbol(currency)})</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item, idx) => (
                <tr key={item.id}>
                  <td>
                    <CustomSelect
                      value={item.item_id}
                      onChange={val => updateLineItem(item.id, 'item_id', val)}
                      options={metadata.items.filter(i => i.item_status && i.item_status.toLowerCase() === 'active').map(i => ({ value: i.item_id, label: i.item_name }))}
                      placeholder="— Select Item —"
                      style={{ minWidth: '320px' }}
                      showSearch={true}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={e => updateLineItem(item.id, 'quantity', e.target.value)}
                      min="1"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.rate}
                      onChange={e => updateLineItem(item.id, 'rate', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.discount}
                      onChange={e => updateLineItem(item.id, 'discount', e.target.value)}
                      min="0"
                      max="100"
                    />
                  </td>
                  <td><strong>{(item.amount || 0).toFixed(2)}</strong></td>
                  <td>
                    <button className="row-action-btn" onClick={() => removeLineItemRow(item.id)}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '12px' }}>
          <button className="btn btn-secondary" onClick={addLineItemRow}>＋ Add New Row</button>
        </div>

        <div className="totals-section">
          <div className="totals-table">
            <div className="total-row">
              <span>Sub Total</span>
              <span>{getCurrencySymbol(currency)} {subTotal.toFixed(2)}</span>
            </div>

            <div className="total-row">
              <span>Shipping Charges</span>
              <input
                type="number"
                value={shippingCharge}
                onChange={e => setShippingCharge(parseFloat(e.target.value) || 0)}
                style={{ width: '120px', textAlign: 'right' }}
              />
            </div>

            <div className="total-row">
              <span>Adjustment</span>
              <input
                type="number"
                value={adjustment}
                onChange={e => setAdjustment(parseFloat(e.target.value) || 0)}
                style={{ width: '120px', textAlign: 'right' }}
              />
            </div>

            <div className="total-row grand-total">
              <span>Total ({currency})</span>
              <span>{getCurrencySymbol(currency)} {grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Banner and options*/}

      <div className="payment-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            id="paymentCheck"
            checked={isPaymentReceived}
            onChange={e => {
              setIsPaymentReceived(e.target.checked);
              if (!e.target.checked) {
                setPaymentMode('');
                setDepositTo('');
              }
            }}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <label htmlFor="paymentCheck" style={{ fontWeight: '600', cursor: 'pointer' }}>Mark as Paid (Payment Received)</label>
        </div>
      </div>

      {isPaymentReceived && (
        <div
          className="card"
          style={{ marginTop: "-10px", marginBottom: "20px" }}
        >
          {/* <div className="section-title">Payment Details</div> */}

          <div className="section-title">Payment Details</div>
          {errors.paymentAmount && (
            <span className="error-message" style={{ color: '#c00000', fontSize: '13px', marginBottom: '12px', display: 'block' }}>
              {errors.paymentAmount}
            </span>
          )}

          {paymentRows.map((row, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                borderBottom: "1px solid #eee",
                paddingBottom: "20px",
                position: "relative"
              }}
            >
              {/* Close Button */}
              {paymentRows.length > 1 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginBottom: "10px"
                  }}
                >
                  <button
                    type="button"
                    onClick={() => removePaymentRow(index)}
                    style={{
                      width: "32px",
                      height: "32px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "50%",
                      background: "#fff",
                      color: "#ef4444",
                      fontSize: "18px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginLeft: "auto",
                      transition: "0.2s ease",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#ef4444";
                      e.target.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "#fff";
                      e.target.style.color = "#ef4444";
                    }}
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="form-grid">
                {/* Payment Mode */}
                <div className="form-group">
                  <label>
                    Payment Mode <span className="required">*</span>
                  </label>

                  <CustomSelect
                    value={row.paymentMode}
                    onChange={(val) =>
                      handlePaymentRowChange(index, "paymentMode", val)
                    }
                    options={[
                      { value: "Bonifico bancario", label: "Bonifico bancario" },
                      { value: "Carta di credito", label: "Carta di credito" },
                      { value: "cash", label: "cash" },
                      { value: "Check", label: "Check" },
                      { value: "Contanti", label: "Contanti" },
                      { value: "Pagamento online", label: "Pagamento online" },
                      { value: "Ricevuta bancaria", label: "Ricevuta bancaria" }
                    ]}
                    placeholder="Select Payment Mode"
                    showSearch={true}
                  />
                </div>

                {/* Deposit To */}
                <div className="form-group">
                  <label>
                    Deposit To <span className="required">*</span>
                  </label>

                  <CustomSelect
                    value={row.depositTo}
                    onChange={(val) =>
                      handlePaymentRowChange(index, "depositTo", val)
                    }
                    options={metadata.deposit_to.map(d => ({
                      value: d.account_id,
                      label: d.account_name
                    }))}
                    placeholder="Select Deposit To"
                    showSearch={true}
                  />
                </div>

                {/* Amount Received */}
                <div className="form-group">
                  <label>
                    Amount Received (EUR) <span className="required">*</span>
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Amount"
                    value={row.amountReceived}
                    onChange={(e) =>
                      handlePaymentRowChange(
                        index,
                        "amountReceived",
                        e.target.value
                      )
                    }
                  />
                </div>

                {/* Payment Date */}
                <div className="form-group">
                  <label>
                    Payment Date <span className="required">*</span>
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    value={row.paymentDate}
                    onChange={(e) =>
                      handlePaymentRowChange(
                        index,
                        "paymentDate",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}

          <div style={{ marginTop: "12px" }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={addPaymentRow}
            >
              ＋ Add New Row
            </button>
          </div>
        </div>
      )}



      {/* Footer bar */}
      <div className="footer-actions">
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>Cancel</button>
          <button className="btn btn-accent" onClick={handleSubmitInvoice} disabled={submitting}>
            {submitting ? 'Creating Invoice...' : (isPaymentReceived ? 'Save' : 'Save as Draft')}
          </button>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showCustomerModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ position: 'relative', padding: '15px' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                setShowCustomerModal(false);
                setCustomerSuccess(false);
                setCustErrors({});
                setBillingPhoneCode('IT');
                setBillingPhoneNum('');
                setShippingPhoneCode('LK');
                setShippingPhoneNum('');
              }}
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '28px',
                color: '#c60000f5',
                cursor: 'pointer',
                fontWeight: 'bold',
                lineHeight: '1',
                padding: '4px'
              }}
            >
              ✕
            </button>
            {customerSuccess ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <h3 style={{ color: 'var(--success-color)', marginBottom: '16px' }}>✓ Customer Created Successfully</h3>
                <p style={{ marginBottom: '24px', fontSize: '15px' }}>
                  <strong>{newCustomer.customer_name}</strong> has been added to the customer list.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowCustomerModal(false);
                    setCustomerSuccess(false);
                    setBillingPhoneCode('IT');
                    setBillingPhoneNum('');
                    setShippingPhoneCode('LK');
                    setShippingPhoneNum('');
                    setNewCustomer({
                      customer_name: '',
                      currency_code: 'EUR',
                      billing_attention: '',
                      billing_address: '',
                      billing_street2: '',
                      billing_city: '',
                      billing_state: '',
                      billing_zip: '',
                      billing_country: '',
                      billing_phone: '',
                      billing_fax: '',
                      shipping_attention: '',
                      shipping_address: '',
                      shipping_street2: '',
                      shipping_city: '',
                      shipping_state: '',
                      shipping_zip: '',
                      shipping_country: '',
                      shipping_phone: '',
                      shipping_fax: '',
                      cf_id_type: '',
                      cf_id_no: ''
                    });
                  }}
                >
                  Okay
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Add New Customer</h3>
                <form onSubmit={handleAddCustomer} noValidate>
                  <div className="form-grid" style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '5px' }}>
                    <div className="form-group">
                      <label>Customer Name *</label>
                      <input
                        type="text"
                        required
                        value={newCustomer.customer_name}
                        onChange={e => setNewCustomer({ ...newCustomer, customer_name: e.target.value })}
                      />
                      {custErrors.customer_name && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.customer_name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Currency Code <span className='required-field'>*</span></label>
                      <CustomSelect
                        value={newCustomer.currency_code}
                        onChange={val => setNewCustomer({ ...newCustomer, currency_code: val })}
                        options={metadata.currencies.length > 0
                          ? metadata.currencies.map(curr => ({ value: curr, label: curr }))
                          : [
                            { value: 'EUR', label: 'EUR' },
                            { value: 'RON', label: 'RON' },
                            { value: 'GBP', label: 'GBP' },
                            { value: 'USD', label: 'USD' }
                          ]
                        }
                        placeholder="EUR"
                        showSearch={true}
                      />
                      {custErrors.currency_code && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.currency_code}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>ID Type<span className='required-field'>*</span></label>
                      <CustomSelect
                        value={newCustomer.cf_id_type}
                        onChange={val => setNewCustomer({ ...newCustomer, cf_id_type: val })}
                        options={[
                          { value: 'ID', label: 'ID' },
                          { value: 'Passport', label: 'Passport' }
                        ]}
                        placeholder="— Select ID Type —"
                      />
                      {custErrors.cf_id_type && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.cf_id_type}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>ID No<span className='required-field'>*</span></label>
                      <input type="text" value={newCustomer.cf_id_no} onChange={e => setNewCustomer({ ...newCustomer, cf_id_no: e.target.value })} />
                      {custErrors.cf_id_no && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.cf_id_no}</span>
                      )}
                    </div>

                    <div className="span-2" style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      color: 'var(--navy-color)',
                      marginTop: '10px',
                      paddingBottom: '4px',
                      borderBottom: '2px solid var(--border-color)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Billing Details
                    </div>

                    <div className="form-group">
                      <label>Billing Attention</label>
                      <input type="text" value={newCustomer.billing_attention} onChange={e => setNewCustomer({ ...newCustomer, billing_attention: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Billing Address</label>
                      <input type="text" value={newCustomer.billing_address} onChange={e => setNewCustomer({ ...newCustomer, billing_address: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Street 2</label>
                      <input type="text" value={newCustomer.billing_street2} onChange={e => setNewCustomer({ ...newCustomer, billing_street2: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>City *</label>
                      <input type="text" required value={newCustomer.billing_city} onChange={e => setNewCustomer({ ...newCustomer, billing_city: e.target.value })} />
                      {custErrors.billing_city && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.billing_city}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>State</label>
                      <input type="text" value={newCustomer.billing_state} onChange={e => setNewCustomer({ ...newCustomer, billing_state: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Billing Country</label>
                      <CustomSelect
                        value={newCustomer.billing_country}
                        onChange={val => setNewCustomer({ ...newCustomer, billing_country: val })}
                        options={COUNTRIES.map(c => ({ value: c, label: c }))}
                        placeholder="— Select Country —"
                        showSearch={true}
                      />
                    </div>

                    <div className="form-group">
                      <label>Billing Phone</label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <div style={{ width: '130px', flexShrink: 0 }}>
                          <CustomSelect
                            value={billingPhoneCode}
                            onChange={setBillingPhoneCode}
                            options={COUNTRY_CODES.map(c => ({
                              key: c.code,
                              value: c.code,
                              searchText: `${c.dial} ${c.name} ${c.code}`,
                              label: (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <img
                                    src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`}
                                    alt={c.name}
                                    style={{ width: '20px', height: 'auto', display: 'inline-block', borderRadius: '2px' }}
                                  />
                                  <span>{c.dial} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({c.code})</span></span>
                                </div>
                              )
                            }))}
                            placeholder="IT"
                            showSearch={true}
                          />
                        </div>
                        <input
                          type="text"
                          value={billingPhoneNum}
                          onChange={e => setBillingPhoneNum(e.target.value.replace(/\D/g, ''))}
                          maxLength={COUNTRY_CODES.find(c => c.code === billingPhoneCode)?.maxLen || 15}
                          style={{ flex: 1 }}
                        />
                      </div>
                      {custErrors.billing_phone && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.billing_phone}</span>
                      )}
                    </div>

                    <div className="span-2" style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      color: 'var(--navy-color)',
                      marginTop: '15px',
                      paddingBottom: '4px',
                      borderBottom: '2px solid var(--border-color)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Shipping Details
                    </div>

                    <div className="form-group">
                      <label>Shipping Attention</label>
                      <input type="text" value={newCustomer.shipping_attention} onChange={e => setNewCustomer({ ...newCustomer, shipping_attention: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Shipping Address</label>
                      <input type="text" value={newCustomer.shipping_address} onChange={e => setNewCustomer({ ...newCustomer, shipping_address: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Street 2</label>
                      <input type="text" value={newCustomer.shipping_street2} onChange={e => setNewCustomer({ ...newCustomer, shipping_street2: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>City *</label>
                      <input type="text" required value={newCustomer.shipping_city} onChange={e => setNewCustomer({ ...newCustomer, shipping_city: e.target.value })} />
                      {custErrors.shipping_city && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.shipping_city}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>State</label>
                      <input type="text" value={newCustomer.shipping_state} onChange={e => setNewCustomer({ ...newCustomer, shipping_state: e.target.value })} />
                    </div>

                    <div className="form-group">
                      <label>Shipping Country</label>
                      <CustomSelect
                        value={newCustomer.shipping_country}
                        onChange={val => setNewCustomer({ ...newCustomer, shipping_country: val })}
                        options={COUNTRIES.map(c => ({ value: c, label: c }))}
                        placeholder="— Select Country —"
                        showSearch={true}
                      />
                    </div>

                    <div className="form-group">
                      <label>Shipping Phone</label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <div style={{ width: '130px', flexShrink: 0 }}>
                          <CustomSelect
                            value={shippingPhoneCode}
                            onChange={setShippingPhoneCode}
                            options={COUNTRY_CODES.map(c => ({
                              key: c.code,
                              value: c.code,
                              searchText: `${c.dial} ${c.name} ${c.code}`,
                              label: (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <img
                                    src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`}
                                    alt={c.name}
                                    style={{ width: '20px', height: 'auto', display: 'inline-block', borderRadius: '2px' }}
                                  />
                                  <span>{c.dial} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({c.code})</span></span>
                                </div>
                              )
                            }))}
                            placeholder="LK"
                            showSearch={true}
                          />
                        </div>
                        <input
                          type="text"
                          value={shippingPhoneNum}
                          onChange={e => setShippingPhoneNum(e.target.value.replace(/\D/g, ''))}
                          maxLength={COUNTRY_CODES.find(c => c.code === shippingPhoneCode)?.maxLen || 15}
                          style={{ flex: 1 }}
                        />
                      </div>
                      {custErrors.shipping_phone && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{custErrors.shipping_phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="modal-actions">
                    <button type="button" className="btn btn-secondary" onClick={() => {
                      setShowCustomerModal(false);
                      setCustErrors({});
                      setBillingPhoneCode('IT');
                      setBillingPhoneNum('');
                      setShippingPhoneCode('LK');
                      setShippingPhoneNum('');
                    }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={submittingCustomer}>
                      {submittingCustomer ? 'Creating...' : 'Create Customer'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Add Address Modal */}
      {showAddAddressModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ position: 'relative', padding: '20px', maxWidth: '500px' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                setShowAddAddressModal(null);
                setAddressPhoneCode('IT');
                setAddressPhoneNum('');
                setAddrErrors({});
              }}
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '28px',
                color: '#c60000f5',
                cursor: 'pointer',
                fontWeight: 'bold',
                lineHeight: '1',
                padding: '4px'
              }}
            >
              ✕
            </button>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Add New Address ({showAddAddressModal === 'billing' ? 'Billing' : 'Shipping'})</h3>
            <form onSubmit={handleAddAddress} noValidate>
              <div className="form-grid" style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '5px' }}>
                <div className="form-group">
                  <label>Attention / Name *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.attention}
                    onChange={e => setNewAddress({ ...newAddress, attention: e.target.value })}
                  />
                  {addrErrors.attention && (
                    <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{addrErrors.attention}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Address *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.address}
                    onChange={e => setNewAddress({ ...newAddress, address: e.target.value })}
                  />
                  {addrErrors.address && (
                    <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{addrErrors.address}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Street 2</label>
                  <input
                    type="text"
                    value={newAddress.street2}
                    onChange={e => setNewAddress({ ...newAddress, street2: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.city}
                    onChange={e => setNewAddress({ ...newAddress, city: e.target.value })}
                  />
                  {addrErrors.city && (
                    <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{addrErrors.city}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    value={newAddress.state}
                    onChange={e => setNewAddress({ ...newAddress, state: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Zip Code</label>
                  <input
                    type="text"
                    value={newAddress.zip}
                    onChange={e => setNewAddress({ ...newAddress, zip: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Country *</label>
                  <CustomSelect
                    value={newAddress.country}
                    onChange={val => setNewAddress({ ...newAddress, country: val })}
                    options={COUNTRIES.map(c => ({ value: c, label: c }))}
                    placeholder="— Select Country —"
                    showSearch={true}
                  />
                  {addrErrors.country && (
                    <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{addrErrors.country}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ width: '130px', flexShrink: 0 }}>
                      <CustomSelect
                        value={addressPhoneCode}
                        onChange={setAddressPhoneCode}
                        options={COUNTRY_CODES.map(c => ({
                          key: c.code,
                          value: c.code,
                          searchText: `${c.dial} ${c.name} ${c.code}`,
                          label: (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <img
                                src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`}
                                alt={c.name}
                                style={{ width: '20px', height: 'auto', display: 'inline-block', borderRadius: '2px' }}
                              />
                              <span>{c.dial} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({c.code})</span></span>
                            </div>
                          )
                        }))}
                        placeholder="IT"
                        showSearch={true}
                      />
                    </div>
                    <input
                      type="text"
                      value={addressPhoneNum}
                      onChange={e => setAddressPhoneNum(e.target.value.replace(/\D/g, ''))}
                      maxLength={COUNTRY_CODES.find(c => c.code === addressPhoneCode)?.maxLen || 15}
                      style={{ flex: 1 }}
                    />
                  </div>
                  {addrErrors.phone && (
                    <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{addrErrors.phone}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Fax</label>
                  <input
                    type="text"
                    value={newAddress.fax}
                    onChange={e => setNewAddress({ ...newAddress, fax: e.target.value })}
                  />
                </div>
              </div>
              <div className="modal-actions" style={{ marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowAddAddressModal(null);
                  setAddressPhoneCode('IT');
                  setAddressPhoneNum('');
                  setAddrErrors({});
                }}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submittingAddress}>
                  {submittingAddress ? 'Adding...' : 'Add Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Sales Person Modal */}
      {showSalesPersonModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ position: 'relative', padding: '20px', maxWidth: '450px' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                setShowSalesPersonModal(false);
                setSalesPersonSuccess(false);
                setSalesPersonApiError(null);
                setSalesPersonErrors({});
              }}
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '28px',
                color: '#c60000f5',
                cursor: 'pointer',
                fontWeight: 'bold',
                lineHeight: '1',
                padding: '4px'
              }}
            >
              ✕
            </button>
            {salesPersonSuccess ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <h3 style={{ color: 'var(--success-color)', marginBottom: '16px' }}>✓ Sales Person Added Successfully</h3>
                <p style={{ marginBottom: '24px', fontSize: '15px' }}>
                  The Sales Person has been added and selected.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowSalesPersonModal(false);
                    setSalesPersonSuccess(false);
                    setSalesPersonApiError(null);
                  }}
                >
                  Okay
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Add New Sales Person</h3>
                <form onSubmit={handleAddSalesPerson} noValidate>
                  {salesPersonApiError && (
                    <div style={{
                      backgroundColor: '#fef2f2',
                      border: '1px solid #fee2e2',
                      borderRadius: '6px',
                      padding: '12px',
                      marginBottom: '16px',
                      color: '#991b1b',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      ⚠️ {salesPersonApiError}
                    </div>
                  )}
                  <div className="form-grid" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="form-group">
                      <label>Sales Person Name *</label>
                      <input
                        type="text"
                        required
                        value={newSalesPerson.sales_person}
                        onChange={e => setNewSalesPerson({ ...newSalesPerson, sales_person: e.target.value })}
                      />
                      {salesPersonErrors.sales_person && (
                        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{salesPersonErrors.sales_person}</span>
                      )}
                    </div>
                    <div className="form-group">
                      <label>Email ID</label>
                      <input
                        type="email"
                        value={newSalesPerson.email_id}
                        onChange={e => setNewSalesPerson({ ...newSalesPerson, email_id: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="modal-actions" style={{ marginTop: '24px' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => {
                      setShowSalesPersonModal(false);
                      setSalesPersonSuccess(false);
                      setSalesPersonApiError(null);
                      setSalesPersonErrors({});
                    }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={submittingSalesPerson}>
                      {submittingSalesPerson ? 'Creating...' : 'Create Sales Person'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {booksApiError && (
        <div className="modal-overlay" style={{ zIndex: 1000 }}>
          <div className="modal-content" style={{ position: 'relative', padding: '24px', maxWidth: '480px', borderRadius: '12px', borderTop: '4px solid #dc2626' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setBooksApiError(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                color: '#9ca3af',
                cursor: 'pointer',
                fontWeight: 'bold',
                lineHeight: '1'
              }}
            >
              ✕
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '32px' }}>⚠️</span>
              <h3 style={{ margin: 0, color: '#dc2626', fontSize: '18px', fontWeight: '700' }}>Zoho Books Error</h3>
            </div>

            <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '8px', padding: '16px', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#991b1b', fontWeight: '600', wordBreak: 'break-word' }}>
                {getErrorMessage(booksApiError)}
              </p>
              {typeof booksApiError === 'object' && booksApiError !== null && (
                <div style={{ marginTop: '10px' }}>
                  {booksApiError.code && (
                    <span style={{ fontSize: '12px', color: '#b91c1c', backgroundColor: '#fecaca', padding: '2px 6px', borderRadius: '4px', fontWeight: '500' }}>
                      Code: {booksApiError.code}
                    </span>
                  )}
                  <details style={{ marginTop: '8px' }}>
                    <summary style={{ fontSize: '11px', color: '#7f1d1d', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                      Show raw response details
                    </summary>
                    <pre style={{
                      marginTop: '6px',
                      padding: '8px',
                      backgroundColor: '#fff',
                      border: '1px solid #fca5a5',
                      borderRadius: '4px',
                      fontSize: '11px',
                      color: '#374151',
                      overflowX: 'auto',
                      maxHeight: '120px',
                      overflowY: 'auto',
                      textAlign: 'left',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all',
                      fontFamily: 'monospace'
                    }}>
                      {JSON.stringify(booksApiError, null, 2)}
                    </pre>
                  </details>
                </div>
              )}
            </div>

            <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#4b5563' }}>
              Please correct the fields or details specified in the error message and try again.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setBooksApiError(null)}
                style={{ backgroundColor: '#dc2626', border: 'none' }}
              >
                Close & Correct
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function pushChild() {

}

function recordPaymentRow() {
  <><div className="section-title">Payment Details</div><div className="form-grid">
    <div className="form-group">
      <label>Payment Mode <span className="required">*</span></label>
      <CustomSelect
        value={paymentMode}
        onChange={val => {
          setPaymentMode(val);
          setErrors(prev => ({ ...prev, paymentMode: null }));
        }}
        options={[
          { value: 'Bonifico bancario', label: 'Bonifico bancario' },
          { value: 'Carta di credito', label: 'Carta di credito' },
          { value: 'cash', label: 'cash' },
          { value: 'Check', label: 'Check' },
          { value: 'Contanti', label: 'Contanti' },
          { value: 'Pagamento online', label: 'Pagamento online' },
          { value: 'Ricevuta bancaria', label: 'Ricevuta bancaria' }
        ]}
        placeholder="Select Payment Mode" />
      <label>Deposit To<span className="required">*</span></label>
      <CustomSelect
        value={depositTo}
        onChange={val => {
          setPaymentMode(val);
          setErrors(prev => ({ ...prev, paymentMode: null }));
        }}
        options={[]}
        placeholder="Select Payment Mode" />
      {errors.paymentMode && (
        <span className="error-message" style={{ color: '#c00000', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.paymentMode}</span>
      )}
    </div>
  </div>
  </>
}
