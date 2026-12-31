export const SITE = {
  name: "Lucoli",
  fullName: "Lucoli Brick Oven Pizza",
  domain: "https://www.lucoliredhook.com",
  tagline: "Wood-Fired Brick Oven Pizza in Red Hook, NY",
  description:
    "Artisanal thin-crust brick oven pizza, daily hand-pressed mozzarella, signature folded Lucolis, and dedicated vegan tahini pies in Red Hook, NY. Open Thu–Sun 3–8 PM for takeout.",
  owner: "Nobile Attie",
  foundedYear: 2014,
  address: {
    street: "7476 S Broadway",
    city: "Red Hook",
    state: "NY",
    zip: "12571",
    country: "US",
    full: "7476 S Broadway, Red Hook, NY 12571",
  },
  geo: {
    latitude: 41.994224,
    longitude: -73.875615,
  },
  phone: {
    display: "(845) 430-3300",
    href: "tel:+18454303300",
    e164: "+18454303300",
  },
  email: "info@lucolipizza.com",
  hours: {
    summary: "Thu–Sun · 3:00 PM – 8:00 PM",
    closed: "Closed Mon–Wed",
    serviceType: "Takeout or Delivery with Slice",
    days: ["Thursday", "Friday", "Saturday", "Sunday"],
    opens: "15:00",
    closes: "20:00",
  },
  links: {
    brickOven: "https://www.brickoven.com/",
    hudsonValleyOne:
      "https://hudsonvalleyone.com/2014/12/10/fresh-from-the-oven-nobile-opens-pizzeria-lucoli-in-red-hook/",
    chronogram:
      "https://www.chronogram.com/food-drink/in-the-belly-with-the-new-recent-restaurant-openings-2327455/",
    timesUnion:
      "https://www.timesunion.com/hudsonvalley/food/article/best-pizzeries-east-of-the-hudson-river-18338065.php",
    slice: "https://slicelife.com/restaurants/ny/red-hook/12571/lucoli/menu",
    instagram: "https://www.instagram.com/lucoli.brickoven/",
    facebook: "https://www.facebook.com/p/Lucoli-100063597369320/",
    yelp: "https://www.yelp.com/biz/lucoli-red-hook",
    tripadvisor:
      "https://www.tripadvisor.com/Restaurant_Review-g48473-d8447601-Reviews-Lucoli-Red_Hook_New_York.html",
    maps: "https://www.google.com/maps/search/?api=1&query=7476+S+Broadway+Red+Hook+NY+12571",
  },
  ratings: {
    google: { score: "4.6", count: "165+" },
    slice: { score: "4.8", count: "177+" },
    yelp: { score: "4.3", count: "74+" },
    tripadvisor: { score: "4.6", count: "23+" },
  },
} as const;
