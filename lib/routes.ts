export type Dest = {
  code: string;
  name: string;
  lon: number;
  lat: number;
  t: string;
  nr?: number;
  dx: number;
  dy: number;
};

export const hub = { code: "NRT", name: "Narita, Tokyo", lon: 140.386, lat: 35.765 };

export const dest: Dest[] = [
{code:"DEL",name:"Delhi, India",lon:77.1,lat:28.56,t:"Scheduled",dx:0,dy:-36},
{code:"MAA",name:"Chennai",lon:80.17,lat:12.99,t:"Scheduled",dx:55,dy:-6},
{code:"CJB",name:"Coimbatore",lon:77.04,lat:11.03,t:"Scheduled",dx:-65,dy:-12},
{code:"TUP",name:"Tiruppur",lon:77.341,lat:11.108,t:"No airport",nr:1,dx:-65,dy:34},
{code:"CMB",name:"Colombo, Sri Lanka",lon:79.88,lat:7.18,t:"Scheduled",dx:0,dy:26},
{code:"JNB",name:"Johannesburg, South Africa",lon:28.24,lat:-26.13,t:"Scheduled",dx:60,dy:26},
{code:"AKL",name:"Auckland, New Zealand",lon:174.79,lat:-37.01,t:"Scheduled",dx:0,dy:26},
{code:"ICN",name:"Incheon",lon:126.45,lat:37.47,t:"Scheduled",dx:0,dy:-36},
{code:"TPE",name:"Taipei",lon:121.23,lat:25.08,t:"Charter",dx:46,dy:-4},
{code:"BKK",name:"Bangkok",lon:100.75,lat:13.69,t:"Scheduled",dx:-4,dy:-60},
{code:"KUL",name:"Kuala Lumpur",lon:101.71,lat:2.75,t:"Scheduled",dx:-34,dy:-14},
{code:"SIN",name:"Singapore",lon:103.99,lat:1.36,t:"Scheduled",dx:8,dy:34},
{code:"HNL",name:"Honolulu",lon:-157.92,lat:21.32,t:"Scheduled",dx:34,dy:28},
{code:"YVR",name:"Vancouver",lon:-123.18,lat:49.19,t:"Charter",dx:0,dy:-52},
{code:"SFO",name:"San Francisco",lon:-122.38,lat:37.62,t:"Scheduled",dx:-34,dy:-14},
{code:"SJC",name:"San Jose",lon:-121.93,lat:37.36,t:"Charter",dx:34,dy:-38},
{code:"LAS",name:"Las Vegas",lon:-115.15,lat:36.08,t:"Charter",dx:48,dy:-14},
{code:"LAX",name:"Los Angeles",lon:-118.41,lat:33.94,t:"Scheduled",dx:-16,dy:20},
{code:"IAH",name:"Houston",lon:-95.34,lat:29.98,t:"Scheduled",dx:0,dy:26},
{code:"MCO",name:"Orlando",lon:-81.31,lat:28.43,t:"Charter",dx:0,dy:26},
{code:"YYZ",name:"Toronto",lon:-79.63,lat:43.68,t:"Scheduled",dx:0,dy:22}
];
