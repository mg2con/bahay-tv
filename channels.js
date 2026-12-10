// Bahay TV channel list. Only the broadcasters' own free internet streams.
// type "yt"  = the broadcaster's official YouTube live (channel id) + handle for the fallback link
// type "hls" = the broadcaster's own HLS stream; alt = YouTube channel to try if it fails
// Radio: type "audio" = the station's own stream (HTTPS only, iPad blocks http on an https page)
window.TV = [
  { n: "2",  name: "Kapamilya",  sub: "Kapamilya Online Live", color: "#E23A3F", type: "yt", id: "UCstEtN0pgOmCf02EdXsGChw", handle: "ABSCBNEntertainment" },
  { n: "4",  name: "PTV",        sub: "People's Television",   color: "#2C6BE0", type: "yt", id: "UCJCUbMaY593_4SN1QPG7NFQ", handle: "ptvph" },
  { n: "7",  name: "GMA",        sub: "Kapuso Stream (may oras lang)", color: "#EE8424", type: "yt", id: "UCKL5hAuzgFQsyrsQKgU0Qng", handle: "gmanetwork" },
  { n: "25", name: "NET25",      sub: "Eagle Broadcasting",    color: "#179E72", type: "yt", id: "UC5IF8NlxMW1GkEUUqWJJBIw", handle: "NET25TV" },
  { n: "31", name: "Bilyonaryo", sub: "Bilyonaryo News Channel", color: "#3B4E9C", type: "hls", url: "https://amg19223-amg19223c11-amgplt0352.playout.now3.amagi.tv/playlist/amg19223-amg19223c11-amgplt0352/playlist.m3u8", handle: "bncphl" },
  { n: "36", name: "CLTV 36",    sub: "Central Luzon TV",      color: "#0F9CB2", type: "hls", url: "https://live.cltv36.tv:5443/LiveApp/streams/cltvlive.m3u8" },
  { n: "45", name: "Hope PH",    sub: "Hope Channel Philippines", color: "#7D55E8", type: "hls", url: "https://jstre.am/live/jsl:nX5eC7gQvZb.m3u8", alt: "UCc2TBTBs9-HYCWLtnpW45cg", handle: "HopeChannelPhilippines" },
  { n: "49", name: "INC TV",     sub: "INCTV",                 color: "#D9437F", type: "hls", url: "https://stream-243529.castr.net/6842a712b68c56f675d988f1/live_f5ac22b0566511f0805217b960326aaa/rewind-1800.m3u8" },
  { n: "55", name: "UNTV",       sub: "UNTV News and Rescue",  color: "#E23A3F", type: "yt", id: "UC3XaG-7UVi2vD8ZZEMNnnpw", handle: "untvnewsandrescue" },
  { n: "AB", name: "Abante TV",  sub: "Abante",                color: "#2C6BE0", type: "hls", url: "https://amg19223-amg19223c12-amgplt0352.playout.now3.amagi.tv/playlist/amg19223-amg19223c12-amgplt0352/playlist.m3u8" }
];
window.RADIO = [
  { n: "666",   name: "DZRH",        sub: "DZRH 666 AM · Balita",  color: "#E23A3F", type: "audio", url: "https://streamingv2.shoutcast.com/dzrhmanila" },
  { n: "630",   name: "DZMM",        sub: "Radyo Patrol 630 AM",   color: "#2C6BE0", type: "audio", url: "https://playerservices.streamtheworld.com/api/livestream-redirect/DZMM.mp3" },
  { n: "90.7",  name: "Love Radio",  sub: "DZMB 90.7 FM",          color: "#D9437F", type: "audio", url: "https://manilabr.radioca.st/" },
  { n: "91.5",  name: "Win Radio",   sub: "DWKY 91.5 FM",          color: "#EE8424", type: "audio", url: "https://streamingv2.shoutcast.com/915-win-radio-manila" },
  { n: "96.3",  name: "Easy Rock",   sub: "DWRK 96.3 FM",          color: "#179E72", type: "audio", url: "https://jegala00.radioca.st/" },
  { n: "97.9",  name: "Home Radio",  sub: "DWQZ 97.9 FM",          color: "#0F9CB2", type: "audio", url: "https://hrmanila.radioca.st/stream" },
  { n: "107.5", name: "Wish 107.5",  sub: "DWNU 107.5 FM",         color: "#7D55E8", type: "audio", url: "https://play.wishfm.com/radio/wish.m3u8" }
];
