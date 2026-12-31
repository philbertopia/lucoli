import { SITE } from "@/data/site";
import { FAQ_ITEMS } from "@/data/faq";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu";

export function RestaurantJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    "@id": `${SITE.domain}/#restaurant`,
    url: SITE.domain,
    image: [
      `${SITE.domain}/images/lucoli-brick-oven-red-hook.jpg`,
      `${SITE.domain}/images/lucoli-margherita-wooden-peel-red-hook.jpg`,
      `${SITE.domain}/images/lucoli-vegan-cavolo-tahini-pizza.jpg`,
    ],
    founder: {
      "@type": "Person",
      name: SITE.owner,
    },
    telephone: SITE.phone.e164,
    email: SITE.email,
    hasMap: SITE.links.maps,
    areaServed: [
      "Red Hook, NY",
      "Annandale-on-Hudson, NY",
      "Rhinebeck, NY",
      "Tivoli, NY",
      "Dutchess County, NY",
    ],
    potentialAction: {
      "@type": "OrderAction",
      target: SITE.links.slice,
    },
    menu: `${SITE.domain}/menu`,
    hasMenu: {
      "@type": "Menu",
      name: "Lucoli Wood-Fired Menu",
      url: `${SITE.domain}/menu`,
      hasMenuSection: MENU_CATEGORIES.filter((c) => c.id !== "all").map(
        (cat) => ({
          "@type": "MenuSection",
          name: cat.label,
          hasMenuItem: MENU_ITEMS.filter((item) => item.category === cat.id).map(
            (item) => ({
              "@type": "MenuItem",
              name: item.name,
              description: item.description,
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: item.price.match(/\d+(?:\.\d{2})?/)?.[0] ?? "20",
              },
            })
          ),
        })
      ),
    },
    servesCuisine: ["Pizza", "Wood-Fired Pizza", "Italian", "Vegan"],
    priceRange: "$$",
    acceptsReservations: "False",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SITE.hours.days,
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.ratings.google.score,
      reviewCount: "165",
    },
    sameAs: [
      SITE.links.instagram,
      SITE.links.facebook,
      SITE.links.slice,
      SITE.links.yelp,
      SITE.links.tripadvisor,
      SITE.links.brickOven,
    ],
    subjectOf: [
      {
        "@type": "Article",
        name: "Fresh from the oven: Nobile opens pizzeria Lucoli in Red Hook",
        url: SITE.links.hudsonValleyOne,
        datePublished: "2014-12-10",
        publisher: {
          "@type": "Organization",
          name: "Hudson Valley One",
        },
      },
      {
        "@type": "Article",
        name: "In the Belly: Recent Restaurant Openings",
        url: SITE.links.chronogram,
        publisher: {
          "@type": "Organization",
          name: "Chronogram",
        },
      },
      {
        "@type": "Article",
        name: "Best Pizzerias East of the Hudson River",
        url: SITE.links.timesUnion,
        publisher: {
          "@type": "Organization",
          name: "Times Union",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
